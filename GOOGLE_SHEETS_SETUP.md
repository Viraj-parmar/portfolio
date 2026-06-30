# Google Sheets Contact Form Setup Guide

## Step 1: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new sheet and name it "Portfolio Contacts" (or any name you prefer)
3. Add column headers in the first row:
   - **A1**: Timestamp
   - **B1**: Name
   - **C1**: Email
   - **D1**: Message

## Step 2: Create Google Apps Script
1. In your Google Sheet, go to **Extensions → Apps Script**
2. Delete the default code and paste this code:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  
  const name = e.parameter.name;
  const email = e.parameter.email;
  const message = e.parameter.message;
  const timestamp = new Date();
  
  sheet.appendRow([timestamp, name, email, message]);
  
  return ContentService.createTextOutput(JSON.stringify({
    result: "success"
  })).setMimeType(ContentService.MimeType.JSON);
}
```

3. Save the script (Ctrl+S or Cmd+S)
4. Click **Deploy → New Deployment**
5. Select **Type: Web app**
6. Set **Execute as**: Your Google Account
7. Set **Who has access**: Anyone
8. Click **Deploy**

## Step 3: Get Your Script ID
1. After deployment, you'll see a window with your deployment details
2. Copy the **Deployment ID** (this is your Script ID)

## Step 4: Update Your Portfolio
1. Open `asset/js/script.js` in your portfolio
2. Find this line:
   ```javascript
   const scriptURL = 'https://script.google.com/macros/d/YOUR_SCRIPT_ID/usercopy';
   ```
3. Replace `YOUR_SCRIPT_ID` with the Deployment ID you copied

Example:
```javascript
const scriptURL = 'https://script.google.com/macros/d/AKfycbyXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXx/usercopy';
```

## Step 5: Test It
1. Open your portfolio website
2. Scroll to the Contact section
3. Fill in the form and click "Send Message"
4. You should see a success message
5. Check your Google Sheet - the data should appear!

## Important Notes
- The form will work across different domains (CORS enabled)
- Each submission automatically adds a timestamp
- Your Google Sheet is only accessible to you
- Anyone can submit the form, but only you can see the sheet
- To stop receiving submissions, just delete the deployment

## Troubleshooting
- **Form not submitting?** Check that you replaced `YOUR_SCRIPT_ID` correctly
- **Data not appearing?** Make sure you deployed as "Anyone" with access
- **Error in console?** Check the script ID - it's case-sensitive
- **Need to update script?** Edit the Apps Script code and redeploy (create new deployment)
