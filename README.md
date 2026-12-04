# UT Pro Game Jam website

The English-language event site is built with React and Vite. UT Pro Game Jam 2027 takes place on **22–24 January 2027** at the Delta Centre in Tartu and online.

## Registration

Registration opens on **21 December 2026**. Set `VITE_REGISTRATION_URL` to the 2027 form URL in the build environment or in `.env.local`. Once the date arrives, the site displays the registration link if configured. The site uses the start of the announced date in Tallinn for registration and for the event countdown. Update the times in `src/event.ts` when the organisers announce exact times.

## Archive

Archive entries live in `src/data/pastJams.ts`, newest first. The three most recent entries appear by default and the full list can be expanded. Entries link directly to the [CGVR Lab game jam reports](https://cgvr.cs.ut.ee/category/event/game-jams/).
## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Google Sheets Integration

The optional standalone registration form component can send data directly to a Google Sheet. Here's how to set it up:

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Add the following headers in Row 1:
   - A1: `Timestamp`
   - B1: `Name`
   - C1: `Email`
   - D1: `University`
   - E1: `Study Field`
   - F1: `Experience`
   - G1: `Role`
   - H1: `Team Status`
   - I1: `Dietary Restrictions`
   - J1: `T-Shirt Size`
   - K1: `Additional Info`

### Step 2: Create a Google Apps Script

1. In your Google Sheet, go to **Extensions → Apps Script**
2. Delete any existing code and paste the following:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name,
      data.email,
      data.university,
      data.studyField,
      data.experience,
      data.role,
      data.teamStatus,
      data.dietaryRestrictions,
      data.tshirtSize,
      data.additionalInfo
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'Service is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Save the script (Ctrl+S or Cmd+S)

### Step 3: Deploy the Script

1. Click **Deploy → New deployment**
2. Click the gear icon next to "Select type" and choose **Web app**
3. Configure:
   - **Description**: Game Jam Registration
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
4. Click **Deploy**
5. Authorize the script when prompted
6. Copy the **Web app URL** (it looks like `https://script.google.com/macros/s/XXX.../exec`)

### Step 4: Configure the Website

1. Create a `.env` file in the project root:

```env
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

2. Restart your development server

That's it! The form will now send registrations directly to your Google Sheet.

## Alternative: Embed Google Form

If you prefer to use an existing Google Form, you can also embed it directly:

1. Open your Google Form
2. Click the **Send** button
3. Click the `< >` (Embed HTML) icon
4. Copy the iframe code
5. Replace the `RegistrationForm` component with an embedded form

## Customization

The main site palette and typography are in `src/styles.css`. The hero uses the supplied 2027 poster at `public/img/pro-game-jam-2027.png`.

Run `node scripts/check-site.mjs` to verify the event states, archive and local assets.
## Project Structure

```
game-jam-website/
├── public/
│   └── gamepad.svg          # Favicon
├── src/
│   ├── components/
│   │   ├── About.tsx        # About section
│   │   ├── FloatingShapes.tsx # Animated background
│   │   ├── Footer.tsx       # Footer with socials
│   │   ├── Hero.tsx         # Hero banner
│   │   ├── Prizes.tsx       # Prize information
│   │   ├── RegistrationForm.tsx # Registration form
│   │   └── Schedule.tsx     # Event schedule
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   ├── theme.ts             # Chakra UI theme
│   └── vite-env.d.ts        # TypeScript env types
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## License

MIT
