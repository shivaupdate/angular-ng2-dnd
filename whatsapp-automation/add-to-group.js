import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const CONFIG = {
  delayBetweenNumbers: 3000, // 3 seconds between each number
  waitForWhatsAppLoad: 10000, // 10 seconds to load WhatsApp
  waitForGroupInfo: 2000, // 2 seconds to load group info
  headless: false, // Set to true to run without browser UI
};

async function addNumbersToWhatsAppGroup() {
  console.log('🚀 Starting WhatsApp Group Automation...\n');

  // Load phone numbers
  const phoneNumbersPath = path.join(__dirname, '..', 'phone-numbers.json');
  let phoneNumbers;
  
  try {
    const data = fs.readFileSync(phoneNumbersPath, 'utf8');
    phoneNumbers = JSON.parse(data);
    console.log(`📱 Loaded ${phoneNumbers.length} phone numbers\n`);
  } catch (error) {
    console.error('❌ Error reading phone numbers file:', error.message);
    process.exit(1);
  }

  // Remove duplicates
  const uniqueNumbers = [...new Set(phoneNumbers)];
  if (uniqueNumbers.length < phoneNumbers.length) {
    console.log(`⚠️  Found ${phoneNumbers.length - uniqueNumbers.length} duplicate(s), using ${uniqueNumbers.length} unique numbers\n`);
  }

  // Launch browser
  console.log('🌐 Launching browser...');
  const browser = await puppeteer.launch({
    headless: CONFIG.headless,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--disable-gpu'
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  try {
    // Navigate to WhatsApp Web
    console.log('📲 Opening WhatsApp Web...');
    await page.goto('https://web.whatsapp.com', { waitUntil: 'networkidle2' });

    console.log('\n⏳ Please scan the QR code with your phone...');
    console.log('   Waiting for WhatsApp to load...\n');

    // Wait for WhatsApp to load (user needs to scan QR code)
    await page.waitForSelector('[data-testid="chat-list"]', { timeout: 120000 });
    console.log('✅ WhatsApp loaded successfully!\n');

    // Wait a bit more to ensure everything is loaded
    await new Promise(resolve => setTimeout(resolve, CONFIG.waitForWhatsAppLoad));

    console.log('📋 INSTRUCTIONS:');
    console.log('   1. Open the WhatsApp group where you want to add members');
    console.log('   2. Click on the group name at the top to open group info');
    console.log('   3. Click on "Add participants" button');
    console.log('   4. The script will now start adding numbers automatically\n');
    console.log('⏸️  Press Enter when you are ready to start adding numbers...');

    // Wait for user to press Enter
    await new Promise(resolve => {
      process.stdin.once('data', () => resolve());
    });

    console.log('\n🔄 Starting to add phone numbers...\n');

    let successCount = 0;
    let failCount = 0;
    const failedNumbers = [];

    for (let i = 0; i < uniqueNumbers.length; i++) {
      const phoneNumber = uniqueNumbers[i];
      const progress = `[${i + 1}/${uniqueNumbers.length}]`;

      try {
        console.log(`${progress} Adding ${phoneNumber}...`);

        // Find the search input field
        const searchSelector = '[data-testid="contact-search-input"]';
        await page.waitForSelector(searchSelector, { timeout: 5000 });

        // Clear the input field
        await page.click(searchSelector, { clickCount: 3 });
        await page.keyboard.press('Backspace');

        // Type the phone number
        await page.type(searchSelector, phoneNumber, { delay: 100 });

        // Wait for search results
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Try to find and click the contact
        const contactSelector = '[data-testid="contact-search-result"]';
        try {
          await page.waitForSelector(contactSelector, { timeout: 3000 });
          await page.click(contactSelector);
          console.log(`   ✅ Successfully added ${phoneNumber}`);
          successCount++;
        } catch (error) {
          console.log(`   ⚠️  Contact not found or already in group: ${phoneNumber}`);
          failCount++;
          failedNumbers.push(phoneNumber);
        }

        // Wait before processing next number
        await new Promise(resolve => setTimeout(resolve, CONFIG.delayBetweenNumbers));

      } catch (error) {
        console.log(`   ❌ Error adding ${phoneNumber}: ${error.message}`);
        failCount++;
        failedNumbers.push(phoneNumber);
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log('📊 SUMMARY');
    console.log('='.repeat(60));
    console.log(`✅ Successfully added: ${successCount}`);
    console.log(`❌ Failed/Skipped: ${failCount}`);
    console.log(`📱 Total processed: ${uniqueNumbers.length}`);

    if (failedNumbers.length > 0) {
      console.log('\n⚠️  Failed numbers:');
      failedNumbers.forEach(num => console.log(`   - ${num}`));
      
      // Save failed numbers to file
      const failedPath = path.join(__dirname, 'failed-numbers.json');
      fs.writeFileSync(failedPath, JSON.stringify(failedNumbers, null, 2));
      console.log(`\n💾 Failed numbers saved to: ${failedPath}`);
    }

    console.log('\n✨ Process completed! You can now click "Add" button to confirm.\n');
    console.log('⏸️  Press Enter to close the browser...');

    // Wait for user to press Enter before closing
    await new Promise(resolve => {
      process.stdin.once('data', () => resolve());
    });

  } catch (error) {
    console.error('\n❌ An error occurred:', error.message);
  } finally {
    await browser.close();
    console.log('\n👋 Browser closed. Goodbye!');
  }
}

// Run the automation
addNumbersToWhatsAppGroup().catch(console.error);
