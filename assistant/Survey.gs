/**
 * TVS Dealer Satisfaction Survey (objective TVS/QMS/MP/07, ISO 9001 clause 9.1.2).
 * Public dealer form (GitHub Pages, no login) + results page (same username + PIN as the ISO dashboard).
 * Data: Google Sheet "TVS Dealer Satisfaction Survey - Responses" (tabs Responses, Dealers, Settings).
 * Scoring is the same as the 2024/2025 Customer Satisfaction Monitoring Sheet (TVS/QMS/CS/02):
 *   Highly Satisfied 10, Satisfied 7, Unsatisfied 3, Highly Unsatisfied 0, Not applicable left out.
 */

var SURVEY_SHEET_ID = '1NBt2nqNF0z7SgA3bqCd6NoOrmCrriLRVUvlD8w4MM9A';
var SURVEY_POINTS = { HS: 10, S: 7, U: 3, HU: 0 };
var SURVEY_LABELS = { HS: 'Highly Satisfied', S: 'Satisfied', U: 'Unsatisfied', HU: 'Highly Unsatisfied', NA: 'Not applicable' };
var SURVEY_REASONS = { prev: 'Previous experience with us', expert: 'Expertise in the two-wheeler sector', recom: 'Recommended to us', rep: 'Reputation', other: 'Other reason' };
var SURVEY_Q = 8;
var SURVEY_COL = 36;   // Responses columns A..AJ
var SURVEY_PER_MINUTE = 40;
// Earlier years from the monitoring sheet (TVS/QMS/CS/02) - shown on the results page for comparison.
var SURVEY_BASELINE = {
  2024: { dealers: 41, overall: 85.4, q: [80.24, 86.1, 89.76, 85.75, 85.75, 86.1, 83.9, 85.5], note: 'Paper survey 15-May-2024' },
  2025: { dealers: 205, overall: 88.48, q: [85.07, 90.75, 91.22, 90.05, 89.56, 88.44, 85.22, 87.95], note: 'Oct-2025 survey, sheet updated 27-Oct-2025' }
};

/** Called from doPost before the login check. Returns null when the action is not a survey action. */
function surveyRoute_(body) {
  if (body.action === 'surveyInfo') return surveyInfo_();
  if (body.action === 'surveySubmit') return surveySubmit_(body);
  if (body.action === 'surveyResults' || body.action === 'surveyMark') {
    var who = session_(body.token);
    if (!who) return { ok: false, auth: false, error: 'Please log in again.' };
    if (body.action === 'surveyResults') { log_(who, 'View', 'Dealer survey results', ''); return surveyResults_(who, body); }
    return surveyMark_(who, body);
  }
  return null;
}

function sv_(name) { return SpreadsheetApp.openById(SURVEY_SHEET_ID).getSheetByName(name); }

function svSettings_() {
  var rows = sv_('Settings').getDataRange().getDisplayValues().slice(1), s = {};
  rows.forEach(function (r) { if (r[0]) s[String(r[0]).trim()] = String(r[1]).trim(); });
  var today = Utilities.formatDate(new Date(), 'Asia/Colombo', 'yyyy-MM-dd');
  var from = parseDate_(s['Open from'] || ''), until = parseDate_(s['Open until'] || '');
  var state = 'open';
  if (!/^y/i.test(s['Accepting responses'] || 'Yes')) state = 'closed';
  else if (from && today < from) state = 'notyet';
  else if (until && today > until) state = 'closed';
  return { year: Number(s['Survey year']) || Number(today.slice(0, 4)), from: from, until: until, state: state, today: today,
    target: Number(s['Target overall %']) || 90, minQ: Number(s['Minimum per question %']) || 85, phone: s['Contact phone shown to dealers'] || '' };
}

function svDealers_(all) {
  var rows = sv_('Dealers').getDataRange().getDisplayValues().slice(1), out = [];
  rows.forEach(function (r) {
    if (!r[0] || !r[1]) return;
    var active = !/^n/i.test(String(r[3] || 'Yes').trim());
    if (all || active) out.push({ no: String(r[0]).trim(), name: String(r[1]).trim(), district: String(r[2]).trim(), active: active, note: String(r[5] || '') });
  });
  return out;
}

