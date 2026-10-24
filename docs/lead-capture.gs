/**
 * Triveni Cabs - website lead capture.
 *
 * Paired with src/app/api/lead/route.js in the website repo. That route POSTs
 * JSON here from the server, so there is no CORS and this URL is never exposed
 * to a browser.
 *
 * THERE IS NOTHING TO RUN BY HAND. Paste this file over Code.gs, then
 *   Deploy > Manage deployments > pencil > Version: New version > Deploy
 * and that is the whole job. The column repair below runs itself, once, on the
 * next request that reaches this script - a real lead, or simply opening the
 * /exec URL in a browser, which prints what it did.
 *
 * This file is deliberately plain ASCII. An earlier version used typographic
 * dashes and a rupee sign in the comments, and pasting it produced
 * "SyntaxError: Invalid or unexpected token".
 *
 *
 * WHY THE DATA WAS LANDING IN COLUMN L
 * ------------------------------------
 * The previous version decided whether the Sheet had a column for a field by
 * an exact, case-sensitive string comparison:
 *
 *     if (headers.indexOf('phone') === -1) { append a new column }
 *
 * The Sheet's header row says "Phone", not "phone". No payload key matched any
 * of the 11 headings already in A-K, so the script concluded there was nowhere
 * to put any field and appended all twelve at L through W. A-K kept their
 * headings and went blank, which is why the date left column A.
 *
 * The column letter is the proof of the count: new headers go to
 * headers.length + 1, and L is column 12, so there were exactly 11 headings.
 * Nothing was lost - every lead is present, eleven columns to the right.
 *
 * TWO FIXES, BOTH IN THIS FILE
 * ----------------------------
 * 1. Headers are matched by MEANING from now on. normalise_() lowercases the
 *    heading and strips everything that is not a letter or digit, so "Phone",
 *    "phone", "Phone Number" and "Mobile No." all resolve to the same field
 *    and the value lands in the column that is already there. See ALIASES.
 *
 * 2. migrateOnce_() repairs the damage already done: it moves every stranded
 *    value from the duplicate columns back into the original, deletes the
 *    emptied duplicates, gives any raw payload heading a readable name,
 *    removes the manual test rows, and keeps the phone column as text. It is
 *    gated on a Script Property so it happens exactly once, and it is wrapped
 *    so that a failure can never cost a lead.
 */

// The canonical order, used only when the Sheet is blank and this script has
// to create the header row itself. 'ts' first, so a fresh Sheet gets the date
// in column A. Add to the END when the payload gains a field.
var COLUMNS = [
  'ts',
  'type',
  'name',
  'phone',
  'email',
  'fromCity',
  'toCity',
  'date',
  'flexibleDate',
  'passengers',
  'pageType',
  'source'
];

/**
 * Header spellings that mean each field. Compared after lowercasing and
 * removing every character that is not a letter or digit, so "From City",
 * "from_city" and "FROMCITY" all normalise to "fromcity".
 *
 * ONE AMBIGUITY WORTH KNOWING: the payload carries two dates. 'ts' is when the
 * enquiry was submitted; 'date' is when the customer wants to travel. A column
 * headed simply "Date" is read as the TRAVEL date. If a column is headed
 * "Date" but holds the submission time, rename it to "Timestamp" - guessing
 * from position would be right on this Sheet and wrong on the next one.
 */
var ALIASES = {
  ts: ['ts', 'timestamp', 'time', 'datetime', 'submitted', 'submittedon',
       'submittedat', 'entrydate', 'entrytime', 'leaddate', 'createdon',
       'createdat', 'receivedon', 'enquirydate', 'enquiredon'],
  type: ['type', 'leadtype', 'eventtype', 'enquirytype', 'action', 'event'],
  name: ['name', 'fullname', 'customername', 'clientname', 'passengername',
         'guestname', 'contactname'],
  phone: ['phone', 'phoneno', 'phonenumber', 'mobile', 'mobileno',
          'mobilenumber', 'contact', 'contactno', 'contactnumber', 'whatsapp',
          'whatsappno', 'whatsappnumber', 'number'],
  email: ['email', 'emailid', 'emailaddress', 'mail', 'mailid'],
  fromCity: ['fromcity', 'from', 'pickup', 'pickupcity', 'pickuplocation',
             'pickuppoint', 'origin', 'origincity', 'sourcecity', 'fromlocation'],
  toCity: ['tocity', 'to', 'drop', 'dropcity', 'droplocation', 'droppoint',
           'destination', 'destinationcity', 'tolocation'],
  date: ['date', 'traveldate', 'journeydate', 'tripdate', 'pickupdate',
         'dateoftravel', 'travellingdate', 'departuredate'],
  flexibleDate: ['flexibledate', 'flexible', 'datesflexible', 'isflexible',
                 'flexibledates'],
  passengers: ['passengers', 'passenger', 'pax', 'noofpassengers',
               'numberofpassengers', 'persons', 'people', 'seats'],
  pageType: ['pagetype', 'page', 'pagecategory', 'formtype', 'pagename'],
  source: ['source', 'sourceurl', 'url', 'pageurl', 'landingpage', 'path',
           'pagepath', 'referrer']
};

