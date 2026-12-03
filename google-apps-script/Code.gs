/**
 * PUPUYA — Conector en la Nube para Google Sheets (Google Apps Script)
 * Hoja vinculada: "Pupuya — Base de Datos Producción"
 *
 * INSTRUCCIONES RÁPIDAS (UNA SOLA VEZ):
 * 1. En esta planilla de Google Sheets, abre el menú: Extensiones > Apps Script
 * 2. Borra cualquier texto que aparezca en el editor y pega TODO este código.
 * 3. Haz clic en el ícono de Guardar (disquete) arriba.
 * 4. Arriba a la derecha, haz clic en "Implementar" > "Nueva implementación".
 * 5. En "Seleccionar tipo" (ícono de engranaje), elige "Aplicación web".
 * 6. Configura estos dos campos exactamente así:
 *      - Ejecutar como: "Yo" (tu correo)
 *      - Quién tiene acceso: "Cualquier persona"
 * 7. Haz clic en "Implementar", autoriza el acceso con tu cuenta de Google
 *    (si sale aviso de "Google no verificó esta app", haz clic en "Configuración avanzada" > "Ir a ... (no seguro)" > "Permitir").
 * 8. Copia la "URL de la aplicación web" (termina en /exec) y pégala en la App Pupuya (o en el chat).
 */

const SHEET_BATCHES = 'Batches';
const SHEET_PARAMS = 'Parametros';

const BATCH_HEADERS = [
  'ID_Unico',
  'Codigo_Batch',
  'Fecha_Registro',
  'Hora_Registro',
  'Estanque',
  'Estado',
  'Dias_Maceracion',
  'Litros_Finales_20GL',
  'Mezcla_PreFiltracion_20GL',
  'Huesillos_Totales_KG',
  'Alcohol_96_Lts',
  'Agua_Etapa1_Maceracion_Lts',
  'Mezcla_Hidro40_Inicial_Lts',
  'Macerado_Neto_40GL_Lts',
  'Agua_Etapa2_Coccion_Lts',
  'Azucar_Coccion_KG',
  'Caldo_Frio_Neto_Lts',
  'Agua_Total_Proceso_Lts',
  'Agua_PPM',
  'Origen_Agua',
  'Inicio_Maceracion_Fecha',
  'Inicio_Maceracion_Hora',
  'Fin_Maceracion_Fecha',
  'Fin_Maceracion_Hora',
  'Evaluacion_PPM',
  'Litros_Reales_Obtenidos',
  'Notas_Evaluacion',
  'Notas_Batch',
  'Actualizado_ISO',
  'Datos_JSON'
];

function ensureSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let shB = ss.getSheetByName(SHEET_BATCHES);
  if (!shB) {
    shB = ss.insertSheet(SHEET_BATCHES);
    shB.appendRow(BATCH_HEADERS);
    shB.setFrozenRows(1);
  } else if (shB.getLastRow() === 0) {
    shB.appendRow(BATCH_HEADERS);
    shB.setFrozenRows(1);
  }

  let shP = ss.getSheetByName(SHEET_PARAMS);
  if (!shP) {
    shP = ss.insertSheet(SHEET_PARAMS);
    shP.getRange(1, 1, 3, 2).setValues([
      ['Clave', 'Valor'],
      ['PIN_EQUIPO', ''],
      ['RECIPE_PARAMS_JSON', '']
    ]);
    shP.setFrozenRows(1);
  }
  return { ss, shB, shP };
}

function verifyPin_(shP, providedPin) {
  const lastRow = shP.getLastRow();
  if (lastRow < 2) return true;
  const rows = shP.getRange(2, 1, lastRow - 1, 2).getValues();
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === 'PIN_EQUIPO') {
      const expected = String(rows[i][1] || '').trim();
      if (!expected) return true;
      return String(providedPin || '').trim() === expected;
    }
  }
  return true;
}

function readRecipeParams_(shP) {
  const lastRow = shP.getLastRow();
  if (lastRow < 2) return null;
  const rows = shP.getRange(2, 1, lastRow - 1, 2).getValues();
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === 'RECIPE_PARAMS_JSON' && rows[i][1]) {
      try { return JSON.parse(String(rows[i][1])); } catch (_) { return null; }
    }
  }
  return null;
}