function surveyInfo_() {
  var s = svSettings_();
  var dealers = svDealers_(false).map(function (d) { return { no: d.no, name: d.name, district: d.district }; });
  return { ok: true, year: s.year, state: s.state, from: s.from, until: s.until, phone: s.phone, dealers: dealers };
}

function svClean_(v, n) { return String(v === undefined || v === null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n || 200); }
function svCell_(v) { v = String(v); return /^[=+\-@]/.test(v) ? "'" + v : v; }   // never let a dealer type a formula into the sheet

function surveySubmit_(b) {
  if (b.website) return { ok: true, ref: 'CS-0' };   // honeypot field filled = bot
  var s = svSettings_();
  if (s.state !== 'open') return { ok: false, error: s.state === 'notyet' ? 'notyet' : 'closed' };
  // shared per-minute limit
  var cache = CacheService.getScriptCache(), mk = 'svmin_' + Math.floor(Date.now() / 60000);
  var perMin = Number(cache.get(mk) || 0);
  if (perMin >= SURVEY_PER_MINUTE) return { ok: false, error: 'busy' };
  cache.put(mk, String(perMin + 1), 120);

  var lang = ['en', 'si', 'ta'].indexOf(b.lang) >= 0 ? b.lang : 'en';
  var district = svClean_(b.district, 60), dealerNo = svClean_(b.dealerNo, 10), typed = svClean_(b.dealerTyped, 150);
  var rep = svClean_(b.rep, 100), desig = svClean_(b.designation, 60), mobile = svClean_(b.mobile, 20).replace(/[^\d+]/g, ''), email = svClean_(b.email, 120);
  var dealer = null;
  if (dealerNo) svDealers_(false).forEach(function (d) { if (d.no === dealerNo) dealer = d; });
  var errs = [];
  if (!district) errs.push('district');
  if (!dealer && typed.length < 3) errs.push('dealer');
  if (rep.length < 2) errs.push('rep');
  if (!desig) errs.push('designation');
  if (!/^(\+?94|0)?7\d{8}$/.test(mobile)) errs.push('mobile');
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errs.push('email');
  var reasons = (Array.isArray(b.reasons) ? b.reasons : []).filter(function (k) { return SURVEY_REASONS[k]; });
  if (!reasons.length) errs.push('reasons');
  var other = svClean_(b.otherReason, 300);
  if (reasons.indexOf('other') >= 0 && other.length < 2) errs.push('otherReason');
  var ans = Array.isArray(b.answers) ? b.answers.slice(0, SURVEY_Q) : [];
  for (var i = 0; i < SURVEY_Q; i++) if (!SURVEY_LABELS[ans[i]]) errs.push('q' + (i + 1));
  if (b.confirm !== true) errs.push('confirm');
  if (errs.length) return { ok: false, error: 'invalid', fields: errs };

  var got = 0, max = 0;
  ans.forEach(function (a) { if (a !== 'NA') { got += SURVEY_POINTS[a]; max += 10; } });
  var score = max ? Math.round(got / max * 1000) / 10 : '';

  var lat = Number(b.lat), lng = Number(b.lng), acc = Number(b.acc);
  var hasLoc = isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && (lat !== 0 || lng !== 0);
  var locState = hasLoc ? 'GPS' : ({ denied: 'No location - refused', unavailable: 'No location - unavailable', timeout: 'No location - timed out',
    unsupported: 'No location - not supported' }[b.locState] || 'No location');

  var now = new Date(), started = Number(b.started) || 0;
  var secs = started && started < now.getTime() ? Math.round((now.getTime() - started) / 1000) : '';
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    var sh = sv_('Responses'), n = sh.getLastRow(), replaces = '';
    var key = dealer ? dealer.no : 'T:' + typed.toLowerCase().replace(/\s+/g, ' ');
    if (n >= 2) {
      var rows = sh.getRange(2, 1, n - 1, 9).getDisplayValues();
      rows.forEach(function (r, k) {
        var rkey = r[6] ? r[6] : 'T:' + String(r[8]).toLowerCase().replace(/\s+/g, ' ');
        if (String(r[2]) === String(s.year) && r[3] === 'Valid' && rkey === key) {
          sh.getRange(k + 2, 4).setValue('Superseded');
          replaces = r[0];
        }
      });
    }
    var seq = Math.max(n, 1);   // header is row 1, so the first response is 0001
    var ref = 'CS' + String(s.year).slice(-2) + '-' + ('000' + seq).slice(-4);
    var row = [ref, Utilities.formatDate(now, 'Asia/Colombo', 'yyyy-MM-dd HH:mm:ss'), s.year, 'Valid', lang, district,
      dealer ? dealer.no : '', dealer ? dealer.name : '', dealer ? '' : typed, rep, desig, mobile, email,
      reasons.map(function (k) { return SURVEY_REASONS[k]; }).join('; '), other]
      .concat(ans.map(function (a) { return SURVEY_LABELS[a]; }))
      .concat([score, svClean_(b.suggestion, 1500), hasLoc ? lat : '', hasLoc ? lng : '', hasLoc && isFinite(acc) ? Math.round(acc) : '', locState,
        hasLoc ? 'https://www.google.com/maps?q=' + lat + ',' + lng : '',
        started ? Utilities.formatDate(new Date(started), 'Asia/Colombo', 'yyyy-MM-dd HH:mm:ss') : '', secs, svClean_(b.device, 200), 'Yes', replaces, '']);
    sh.getRange(n + 1, 1, 1, SURVEY_COL).setValues([row.map(svCell_)]);
    sh.getRange(n + 1, 12).setNumberFormat('@').setValue(mobile);
  } finally { lock.releaseLock(); }
  return { ok: true, ref: ref, replaced: !!replaces };
}