/** A readable heading for each raw payload key. Used by the repair only. */
var LABELS = {
  ts: 'Timestamp',
  type: 'Lead Type',
  name: 'Name',
  phone: 'Phone',
  email: 'Email',
  fromCity: 'From City',
  toCity: 'To City',
  date: 'Travel Date',
  flexibleDate: 'Flexible Date',
  passengers: 'Passengers',
  pageType: 'Page Type',
  source: 'Source'
};

/**
 * Rows left by last week's manual tests, matched as an EXACT value of the
 * timestamp cell after trimming and lowercasing - not as a substring, and not
 * against the name cell.
 *
 * This was a substring match over ts and name until the Sheet turned out to
 * hold roughly 20,000 real leads. "manual test" as a substring would also have
 * matched a customer or company called, say, "Manual Testing Services", and
 * one wrongly deleted lead is a worse outcome than two test rows left in
 * place. An exact match on a cell whose real values are all dates or a real
 * timestamp string cannot collide with a customer's name at all.
 *
 * TEST_ROW_LIMIT is the second guard: if more rows match than this, NONE are
 * deleted and the matches are reported instead. Two rows are expected. Any
 * larger number means the matcher is wrong, and the right response to that is
 * to stop, not to carry on deleting.
 */
var TEST_MARKERS = ['manual test', 'manual test 1', 'manual test 2', 'test delete me'];
var TEST_ROW_LIMIT = 5;

// A conflict leaves the migration unset so it retries. Bound the retries, or a
// conflict nobody settles makes every single lead re-read the whole Sheet.
var MIGRATION_ATTEMPTS_KEY = 'leadColumnMigrationAttempts';
var MIGRATION_MAX_ATTEMPTS = 5;

var SHEET_NAME = 'Leads';

// Bump this string to make the repair run again on a future deployment.
var MIGRATION_KEY = 'leadColumnMigration';
var MIGRATION_VERSION = 'columns-by-meaning-v1';

/* ===================================================================== */

function doPost(e) {
  // One writer at a time. Two leads landing in the same second can otherwise
  // both read the same last row and one overwrites the other. It also means
  // only one of them can be inside the repair below.
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (err) {
    return reply(false, 'busy');
  }

  try {
    var data = parseBody(e);
    if (!data) {
      return reply(false, 'bad_json');
    }

    // A phone is required ONLY for a form lead. The types whatsapp_click,
    // whatsapp_sent and phone_call are attribution events and legitimately
    // carry no phone. Rejecting them here is what loses them.
    var type = String(data.type || 'form_lead');
    if (type === 'form_lead') {
      var digits = String(data.phone || '').replace(/[^0-9]/g, '');
      if (digits.length < 10) {
        return reply(false, 'invalid_phone');
      }
    }

    var sheet = getSheet();

    // Self-heal before working out where this lead goes, so it lands in the
    // repaired layout rather than the broken one. Cannot throw - see below.
    migrateOnce_(sheet);

    var plan = planColumns(sheet, data);

    // One cell per column, in the Sheet's own column order. A column this
    // script cannot map to a field is left blank rather than filled with the
    // next value along, which is what shifts every heading by one.
    var row = [];
    for (var c = 0; c < plan.keyByColumn.length; c++) {
      var key = plan.keyByColumn[c];
      row.push(key ? format(key, data[key]) : '');
    }

    sheet.appendRow(row);
    return reply(true, 'ok');
  } catch (err) {
    console.error('lead append failed: ' + err);
    return reply(false, 'error');
  } finally {
    lock.releaseLock();
  }
}

/**
 * A GET is a health check and must never append a lead. It is also the way to
 * trigger the one-time repair without waiting for an enquiry: open the /exec
 * URL in a browser and the report is the page you get back.
 */
