// DriveON Pro — Apps Script backend
const SHEET_NAME = 'Sheet1';
const TOKEN = 'Flaviowrotethis22';
const DEST_EMAIL = 'hello@driveonpro.com';

function doPost(e) {
  try {
    var mode = (e.parameter.mode || '').trim();
    var token = (e.parameter.token || '').trim();
    if (token !== TOKEN) return json({ok:false, error:'unauthorized'});

    if (mode === 'quote') {
      var name = e.parameter.name || '';
      var phone = e.parameter.phone || '';
      var email = e.parameter.email || '';
      var location = e.parameter.location || '';
      var year = e.parameter.year || '';
      var make = e.parameter.make || '';
      var model = e.parameter.model || '';
      var vin = e.parameter.vin || '';
      var issue = e.parameter.issue || '';
      var date = e.parameter.date || '';
      var contact = e.parameter.contact || '';

      var subject = 'New Quote Request — DriveON Pro';
      var body = [
        'A new quote request was submitted:\n',
        'Name: ' + name,
        'Phone: ' + phone,
        'Email: ' + email,
        'City/ZIP: ' + location,
        'Vehicle: ' + year + ' ' + make + ' ' + model,
        'VIN: ' + vin,
        '',
        'Issue: ' + issue,
        '',
        'Preferred Date: ' + date,
        'Preferred Contact: ' + contact,
        '',
        '— Sent from driveonpro.com'
      ].join('\n');

      MailApp.sendEmail({
        to: DEST_EMAIL,
        subject: subject,
        body: body,
        replyTo: email || undefined,
        name: 'DriveON Pro Website'
      });

      return json({ok:true});
    }

    if (mode === 'csv') {
      var csvText = e.postData && e.postData.contents
        ? e.postData.contents
        : (e.parameter.csv || '');
      if (!csvText) return json({ok:false, error:'missing_csv'});

      var rows = Utilities.parseCsv(csvText);
      if (!rows.length) return json({ok:false, error:'empty_csv'});

      var ss = SpreadsheetApp.getActive();
      var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
      sh.clearContents();
      sh.getRange(1,1,rows.length, rows[0].length).setValues(rows);

      return json({ok:true, rows: rows.length});
    }

    return json({ok:false, error:'unknown_mode'});

  } catch (err) {
    return json({ok:false, error:String(err)});
  }
}
function json(obj){ return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
