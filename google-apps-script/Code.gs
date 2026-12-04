/**
 * OVANDO CID × PUPUYA — Conector Unificado en la Nube (Google Apps Script v2)
 * Hoja vinculada: "Pupuya — Base de Datos Producción"
 *
 * Compatible 100% con AMBAS aplicaciones:
 *   1) Pupuya · Control de Producción (Pestañas: Batches, Parametros)
 *   2) Ovando Cid · Control de Packaging y Bodega (Pestañas: Bodega_Packaging, Kits_Envasado, Movimientos_Bodega)
 *
 * CÓMO ACTUALIZAR EN 30 SEGUNDOS CONSERVANDO LA MISMA URL /exec:
 *   1. En tu planilla "Pupuya — Base de Datos Producción", abre: Extensiones > Apps Script
 *   2. Borra el código anterior, pega TODO este código y guarda (Ctrl+S).
 *   3. Haz clic arriba en "Implementar" > "Administrar implementaciones".
 *   4. Haz clic en el ícono de Lápiz (Editar) de tu implementación actual.
 *   5. En "Versión", elige "Nueva versión" y presiona "Implementar".
 *   ¡Listo! Ambas apps seguirán usando exactamente la misma URL /exec y el mismo PIN_EQUIPO.
 */

const SHEET_BATCHES = 'Batches';
const SHEET_PARAMS = 'Parametros';
const SHEET_PKG_ITEMS = 'Bodega_Packaging';
const SHEET_PKG_KITS = 'Kits_Envasado';
const SHEET_PKG_MOVES = 'Movimientos_Bodega';

const BATCH_HEADERS = [
  'ID_Unico', 'Codigo_Batch', 'Fecha_Registro', 'Hora_Registro', 'Estanque', 'Estado',
  'Dias_Maceracion', 'Litros_Finales_20GL', 'Mezcla_PreFiltracion_20GL', 'Huesillos_Totales_KG',
  'Alcohol_96_Lts', 'Agua_Etapa1_Maceracion_Lts', 'Mezcla_Hidro40_Inicial_Lts', 'Macerado_Neto_40GL_Lts',
  'Agua_Etapa2_Coccion_Lts', 'Azucar_Coccion_KG', 'Caldo_Frio_Neto_Lts', 'Agua_Total_Proceso_Lts',
  'Agua_PPM', 'Origen_Agua', 'Inicio_Maceracion_Fecha', 'Inicio_Maceracion_Hora',
  'Fin_Maceracion_Fecha', 'Fin_Maceracion_Hora', 'Evaluacion_PPM', 'Litros_Reales_Obtenidos',
  'Notas_Evaluacion', 'Notas_Batch', 'Actualizado_ISO', 'Datos_JSON'
];

const PKG_ITEM_HEADERS = [
  'ID_Item', 'SKU', 'Categoria', 'Nombre', 'Formato_Medida', 'Botellas_Por_Caja',
  'Pack_Compra', 'Stock_Actual_Bodega', 'Stock_Minimo_Alerta', 'Costo_Unitario_Neto_CLP',
  'Proveedor', 'Ubicacion_Bodega', 'Notas', 'Activo', 'Actualizado_ISO', 'Datos_JSON'
];

const PKG_KIT_HEADERS = [
  'ID_Kit', 'Nombre_Kit', 'Linea_Producto', 'Volumen_Botella_ML', 'Default_Pupuya',
  'Resumen_Componentes', 'Actualizado_ISO', 'Datos_JSON'
];

const PKG_MOVE_HEADERS = [
  'ID_Movimiento', 'Fecha', 'Hora', 'Tipo_Movimiento', 'Estado', 'Referencia',
  'Estanque_Pupuya', 'Resumen_Insumos', 'Impacto_Costo_CLP', 'Notas', 'Actualizado_ISO', 'Datos_JSON'
];

function ensureSheetWithHeaders_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
  } else if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.setFrozenRows(1);
  }
  return sh;
}

function ensureSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shB = ensureSheetWithHeaders_(ss, SHEET_BATCHES, BATCH_HEADERS);

  let shP = ss.getSheetByName(SHEET_PARAMS);
  if (!shP) {
    shP = ss.insertSheet(SHEET_PARAMS);
    shP.getRange(1, 1, 4, 2).setValues([
      ['Clave', 'Valor'],
      ['PIN_EQUIPO', ''],
      ['RECIPE_PARAMS_JSON', ''],
      ['PACKAGING_META_JSON', '']
    ]);
    shP.setFrozenRows(1);
  }

  const shItems = ensureSheetWithHeaders_(ss, SHEET_PKG_ITEMS, PKG_ITEM_HEADERS);
  const shKits = ensureSheetWithHeaders_(ss, SHEET_PKG_KITS, PKG_KIT_HEADERS);
  const shMoves = ensureSheetWithHeaders_(ss, SHEET_PKG_MOVES, PKG_MOVE_HEADERS);

  return { ss, shB, shP, shItems, shKits, shMoves };
}