function doGet() {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (err) {
    return text_('busy - another request is holding the lock, try again');
  }
  try {
    var report = migrateOnce_(getSheet());
    if (!report) {
      return text_('alive. Columns already aligned, nothing to repair.');
    }
    return text_(report.join('\n'));
  } catch (err) {
    return text_('alive, but the check failed: ' + err);
  } finally {
    lock.releaseLock();
  }
}

/* ---- the one-time repair -------------------------------------------- */

/**
 * Runs the repair at most once, ever.
 *
 * Wrapped so it cannot cost a lead: if anything in here throws, the error is
 * logged and doPost carries on to append the row. A failed tidy-up must never
 * be the reason an enquiry is lost.
 *
 * The flag is only set on a clean run. A run stopped by a conflict leaves it
 * unset, so it will try again next time once the conflict is settled by hand.
 *
 * @returns {string[]|null} the report lines, or null if there was nothing to do
 */
function migrateOnce_(sheet) {
  try {
    var props = PropertiesService.getScriptProperties();
    if (props.getProperty(MIGRATION_KEY) === MIGRATION_VERSION) {
      return null;
    }
    // Bound the retries. A conflict nobody settles would otherwise make every
    // lead re-read the whole Sheet, which at 20,000 rows is not free. Leads
    // keep landing in the right columns either way - that is planColumns'
    // first-column-wins rule, which does not depend on this repair.
    var attempts = parseInt(props.getProperty(MIGRATION_ATTEMPTS_KEY) || '0', 10);
    if (attempts >= MIGRATION_MAX_ATTEMPTS) {
      props.setProperty(MIGRATION_KEY, MIGRATION_VERSION);
      console.error('column repair gave up after ' + attempts + ' attempts.'
        + ' Leads are landing in the correct columns regardless; the stranded'
        + ' values in the duplicate columns need moving by hand.');
      return null;
    }
    props.setProperty(MIGRATION_ATTEMPTS_KEY, String(attempts + 1));

    var result = repairColumns_(sheet);
    if (result.clean) {
      props.setProperty(MIGRATION_KEY, MIGRATION_VERSION);
    }
    for (var i = 0; i < result.lines.length; i++) {
      console.log(result.lines[i]);
    }
    return result.lines;
  } catch (err) {
    console.error('column repair failed, leads unaffected: ' + err);
    return null;
  }
}

/**
 * Move stranded values home, delete the emptied duplicate columns, make the
 * headings readable, drop the test rows, keep phone as text.
 *
 * Safety properties, in order of how much they matter:
 *   - A value moves only into an EMPTY cell. Nothing is ever overwritten.
 *   - If any row holds DIFFERENT values in both the original and the duplicate
 *     column, nothing is moved or deleted at all. The conflicts are reported
 *     and the migration flag stays unset.
 *   - Only the columns that actually change are written back, so a formula in
 *     an untouched cell is not rewritten.
 *   - Duplicate columns are deleted right to left, and test rows bottom up, or
 *     each deletion shifts the index of the next.
 *   - Running twice is a no-op.
 */