function surveyResults_(who, b) {
  var s = svSettings_();
  var sh = sv_('Responses'), n = sh.getLastRow(), list = [];
  if (n >= 2) {
    sh.getRange(2, 1, n - 1, SURVEY_COL).getDisplayValues().forEach(function (r) {
      if (!r[0]) return;
      list.push({ ref: r[0], time: r[1], year: Number(r[2]), status: r[3], lang: r[4], district: r[5], dealerNo: r[6], dealer: r[7], typed: r[8],
        rep: r[9], designation: r[10], mobile: r[11], email: r[12], reasons: r[13], other: r[14], answers: r.slice(15, 23), score: r[23] === '' ? null : Number(r[23]),
        suggestion: r[24], lat: r[25] === '' ? null : Number(r[25]), lng: r[26] === '' ? null : Number(r[26]), acc: r[27] === '' ? null : Number(r[27]),
        loc: r[28], started: r[30], secs: r[31] === '' ? null : Number(r[31]), device: r[32], replaces: r[34], note: r[35] });
    });
  }
  return { ok: true, settings: s, dealers: svDealers_(true), responses: list, baseline: SURVEY_BASELINE, view: !!who.view, name: who.name,
    sheetUrl: 'https://docs.google.com/spreadsheets/d/' + SURVEY_SHEET_ID + '/edit' };
}

/** Results page: mark a response Valid / Test / Excluded with a note (edit logins only). */
function surveyMark_(who, b) {
  if (who.view) return { ok: false, error: 'This login is view-only.' };
  var ref = svClean_(b.ref, 20), status = ['Valid', 'Test', 'Excluded'].indexOf(b.status) >= 0 ? b.status : '';
  if (!ref || !status) return { ok: false, error: 'Missing item.' };
  var note = svClean_(b.note, 300);
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sv_('Responses'), n = sh.getLastRow();
    if (n < 2) return { ok: false, error: 'Not found.' };
    var refs = sh.getRange(2, 1, n - 1, 1).getDisplayValues();
    for (var i = 0; i < refs.length; i++) if (refs[i][0] === ref) {
      sh.getRange(i + 2, 4).setValue(status);
      sh.getRange(i + 2, 36).setValue(svCell_((note ? note + ' — ' : '') + who.name + ', ' + Utilities.formatDate(new Date(), 'Asia/Colombo', 'yyyy-MM-dd HH:mm')));
      log_(who, 'Survey mark', ref, status + (note ? ' — ' + note : ''));
      return { ok: true };
    }
  } finally { lock.releaseLock(); }
  return { ok: false, error: 'Not found.' };
}

/** Editor helper: checks the survey sheet can be read. */
function testSurvey() {
  console.log(JSON.stringify(svSettings_()));
  console.log('Active dealers: ' + svDealers_(false).length);
}
