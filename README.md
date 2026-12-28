# Address Rakshak 🛡️

**Address Rakshak** is my first Chrome extension—built to help users quickly check and verify addresses directly from the browser toolbar.

> ⚠️ **Note:** This is currently an early prototype/demo version. The **Jaanch Karo** button returns a simulated (mock) verification response for testing purposes.

---

## ✨ Features

- **Simple Popup Interface:** Click the orange **R** icon in your Chrome toolbar to open the checker.
- **Quick Testing:** Type any text into the input field and click **Jaanch Karo** to see the instant response flow.
- **Lightweight:** Pure HTML, CSS, and JavaScript (Manifest V3).

---

## What It Checks
- 95 characters, starts with `4` = Standard address
- 95 characters, starts with `8` = Subaddress
- 106 characters = Integrated address
- Starts with `0x` = Ethereum address, not Monero
- Invalid characters or wrong length = Fake / Invalid

This check only verifies the **format**. No one can tell who owns an address.

**GhostSwap** = Swap coins without an account—coins go straight to your wallet.


## 🚀 How to Install (Chrome)

Since this extension is not yet published on the Chrome Web Store, you can load it manually in Developer Mode:

1. **Download the code:**
   - Click the **Code** button at the top of this page and select **Download ZIP**.
   - Extract the downloaded ZIP file to a folder on your computer.
2. **Open Chrome Extensions:**
   - Open Google Chrome and go to `chrome://extensions`.
3. **Enable Developer Mode:**
   - Toggle the **Developer mode** switch ON in the top-right corner.
4. **Load the extension:**
   - Click **Load unpacked** in the top-left corner.
   - Select the extracted `address-rakshak` folder (the one containing `manifest.json`).
5. **Pin it (Optional):**
   - Click the puzzle piece icon in your Chrome toolbar and pin **Address Rakshak** so the orange **R** icon stays visible.

---

## 🧪 How to Use

1. Click the orange **R** icon in your Chrome toolbar.
2. Enter any text or sample address in the input box.
3. Click **Jaanch Karo** to view the test result.

---

## 📁 Project Structure

```text
address-rakshak/
├── manifest.json    # Chrome extension configuration
├── popup.html       # Popup UI layout
├── popup.js         # Button click & mock response logic
├── icon16.png       # Extension icons (3 sizes)
├── icon48.png
├── icon128.png
└── README.md        # Project documentation