function repairColumns_(sheet) {
  var lines = [];
  function say(s) { lines.push(s); }

  var lastCol = sheet.getLastColumn();
  var lastRow = sheet.getLastRow();
  say('Sheet "' + sheet.getName() + '": ' + lastCol + ' columns, ' + lastRow + ' rows');

  if (lastCol < 1 || lastRow < 1) {
    say('The sheet is empty. Nothing to repair.');
    return { clean: true, lines: lines };
  }

  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];

  // The first column claiming a field keeps it. A later column meaning the
  // same field is a stranded duplicate - which is what L-W are.
  var primaryCol = {};
  var dupes = [];
  for (var c = 0; c < headers.length; c++) {
    var key = canonicalKey(headers[c]);
    if (!key) {
      continue;
    }
    if (!primaryCol[key]) {
      primaryCol[key] = c + 1;
    } else {
      dupes.push({ col: c + 1, key: key, header: String(headers[c]) });
    }
  }

  if (dupes.length === 0) {
    say('No duplicate columns - already aligned.');
  } else {
    say(dupes.length + ' duplicate column(s) holding stranded leads:');
    for (var d = 0; d < dupes.length; d++) {
      say('   ' + colLetter_(dupes[d].col) + ' "' + dupes[d].header + '"  ->  '
        + colLetter_(primaryCol[dupes[d].key]) + ' "'
        + headers[primaryCol[dupes[d].key] - 1] + '"');
    }

    var nRows = lastRow - 1;
    var moves = 0;
    var conflicts = [];
    var touched = {};
    var minRow = null;
    var maxRow = null;
    var values = nRows > 0 ? sheet.getRange(2, 1, nRows, lastCol).getValues() : [];

    for (var r = 0; r < nRows; r++) {
      for (var i = 0; i < dupes.length; i++) {
        var from = dupes[i].col - 1;
        var to = primaryCol[dupes[i].key] - 1;
        var v = values[r][from];
        if (blank_(v)) {
          continue;
        }
        var existing = values[r][to];
        if (blank_(existing)) {
          values[r][to] = v;
          touched[to] = true;
          if (minRow === null || r < minRow) { minRow = r; }
          if (maxRow === null || r > maxRow) { maxRow = r; }
          moves++;
        } else if (String(existing) !== String(v)) {
          conflicts.push('row ' + (r + 2) + ', ' + dupes[i].key + ': '
            + colLetter_(to + 1) + ' has "' + existing + '" but '
            + colLetter_(from + 1) + ' has "' + v + '"');
        }
      }
    }

    if (conflicts.length > 0) {
      say('');
      say('STOPPED. NOTHING HAS BEEN CHANGED.');
      say(conflicts.length + ' row(s) hold different values in both the original'
        + ' and the duplicate column. Moving or deleting either would lose data.');
      say('Settle these by hand; the repair will try again on the next request:');
      for (var k = 0; k < Math.min(conflicts.length, 25); k++) {
        say('   ' + conflicts[k]);
      }
      if (conflicts.length > 25) {
        say('   ... and ' + (conflicts.length - 25) + ' more');
      }
      return { clean: false, lines: lines };
    }

    // Write back only the ROWS that changed, not the whole column.
    //
    // Writing a whole column would rewrite all ~20,000 untouched leads with
    // their own values on every pass. That is slow, and it is not merely slow:
    // getValues() returns a formula's RESULT, so setValues() would replace any
    // formula in those cells with a frozen value. The stranded rows are
    // contiguous - they were all appended after the Sheet broke - so one tight
    // band per column covers them.
    if (minRow !== null) {
      var band = maxRow - minRow + 1;
      var cols = Object.keys(touched);
      for (var t = 0; t < cols.length; t++) {
        var ci = parseInt(cols[t], 10);
        var column = [];
        for (var rr = minRow; rr <= maxRow; rr++) {
          column.push([values[rr][ci]]);
        }
        sheet.getRange(minRow + 2, ci + 1, band, 1).setValues(column);
      }
      say('   wrote rows ' + (minRow + 2) + '-' + (maxRow + 2) + ' only ('
        + band + ' of ' + nRows + '), leaving ' + (nRows - band)
        + ' untouched row(s) alone.');
    }

    dupes.sort(function (a, b) { return b.col - a.col; });
    for (var dd = 0; dd < dupes.length; dd++) {
      sheet.deleteColumn(dupes[dd].col);
    }
    say('   ' + moves + ' value(s) moved, ' + dupes.length + ' column(s) deleted.');
  }

  // Readable headings. Only a heading that is EXACTLY a raw payload key is
  // touched, so a heading written by hand is never renamed.
  var nowCol = sheet.getLastColumn();
  var nowHeaders = nowCol > 0 ? sheet.getRange(1, 1, 1, nowCol).getValues()[0] : [];
  var renamed = 0;
  for (var h = 0; h < nowHeaders.length; h++) {
    var raw = String(nowHeaders[h]);
    if (LABELS[raw] && LABELS[raw] !== raw) {
      sheet.getRange(1, h + 1, 1, 1).setValue(LABELS[raw]);
      say('Renamed ' + colLetter_(h + 1) + ' "' + raw + '" -> "' + LABELS[raw] + '"');
      nowHeaders[h] = LABELS[raw];
      renamed++;
    }
  }

  // Locate ts / name / phone for the test-row sweep and the number format.
  var tsCol = -1;
  var nameCol = -1;
  var phoneCol = -1;
  for (var m = 0; m < nowHeaders.length; m++) {
    var mk = canonicalKey(nowHeaders[m]);
    if (mk === 'ts' && tsCol === -1) { tsCol = m; }
    if (mk === 'name' && nameCol === -1) { nameCol = m; }
    if (mk === 'phone' && phoneCol === -1) { phoneCol = m; }
  }

  // The manual test rows. EXACT match on the timestamp cell only - see the
  // comment on TEST_MARKERS for why this is not a substring search.
  var rowCount = sheet.getLastRow();
  var removed = 0;
  if (rowCount > 1 && tsCol >= 0) {
    var tsValues = sheet.getRange(2, tsCol + 1, rowCount - 1, 1).getValues();
    var hits = [];
    for (var g = 0; g < tsValues.length; g++) {
      var cell = tsValues[g][0];
      // A real lead's timestamp is a Date or a date string. Only a plain
      // string can equal a marker, so a Date is never even compared.
      if (cell instanceof Date) {
        continue;
      }
      var probe = String(cell === null || cell === undefined ? '' : cell)
        .trim().toLowerCase();
      if (!probe) {
        continue;
      }
      if (TEST_MARKERS.indexOf(probe) !== -1) {
        hits.push({ row: g + 2, value: probe });
      }
    }

    if (hits.length > TEST_ROW_LIMIT) {
      say('');
      say(hits.length + ' rows match a test marker, which is more than the '
        + TEST_ROW_LIMIT + ' expected. NONE have been deleted - that many'
        + ' matches means the matcher is wrong, not that there are that many'
        + ' test rows. Rows: '
        + hits.slice(0, 10).map(function (h) { return h.row; }).join(', ')
        + (hits.length > 10 ? ', ...' : ''));
    } else {
      // Bottom up, or each deletion shifts the index of the next.
      for (var hh = hits.length - 1; hh >= 0; hh--) {
        say('Deleted test row ' + hits[hh].row + ': "' + hits[hh].value + '"');
        sheet.deleteRow(hits[hh].row);
        removed++;
      }
    }
  }

  // Keep the phone column plain text. Sheets otherwise reads a long number as
  // a number, displays 9.87654e+9, and a leading zero disappears.
  if (phoneCol >= 0 && sheet.getMaxRows() > 1) {
    sheet.getRange(2, phoneCol + 1, sheet.getMaxRows() - 1, 1).setNumberFormat('@STRING@');
  }

  // The result, printed, so it is visible rather than assumed.
  say('');
  say('Final mapping:');
  var finalCol = sheet.getLastColumn();
  var finalHeaders = finalCol > 0 ? sheet.getRange(1, 1, 1, finalCol).getValues()[0] : [];
  var seen = {};
  for (var f = 0; f < finalHeaders.length; f++) {
    var fk = canonicalKey(finalHeaders[f]);
    var note;
    if (fk && !seen[fk]) {
      seen[fk] = true;
      note = '-> ' + fk;
    } else if (fk) {
      note = '-> ' + fk + '  (already taken by an earlier column; stays blank)';
    } else {
      note = '(not recognised; stays blank)';
    }
    say('   ' + colLetter_(f + 1) + '  "' + finalHeaders[f] + '"  ' + note);
  }
  var missing = [];
  for (var ck = 0; ck < COLUMNS.length; ck++) {
    if (!seen[COLUMNS[ck]]) {
      missing.push(COLUMNS[ck]);
    }
  }
  say('');
  say(missing.length
    ? 'No column yet for: ' + missing.join(', ') + '. One will be appended at the end.'
    : 'Every field has a column. Nothing will be appended again.');
  say('Repaired: ' + renamed + ' heading(s) renamed, ' + removed + ' test row(s) removed.');
  say('This will not run again.');

  return { clean: true, lines: lines };
}