function writeRecipeParams_(shP, recipeParams) {
  if (!recipeParams) return;
  const lastRow = Math.max(1, shP.getLastRow());
  const rows = lastRow >= 2 ? shP.getRange(2, 1, lastRow - 1, 2).getValues() : [];
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === 'RECIPE_PARAMS_JSON') {
      shP.getRange(i + 2, 2).setValue(JSON.stringify(recipeParams));
      return;
    }
  }
  shP.appendRow(['RECIPE_PARAMS_JSON', JSON.stringify(recipeParams)]);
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
    const batch = Object.assign({}, base, {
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
    });
    list.push(batch);
  }
  return list;
}

function batchToRow_(b) {
  const updated = b.updatedAtISO || new Date().toISOString();
  const cleanCopy = Object.assign({}, b, { updatedAtISO: updated });
  return [
    String(b.id || ''),
    String(b.code || ''),
    "'" + String(b.createdDate || ''),
    "'" + String(b.createdTime || ''),
    Number(b.tank || 1),
    String(b.status || 'macerando'),
    Number(b.macerationDays || 28),
    Number(b.litrosFinales || 0),
    Number(b.litrosPreFilt || 0),
    Number(b.huesillosKg || 0),
    Number(b.alcoholL || 0),
    Number(b.aguaEtapa1L || 0),
    Number(b.mezclaHidroInicialL || 0),
    Number(b.maceradoNetoL || 0),
    Number(b.aguaEtapa2L || 0),
    Number(b.azucarKg || 0),
    Number(b.caldoFrioNetoL || 0),
    Number(b.aguaTotalL || 0),
    b.ppm !== null && b.ppm !== undefined ? Number(b.ppm) : '',
    String(b.waterSource || ''),
    "'" + String(b.startDate || ''),
    "'" + String(b.startTime || ''),
    "'" + String(b.endDate || ''),
    "'" + String(b.endTime || ''),
    String(b.evalRating || 'pendiente'),
    b.evalRealLiters !== null && b.evalRealLiters !== undefined ? Number(b.evalRealLiters) : '',
    String(b.evalNotes || ''),
    String(b.notes || ''),
    updated,
    JSON.stringify(cleanCopy)
  ];
}

function upsertBatchRow_(shB, b) {
  const lastRow = shB.getLastRow();
  if (lastRow >= 2) {
    const ids = shB.getRange(2, 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (String(ids[i][0]).trim() === String(b.id).trim()) {
        shB.getRange(i + 2, 1, 1, BATCH_HEADERS.length).setValues([batchToRow_(b)]);
        return;
      }
    }
  }
  shB.insertRowBefore(2);
  shB.getRange(2, 1, 1, BATCH_HEADERS.length).setValues([batchToRow_(b)]);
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

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const { shB, shP } = ensureSheets_();
    const pin = (e && e.parameter && e.parameter.pin) ? e.parameter.pin : '';
    if (!verifyPin_(shP, pin)) {
      return jsonOut_({ ok: false, error: 'PIN de equipo incorrecto.' });
    }
    return jsonOut_({
      ok: true,
      serverTime: new Date().toISOString(),
      recipeParams: readRecipeParams_(shP),
      batches: readAllBatches_(shB)
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const { shB, shP } = ensureSheets_();
    const payload = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    if (!verifyPin_(shP, payload.pin)) {
      return jsonOut_({ ok: false, error: 'PIN de equipo incorrecto.' });
    }

    const action = payload.action || 'pull';
    if (action === 'upsertBatch' && payload.batch) {
      upsertBatchRow_(shB, payload.batch);
    } else if (action === 'deleteBatch' && payload.id) {
      deleteBatchRow_(shB, payload.id);
    } else if (action === 'saveParams' && payload.recipeParams) {
      writeRecipeParams_(shP, payload.recipeParams);
    } else if (action === 'syncAll') {
      if (payload.recipeParams) writeRecipeParams_(shP, payload.recipeParams);
      const existing = readAllBatches_(shB);
      const mapById = {};
      existing.forEach(item => { mapById[item.id] = item; });
      const incoming = Array.isArray(payload.batches) ? payload.batches : [];
      incoming.forEach(inc => {
        if (!inc || !inc.id) return;
        const cur = mapById[inc.id];
        if (!cur || String(inc.updatedAtISO || '') >= String(cur.updatedAtISO || '')) {
          upsertBatchRow_(shB, inc);
        }
      });
    }

    return jsonOut_({
      ok: true,
      serverTime: new Date().toISOString(),
      recipeParams: readRecipeParams_(shP),
      batches: readAllBatches_(shB)
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
