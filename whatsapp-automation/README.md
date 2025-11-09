# WhatsApp Group Automation Tool

Automatically add 179 phone numbers to a WhatsApp group using browser automation.

## 📋 Prerequisites

- Node.js (v14 or higher)
- A WhatsApp account
- Access to WhatsApp Web
- The WhatsApp group where you want to add members (you must be an admin)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd whatsapp-automation
npm install
```

### 2. Run the Script

```bash
npm start
```

## 📖 How to Use

### Step-by-Step Instructions:

1. **Start the script**: Run `npm start` in the terminal

2. **Scan QR Code**: 
   - A browser window will open with WhatsApp Web
   - Scan the QR code with your phone (WhatsApp > Settings > Linked Devices > Link a Device)
   - Wait for WhatsApp to load completely

3. **Prepare the Group**:
   - Open the WhatsApp group where you want to add members
   - Click on the group name at the top to open group info
   - Click on "Add participants" button
   - The search field should now be visible

4. **Start Adding**:
   - Go back to the terminal
   - Press Enter when prompted
   - The script will automatically start adding phone numbers one by one

5. **Monitor Progress**:
   - Watch the terminal for real-time progress
   - The script will show which numbers were added successfully
   - Failed numbers will be logged

6. **Complete the Process**:
   - After all numbers are processed, click the "Add" button in WhatsApp to confirm
   - Press Enter in the terminal to close the browser

## 📊 Features

- ✅ Automatically adds 179 phone numbers
- ✅ Removes duplicate numbers
- ✅ Shows real-time progress
- ✅ Handles errors gracefully
- ✅ Saves failed numbers to a file
- ✅ Configurable delays between additions
- ✅ Summary report at the end

## ⚙️ Configuration

You can modify the settings in `add-to-group.js`:

```javascript
const CONFIG = {
  delayBetweenNumbers: 3000,    // Delay between each number (ms)
  waitForWhatsAppLoad: 10000,   // Wait time for WhatsApp to load (ms)
  waitForGroupInfo: 2000,       // Wait time for group info (ms)
  headless: false,              // Set to true to run without browser UI
};
```

## 📱 Phone Numbers

The phone numbers are stored in `../phone-numbers.json` (179 numbers total):
- UK numbers: +44...
- India numbers: +91...
- Ireland numbers: +353...

## ⚠️ Important Notes

1. **Rate Limiting**: WhatsApp may temporarily block you if you add too many numbers too quickly. The script includes delays to minimize this risk.

2. **Admin Rights**: You must be an admin of the group to add members.

3. **Privacy**: Some numbers may not be found if:
   - They don't have WhatsApp
   - They have privacy settings that prevent being added to groups
   - They are already in the group

4. **Failed Numbers**: Any numbers that couldn't be added will be saved to `failed-numbers.json` for your reference.

5. **Manual Confirmation**: After the script finishes, you still need to click the "Add" button in WhatsApp to confirm adding all the selected contacts.

## 🐛 Troubleshooting

### Browser doesn't open
- Make sure you have Chrome/Chromium installed
- Try running with `headless: false` in the config

### QR code doesn't appear
- Wait a few more seconds
- Refresh the page manually
- Check your internet connection

### Numbers not being added
- Make sure you're on the "Add participants" screen
- Check that the search input field is visible
- Verify you have admin rights in the group

### Script hangs
- Press Ctrl+C to stop the script
- Check the terminal for error messages
- Try running again with fewer numbers first (edit phone-numbers.json)

## 📝 Output Files

- `failed-numbers.json` - List of numbers that couldn't be added (created only if there are failures)

## 🔒 Privacy & Security

- This script runs locally on your machine
- No data is sent to external servers
- Your WhatsApp session remains secure
- The script only automates what you could do manually

## 📄 License

MIT License - Feel free to use and modify as needed.

## 🤝 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review the terminal output for error messages
3. Make sure all prerequisites are met
4. Try with a smaller batch of numbers first

---

**Note**: This tool is for legitimate use only. Make sure you have permission to add these contacts to your group and comply with WhatsApp's Terms of Service.