/* ---- the per-lead column plan --------------------------------------- */

/**
 * Work out which field belongs in which column, creating the header row on a
 * blank Sheet and appending a column only for a field the Sheet genuinely has
 * nowhere to put. Returns keyByColumn: one entry per column, left to right,
 * holding the field name or null.
 */
function planColumns(sheet, data) {
  var lastCol = sheet.getLastColumn();
  var headers = [];

  if (lastCol > 0 && sheet.getLastRow() > 0) {
    var existing = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    for (var i = 0; i < existing.length; i++) {
      headers.push(String(existing[i]));
    }
  }

  if (headers.length === 0 || headers.join('') === '') {
    headers = COLUMNS.slice();
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  // First column claiming a field wins, so a leftover duplicate further right
  // is ignored rather than fought over.
  var keyByColumn = [];
  var claimed = {};
  for (var c = 0; c < headers.length; c++) {
    var key = canonicalKey(headers[c]);
    if (key && !claimed[key]) {
      claimed[key] = true;
      keyByColumn.push(key);
    } else {
      keyByColumn.push(null);
    }
  }

  // Only now, a column for a field that really has none. Appended in the
  // canonical order so the result is predictable, not payload-key order.
  var added = [];
  for (var k = 0; k < COLUMNS.length; k++) {
    if (!claimed[COLUMNS[k]]) {
      added.push(COLUMNS[k]);
      claimed[COLUMNS[k]] = true;
    }
  }
  var payloadKeys = Object.keys(data);
  for (var p = 0; p < payloadKeys.length; p++) {
    if (!claimed[payloadKeys[p]] && COLUMNS.indexOf(payloadKeys[p]) === -1) {
      added.push(payloadKeys[p]);
      claimed[payloadKeys[p]] = true;
    }
  }

  if (added.length > 0) {
    sheet.getRange(1, headers.length + 1, 1, added.length).setValues([added]);
    sheet.getRange(1, headers.length + 1, 1, added.length).setFontWeight('bold');
    for (var a = 0; a < added.length; a++) {
      keyByColumn.push(added[a]);
    }
  }

  // Guarded: on a sheet trimmed to a single row, getRange(2, ...) is out of
  // bounds and throws, which would lose the lead this call was made for.
  var rowsBelowHeader = sheet.getMaxRows() - 1;
  if (rowsBelowHeader > 0) {
    var phoneCol = keyByColumn.indexOf('phone') + 1;
    if (phoneCol > 0) {
      sheet.getRange(2, phoneCol, rowsBelowHeader, 1).setNumberFormat('@STRING@');
    }
    // The timestamp column holds real Dates now (see format()), so give it a
    // date format rather than letting Sheets show a serial number.
    var tsCol = keyByColumn.indexOf('ts') + 1;
    if (tsCol > 0) {
      sheet.getRange(2, tsCol, rowsBelowHeader, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
    }
  }

  return { keyByColumn: keyByColumn };
}

/* ---- plumbing -------------------------------------------------------- */

function parseBody(e) {
  // The route sends Content-Type: application/json, so the body is HERE and
  // NOT in e.parameter. A script reading e.parameter.phone gets undefined.
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (err) {
      return null;
    }
  }
  // Fallback for a form-encoded post, in case anything else ever calls this.
  if (e && e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }
  return null;
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
  }
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  return sheet;
}