function getParamValue_(shP, keyName) {
  const lastRow = shP.getLastRow();
  if (lastRow < 2) return '';
  const rows = shP.getRange(2, 1, lastRow - 1, 2).getValues();
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === keyName) {
      return String(rows[i][1] || '').trim();
    }
  }
  return '';
}

function setParamValue_(shP, keyName, strVal) {
  const lastRow = Math.max(1, shP.getLastRow());
  const rows = lastRow >= 2 ? shP.getRange(2, 1, lastRow - 1, 2).getValues() : [];
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === keyName) {
      shP.getRange(i + 2, 2).setValue(strVal);
      return;
    }
  }
  shP.appendRow([keyName, strVal]);
}

function verifyPin_(shP, providedPin) {
  const expected = getParamValue_(shP, 'PIN_EQUIPO');
  if (!expected) return true;
  return String(providedPin || '').trim() === expected;
}

function readRecipeParams_(shP) {
  const raw = getParamValue_(shP, 'RECIPE_PARAMS_JSON');
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (_) { return null; }
}

function writeRecipeParams_(shP, recipeParams) {
  if (!recipeParams) return;
  const existing = readRecipeParams_(shP) || {};
  const merged = Object.assign({}, existing, recipeParams);
  setParamValue_(shP, 'RECIPE_PARAMS_JSON', JSON.stringify(merged));
}

function readPackagingMeta_(shP) {
  const raw = getParamValue_(shP, 'PACKAGING_META_JSON');
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (_) { return null; }
}

function writePackagingMeta_(shP, meta) {
  if (!meta) return;
  const existing = readPackagingMeta_(shP) || {};
  const merged = Object.assign({}, existing, meta);
  setParamValue_(shP, 'PACKAGING_META_JSON', JSON.stringify(merged));
}

