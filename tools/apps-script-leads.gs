/**
 * BoatLab — приём заявок с сайта boatlabservice.nl
 * Каждая заявка: новая строка в листе «Заявки» + письмо на EMAIL.
 * Фото сохраняются в папку Google Drive «BoatLab — фото заявок».
 */
const EMAIL = 'info@boatlabservice.nl';
const SHEET_NAME = 'Заявки';
const PHOTO_FOLDER = 'BoatLab — фото заявок';
const HEADERS = ['Дата', 'Тип', 'Имя', 'Телефон', 'Email', 'Язык', 'Лодка', 'Длина, м', 'Место', 'Услуги',
  'Желаемая дата', 'Сообщение', 'Фото', 'Страница', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'Статус'];

/** Запустить один раз вручную: оформляет таблицу и запрашивает доступы. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.rename('BoatLab — заявки с сайта');
  const sh = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  sh.setName(SHEET_NAME);
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#e8eef7');
  sh.setFrozenRows(1);
  getFolder_();
  MailApp.getRemainingDailyQuota();
}

function doPost(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad request' });
  }
  if (!d || !String(d.name || '').trim() || !String(d.email || '').trim()) return json_({ ok: false, error: 'missing fields' });

  const now = new Date();
  const stamp = Utilities.formatDate(now, 'Europe/Amsterdam', 'yyyy-MM-dd HH:mm');
  const visit = d.type === 'visit';

  // Фото -> Google Drive
  const blobs = [];
  let photoCell = '';
  let photoBytes = 0;
  const photos = Array.isArray(d.photos) ? d.photos.slice(0, 5) : [];
  if (photos.length) {
    const sub = getFolder_().createFolder(stamp + ' — ' + clean_(d.name).slice(0, 60));
    photos.forEach((p, i) => {
      const bytes = Utilities.base64Decode(p.data);
      const blob = Utilities.newBlob(bytes, p.type || 'image/jpeg', p.name || ('photo' + (i + 1) + '.jpg'));
      sub.createFile(blob);
      blobs.push(blob);
      photoBytes += bytes.length;
    });
    photoCell = sub.getUrl();
  }

  const row = [stamp, visit ? 'Визит на верфь' : 'Запрос предложения', d.name, d.phone, d.email, d.language, d.boat,
    d.length_m, d.location, d.services, d.date, d.message, photoCell, d.page_url,
    d.utm_source, d.utm_medium, d.utm_campaign, d.utm_term, 'Новая'].map(safe_);

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActive();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    sh.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  const subject = (visit ? 'BoatLab: визит на верфь — ' : 'BoatLab: новая заявка — ') + clean_(d.name) +
    (d.boat ? ' (' + clean_(d.boat) + ')' : '');
  const body = [
    String(d.summary || '').trim(),
    photoCell ? '\nФото: ' + photoCell : '',
    d.page_url ? 'Страница: ' + d.page_url : '',
    d.utm_source ? 'Источник: ' + [d.utm_source, d.utm_medium, d.utm_campaign].filter(String).join(' / ') : '',
    '\nВсе заявки: ' + SpreadsheetApp.getActive().getUrl()
  ].filter(String).join('\n');
  try {
    MailApp.sendEmail({
      to: EMAIL,
      replyTo: String(d.email || ''),
      subject: subject,
      body: body,
      name: 'BoatLab website',
      attachments: photoBytes < 20 * 1024 * 1024 ? blobs : []
    });
  } catch (err) {
    console.error('Mail failed: ' + err);
  }
  return json_({ ok: true });
}

function doGet() {
  return json_({ ok: true, service: 'BoatLab leads' });
}

function getFolder_() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}

function clean_(v) {
  return String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').trim();
}

/** Защита от формул в ячейках (=, +, -, @). */
function safe_(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
