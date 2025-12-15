# R7 Card Augment SOW Generator

A web-based tool for generating Statements of Work (SOW) and Bills of Materials (BOM) for ADVA FSP 3000R7 card augmentations.

## Features
- **Location & Shelf Configuration**: Configure multiple locations with 1HU, 3HU, 7HU, and 9HU shelves.
- **Card Logic**: Supports Standard, GIGE, 10TCE, and MA-B5LT (High Density) cards with specific rule validation.
- **Visual Diagram**: Interactive visualization of shelves and slots.
- **SOW Generation**: Automatically generates detailed SOW text for installations.
- **BOM Export**: Exports a consolidated Bill of Materials to Excel (.xlsx).
- **Portable Deployment**: Builds into a single HTML file for easy sharing and intranet hosting.

## Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Locally**
   ```bash
   npm run dev
   ```

## Deployment / Intranet Hosting

This application is configured to build into a **single portable HTML file**. This makes it extremely easy to host on corporate intranets, SharePoint, or even share via email.

### How to Build
1. Run the build command:
   ```bash
   npm run build
   ```
2. The output file will be located at:
   ```
   dist/index.html
   ```

### How to Host
- **Intranet / Web Server**: Simply upload `dist/index.html` to any folder on your web server. No special configuration is needed.
- **SharePoint**: Upload `index.html` to a Document Library. (Note: Some SharePoint configurations may download HTML instead of rendering it; enable "Open in Browser" if needed).
- **Local Use**: You can email `index.html` to colleagues, and they can open it directly in their browser.

## Configuration Data
Static data handles card types, optics, and rules.
- Location: `src/data/r7Data.js`
- To update part numbers or add new cards, edit this file and rebuild.

## Legacy Code
The original Vanilla JS application is preserved in the `legacy/` directory for reference.