function formatCellDate_(val) {
  if (!val) return '';
  if (Object.prototype.toString.call(val) === '[object Date]' && !isNaN(val.getTime())) {
    return Utilities.formatDate(val, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  return String(val).trim();
}

function formatCellTime_(val) {
  if (!val && val !== 0) return '';
  if (Object.prototype.toString.call(val) === '[object Date]' && !isNaN(val.getTime())) {
    return Utilities.formatDate(val, Session.getScriptTimeZone(), 'HH:mm');
  }
  return String(val).trim();
}

function readAllBatches_(shB) {
  const lastRow = shB.getLastRow();
  if (lastRow < 2) return [];
  const data = shB.getRange(2, 1, lastRow - 1, BATCH_HEADERS.length).getValues();
  const list = [];
  for (let i = 0; i < data.length; i++) {
    const r = data[i];
    const id = String(r[0] || '').trim();
    if (!id) continue;
    let base = {};
    if (r[29]) {
      try { base = JSON.parse(String(r[29])); } catch (_) { base = {}; }
    }
    const numOrNull = v => (v === '' || v === null || v === undefined || isNaN(Number(v))) ? null : Number(v);
    list.push(Object.assign({}, base, {
      id: id,
      code: String(r[1] || base.code || ''),
      createdDate: formatCellDate_(r[2]) || base.createdDate || '',
      createdTime: formatCellTime_(r[3]) || base.createdTime || '',
      tank: Number(r[4] || base.tank || 1),
      status: String(r[5] || base.status || 'macerando'),
      macerationDays: Number(r[6] || base.macerationDays || 28),
      litrosFinales: Number(r[7] || base.litrosFinales || 34),
      litrosPreFilt: Number(r[8] || base.litrosPreFilt || 42),
      huesillosKg: Number(r[9] || base.huesillosKg || 12.5),
      alcoholL: Number(r[10] || base.alcoholL || 10.42),
      aguaEtapa1L: Number(r[11] || base.aguaEtapa1L || 14.58),
      mezclaHidroInicialL: Number(r[12] || base.mezclaHidroInicialL || 25),
      maceradoNetoL: Number(r[13] || base.maceradoNetoL || 21),
      aguaEtapa2L: Number(r[14] || base.aguaEtapa2L || 42),
      azucarKg: Number(r[15] || base.azucarKg || 9),
      caldoFrioNetoL: Number(r[16] || base.caldoFrioNetoL || 21),
      aguaTotalL: Number(r[17] || base.aguaTotalL || 56.58),
      ppm: numOrNull(r[18] !== '' ? r[18] : base.ppm),
      waterSource: String(r[19] !== '' ? r[19] : (base.waterSource || '')),
      startDate: formatCellDate_(r[20]) || base.startDate || '',
      startTime: formatCellTime_(r[21]) || base.startTime || '13:00',
      endDate: formatCellDate_(r[22]) || base.endDate || '',
      endTime: formatCellTime_(r[23]) || base.endTime || '13:00',
      evalRating: String(r[24] || base.evalRating || 'pendiente'),
      evalRealLiters: numOrNull(r[25] !== '' ? r[25] : base.evalRealLiters),
      evalNotes: String(r[26] !== '' ? r[26] : (base.evalNotes || '')),
      notes: String(r[27] !== '' ? r[27] : (base.notes || '')),
      updatedAtISO: String(r[28] || base.updatedAtISO || base.createdAtISO || '')
    }));
  }
  return list;
}

function batchToRow_(b) {
  const updated = b.updatedAtISO || new Date().toISOString();
  const cleanCopy = Object.assign({}, b, { updatedAtISO: updated });
  return [
    String(b.id || ''), String(b.code || ''), "'" + String(b.createdDate || ''), "'" + String(b.createdTime || ''),
    Number(b.tank || 1), String(b.status || 'macerando'), Number(b.macerationDays || 28),
    Number(b.litrosFinales || 0), Number(b.litrosPreFilt || 0), Number(b.huesillosKg || 0),
    Number(b.alcoholL || 0), Number(b.aguaEtapa1L || 0), Number(b.mezclaHidroInicialL || 0),
    Number(b.maceradoNetoL || 0), Number(b.aguaEtapa2L || 0), Number(b.azucarKg || 0),
    Number(b.caldoFrioNetoL || 0), Number(b.aguaTotalL || 0),
    b.ppm !== null && b.ppm !== undefined ? Number(b.ppm) : '', String(b.waterSource || ''),
    "'" + String(b.startDate || ''), "'" + String(b.startTime || ''),
    "'" + String(b.endDate || ''), "'" + String(b.endTime || ''),
    String(b.evalRating || 'pendiente'),
    b.evalRealLiters !== null && b.evalRealLiters !== undefined ? Number(b.evalRealLiters) : '',
    String(b.evalNotes || ''), String(b.notes || ''), updated, JSON.stringify(cleanCopy)
  ];
}

function upsertRowById_(sh, headersLen, idVal, rowArr, appendAtTop) {
  const lastRow = sh.getLastRow();
  if (lastRow >= 2) {
    const ids = sh.getRange(2, 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (String(ids[i][0]).trim() === String(idVal).trim()) {
        sh.getRange(i + 2, 1, 1, headersLen).setValues([rowArr]);
        return;
      }
    }
  }
  if (appendAtTop && lastRow >= 2) {
    sh.insertRowBefore(2);
    sh.getRange(2, 1, 1, headersLen).setValues([rowArr]);
  } else {
    sh.appendRow(rowArr);
  }
}

function deleteBatchRow_(shB, batchId) {
  const lastRow = shB.getLastRow();
  if (lastRow < 2) return false;
  const ids = shB.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) {
    if (String(ids[i][0]).trim() === String(batchId).trim()) {
      shB.deleteRow(i + 2);
      return true;
    }
  }
  return false;
}

// --- PACKAGING HELPERS ---
function readPackagingItems_(shItems) {
  const lr = shItems.getLastRow();
  if (lr < 2) return [];
  const data = shItems.getRange(2, 1, lr - 1, PKG_ITEM_HEADERS.length).getValues();
  const out = [];
  for (let i = 0; i < data.length; i++) {
    const r = data[i];
    const id = String(r[0] || '').trim();
    if (!id) continue;
    let base = {};
    if (r[15]) { try { base = JSON.parse(String(r[15])); } catch (_) {} }
    out.push(Object.assign({}, base, {
      id: id,
      sku: String(r[1] || base.sku || ''),
      category: String(r[2] || base.category || 'botellas'),
      name: String(r[3] || base.name || ''),
      spec: String(r[4] || base.spec || ''),
      unitsPerBox: Number(r[5] !== '' ? r[5] : (base.unitsPerBox || 0)),
      packSize: Number(r[6] !== '' ? r[6] : (base.packSize || 1)),
      stock: Number(r[7] !== '' ? r[7] : (base.stock || 0)),
      minStock: Number(r[8] !== '' ? r[8] : (base.minStock || 0)),
      unitCost: Number(r[9] !== '' ? r[9] : (base.unitCost || 0)),
      supplier: String(r[10] !== '' ? r[10] : (base.supplier || '')),
      location: String(r[11] !== '' ? r[11] : (base.location || '')),
      notes: String(r[12] !== '' ? r[12] : (base.notes || '')),
      active: String(r[13]).toLowerCase() !== 'false',
      updatedAtISO: String(r[14] || base.updatedAtISO || '')
    }));
  }
  return out;
}

function itemToRow_(it) {
  const upd = it.updatedAtISO || new Date().toISOString();
  const cp = Object.assign({}, it, { updatedAtISO: upd });
  return [
    String(it.id || ''), String(it.sku || ''), String(it.category || 'botellas'),
    String(it.name || ''), String(it.spec || ''), Number(it.unitsPerBox || 0),
    Number(it.packSize || 1), Number(it.stock || 0), Number(it.minStock || 0),
    Number(it.unitCost || 0), String(it.supplier || ''), String(it.location || ''),
    String(it.notes || ''), it.active === false ? 'false' : 'true', upd, JSON.stringify(cp)
  ];
}

function readPackagingKits_(shKits) {
  const lr = shKits.getLastRow();
  if (lr < 2) return [];
  const data = shKits.getRange(2, 1, lr - 1, PKG_KIT_HEADERS.length).getValues();
  const out = [];
  for (let i = 0; i < data.length; i++) {
    const r = data[i];
    const id = String(r[0] || '').trim();
    if (!id) continue;
    let base = {};
    if (r[7]) { try { base = JSON.parse(String(r[7])); } catch (_) {} }
    out.push(Object.assign({}, base, {
      id: id,
      name: String(r[1] || base.name || ''),
      productLine: String(r[2] || base.productLine || 'Pupuya'),
      bottleMl: Number(r[3] || base.bottleMl || 750),
      isDefaultPupuya: String(r[4]).toLowerCase() === 'true' || Boolean(base.isDefaultPupuya),
      updatedAtISO: String(r[6] || base.updatedAtISO || '')
    }));
  }
  return out;
}

function kitToRow_(k) {
  const upd = k.updatedAtISO || new Date().toISOString();
  const cp = Object.assign({}, k, { updatedAtISO: upd });
  const summary = (k.components || []).map(c => c.bottlesPerBox ? (c.itemId + ' (1/' + c.bottlesPerBox + ' bot)') : (c.perBottle + 'x ' + c.itemId)).join(', ');
  return [
    String(k.id || ''), String(k.name || ''), String(k.productLine || 'Pupuya'),
    Number(k.bottleMl || 750), k.isDefaultPupuya ? 'true' : 'false', summary, upd, JSON.stringify(cp)
  ];
}

function readPackagingMoves_(shMoves) {
  const lr = shMoves.getLastRow();
  if (lr < 2) return [];
  const data = shMoves.getRange(2, 1, lr - 1, PKG_MOVE_HEADERS.length).getValues();
  const out = [];
  for (let i = 0; i < data.length; i++) {
    const r = data[i];
    const id = String(r[0] || '').trim();
    if (!id) continue;
    let base = {};
    if (r[11]) { try { base = JSON.parse(String(r[11])); } catch (_) {} }
    out.push(Object.assign({}, base, {
      id: id,
      date: formatCellDate_(r[1]) || base.date || '',
      time: formatCellTime_(r[2]) || base.time || '',
      type: String(r[3] || base.type || 'entrada'),
      status: String(r[4] || base.status || 'activo'),
      reference: String(r[5] || base.reference || ''),
      tank: r[6] !== '' ? Number(r[6]) : (base.tank || null),
      summary: String(r[7] || base.summary || ''),
      totalCost: Number(r[8] || base.totalCost || 0),
      notes: String(r[9] || base.notes || ''),
      updatedAtISO: String(r[10] || base.updatedAtISO || '')
    }));
  }
  return out;
}

function moveToRow_(m) {
  const upd = m.updatedAtISO || new Date().toISOString();
  const cp = Object.assign({}, m, { updatedAtISO: upd });
  return [
    String(m.id || ''), "'" + String(m.date || ''), "'" + String(m.time || ''),
    String(m.type || 'entrada'), String(m.status || 'activo'), String(m.reference || ''),
    m.tank ? Number(m.tank) : '', String(m.summary || ''), Number(m.totalCost || 0),
    String(m.notes || ''), upd, JSON.stringify(cp)
  ];
}

function migrateBridgeIfEmpty_(shP, shItems, shKits, shMoves) {
  if (shItems.getLastRow() >= 2) return;
  const rp = readRecipeParams_(shP);
  if (rp && rp.ovandoPackagingState) {
    const st = rp.ovandoPackagingState;
    (st.items || []).forEach(it => upsertRowById_(shItems, PKG_ITEM_HEADERS.length, it.id, itemToRow_(it), false));
    (st.kits || []).forEach(k => upsertRowById_(shKits, PKG_KIT_HEADERS.length, k.id, kitToRow_(k), false));
    (st.movements || []).forEach(m => upsertRowById_(shMoves, PKG_MOVE_HEADERS.length, m.id, moveToRow_(m), true));
    if (st.meta) writePackagingMeta_(shP, st.meta);
  }
}

function buildFullResponse_(sheets) {
  const { shB, shP, shItems, shKits, shMoves } = sheets;
  migrateBridgeIfEmpty_(shP, shItems, shKits, shMoves);
  return {
    ok: true,
    packagingSupported: true,
    serverTime: new Date().toISOString(),
    recipeParams: readRecipeParams_(shP),
    batches: readAllBatches_(shB),
    packagingItems: readPackagingItems_(shItems),
    packagingKits: readPackagingKits_(shKits),
    packagingMovements: readPackagingMoves_(shMoves),
    packagingMeta: readPackagingMeta_(shP)
  };
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const sheets = ensureSheets_();
    const pin = (e && e.parameter && e.parameter.pin) ? e.parameter.pin : '';
    if (!verifyPin_(sheets.shP, pin)) {
      return jsonOut_({ ok: false, error: 'PIN de equipo incorrecto.' });
    }
    return jsonOut_(buildFullResponse_(sheets));
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheets = ensureSheets_();
    const { shB, shP, shItems, shKits, shMoves } = sheets;
    const payload = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    if (!verifyPin_(shP, payload.pin)) {
      return jsonOut_({ ok: false, error: 'PIN de equipo incorrecto.' });
    }

    migrateBridgeIfEmpty_(shP, shItems, shKits, shMoves);
    const action = payload.action || 'pull';

    if (action === 'upsertBatch' && payload.batch) {
      upsertRowById_(shB, BATCH_HEADERS.length, payload.batch.id, batchToRow_(payload.batch), true);
    } else if (action === 'deleteBatch' && payload.id) {
      deleteBatchRow_(shB, payload.id);
    } else if (action === 'saveParams' && payload.recipeParams) {
      writeRecipeParams_(shP, payload.recipeParams);
    } else if (action === 'syncAll') {
      if (payload.recipeParams) writeRecipeParams_(shP, payload.recipeParams);
      const mapById = {};
      readAllBatches_(shB).forEach(item => { mapById[item.id] = item; });
      (payload.batches || []).forEach(inc => {
        if (!inc || !inc.id) return;
        const cur = mapById[inc.id];
        if (!cur || String(inc.updatedAtISO || '') >= String(cur.updatedAtISO || '')) {
          upsertRowById_(shB, BATCH_HEADERS.length, inc.id, batchToRow_(inc), true);
        }
      });
    } else if (action === 'syncPackaging') {
      const itemMap = {};
      readPackagingItems_(shItems).forEach(x => { itemMap[x.id] = x; });
      (payload.items || []).forEach(inc => {
        if (!inc || !inc.id) return;
        const cur = itemMap[inc.id];
        if (!cur || String(inc.updatedAtISO || '') >= String(cur.updatedAtISO || '')) {
          upsertRowById_(shItems, PKG_ITEM_HEADERS.length, inc.id, itemToRow_(inc), false);
        }
      });
      const kitMap = {};
      readPackagingKits_(shKits).forEach(x => { kitMap[x.id] = x; });
      (payload.kits || []).forEach(inc => {
        if (!inc || !inc.id) return;
        const cur = kitMap[inc.id];
        if (!cur || String(inc.updatedAtISO || '') >= String(cur.updatedAtISO || '')) {
          upsertRowById_(shKits, PKG_KIT_HEADERS.length, inc.id, kitToRow_(inc), false);
        }
      });
      const moveMap = {};
      readPackagingMoves_(shMoves).forEach(x => { moveMap[x.id] = x; });
      (payload.movements || []).forEach(inc => {
        if (!inc || !inc.id) return;
        const cur = moveMap[inc.id];
        if (!cur || String(inc.updatedAtISO || '') >= String(cur.updatedAtISO || '')) {
          upsertRowById_(shMoves, PKG_MOVE_HEADERS.length, inc.id, moveToRow_(inc), true);
        }
      });
      if (payload.meta) writePackagingMeta_(shP, payload.meta);
    }

    return jsonOut_(buildFullResponse_(sheets));
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