function blank_(v) {
  return v === '' || v === null || v === undefined;
}

/** "Phone Number" -> "phonenumber". Used on both sides of every comparison. */
function normalise_(header) {
  return String(header === null || header === undefined ? '' : header)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

/** The field a header stands for, or null if it is not recognised. */
function canonicalKey(header) {
  var norm = normalise_(header);
  if (!norm) {
    return null;
  }
  var keys = Object.keys(ALIASES);
  for (var i = 0; i < keys.length; i++) {
    if (ALIASES[keys[i]].indexOf(norm) !== -1) {
      return keys[i];
    }
  }
  return null;
}

function colLetter_(index1) {
  var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var n = index1 - 1;
  if (n < 26) {
    return letters.charAt(n);
  }
  return letters.charAt(Math.floor(n / 26) - 1) + letters.charAt(n % 26);
}

function format(key, value) {
  // The timestamp is stamped HERE, by the Sheet, and the one in the payload is
  // ignored. Three reasons it is better this way:
  //   - It is a real Date object, so the column sorts and filters as a date.
  //     The website sent "20/10/2026, 11:45:30 pm" as TEXT, which Sheets sorts
  //     alphabetically - every January ahead of every February, 2025 mixed in
  //     with 2026.
  //   - It cannot be missing. A payload that arrives without ts left the cell
  //     blank, and a lead with no time on it is hard to chase.
  //   - It is one clock. The website's time and the Sheet's own were always
  //     within a second of each other, but only one of them is the clock the
  //     Sheet formats and the timezone it displays.
  if (key === 'ts') {
    return new Date();
  }
  if (value === undefined || value === null) {
    return '';
  }
  if (key === 'flexibleDate') {
    return value ? 'yes' : 'no';
  }
  return String(value);
}

function reply(ok, message) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: ok, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}

function text_(body) {
  return ContentService
    .createTextOutput(body)
    .setMimeType(ContentService.MimeType.TEXT);
}
