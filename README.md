# TÜ Mängujamm Veebileht

Tartu Ülikooli Mängujämmi veebileht, mis on loodud React, Vite ja Chakra UI abil.

## October 2026 update

- Event: **9–11 October 2026**, Delta Centre in Tartu and online.
- The page supports Estonian and English; `?lang=et` / `?lang=en` overrides the saved language preference.
- Registration is **closed**. All three registration controls show the closed status in Estonian and English; the form link stays disabled at all dates through `REGISTRATION_CLOSED` in `src/event.ts`.
- The organiser row includes the official i-Game logo from its [press kit](https://igameproject.eu/useful-material/press-kit/) and the bilingual Estonian National Museum logo from its [media kit](https://www.erm.ee/tutvu-meiega/meediakomplekt/sumboolika/).
- The countdown targets the start of 9 October in Estonia, not an unconfirmed opening ceremony time. October session times are marked as forthcoming.
- The archive now includes [TÜ Mängujämm 2026](https://cgvr.cs.ut.ee/tartu-ulikooli-mangujamm-2026/) (17–19 April, 74 participants, 15 teams, theme: Signal). Earlier archive entries are retained.
- Motion: the original scrolling photo wall is restored. The supplied official logo floats, tilts with the pointer and springs with confetti on click/tap. Sections reveal on scroll, countdown digits flip, and interactive cards respond with spring-like easing. Motion can be paused; the OS reduced motion preference is the default, with an explicit enable override.
- Run `npm run build` for the production build and `node scripts/check-site.mjs` for the language, asset, event-state and closed-registration checks.

## Omadused

- 🎨 Must taust, plakati sinised raamid ja oranžid aktsendid (stiil põhineb ametlikul plakatil)
- 📱 Täielikult kohanduv disain
- ✨ Mängulised CSS-animatsioonid koos liikumise peatamise võimalusega
- 🔤 Fredoka One font pealkirjadele

## Getting Started

### Prerequisites

- Node.js 18+ installed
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

The registration form can send data directly to a Google Sheet. Here's how to set it up:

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

### Changing Colors

The color palette is defined in `src/theme.ts`. The main colors are:

```typescript
jam: {
  cyan: '#5CE1E6',      // Primary accent color
  cyanLight: '#7EEEF2', // Lighter variant
  cyanDark: '#3ABCC0',  // Darker variant
  dark: '#0A0A0A',      // Background
  panel: '#1A1A2E',     // Card/panel background
  panelLight: '#252545', // Lighter panel
  white: '#FFFFFF',
  gray: '#8B8B8B',
}
```

### Changing Fonts

The website uses Google Fonts:
- **Headings**: Fredoka One (bold, playful)
- **Body**: Inter (clean, readable)

You can change these in `index.html` and `src/theme.ts`.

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
