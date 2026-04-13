# 📚 Paper Fetcher CLI

A powerful, command-line Node.js application that automatically fetches and downloads PDF papers based on a provided BibTeX file. 

## ✨ Features

- **DOI Resolution**: Automatically fetches Open Access PDFs using the [Unpaywall API](https://unpaywall.org/products/api) if a DOI is present in the BibTeX entry.
- **Smart Fallbacks**: If no DOI is found but a URL is provided, the tool checks if the URL points directly to a PDF.
- **Web Scraping Integration**: If the URL points to a webpage (like a publisher's site), the tool scrapes the page's metadata for a hidden DOI and attempts to resolve it.
- **Resilient Processing**: If a paper is behind a strict paywall or cannot be found, the tool gracefully skips it and continues processing the rest of your BibTeX file.
- **Cross-Platform Scripts**: Includes ready-to-use `.bat` (Windows) and `.sh` (macOS/Linux) scripts.
- **Clean CLI Interface**: Features beautiful terminal output with loading spinners and colored status messages using `ora` and `chalk`.

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v16.x or higher recommended)
- `npm` (comes installed with Node.js)

## 🚀 Installation

1. **Clone or create the project directory** containing the source code.
2. **Install dependencies**:
   Open your terminal in the project directory and run:
   
```bash
   npm install
   ```
3. **Configure Unpaywall Email (Optional but recommended)**:
   By default, the script uses a placeholder email. For heavy usage, edit `src/fetcher.js` and change `UNPAYWALL_EMAIL` to your actual email address as required by the Unpaywall API guidelines.

   ```javascript
   // src/fetcher.js
   const UNPAYWALL_EMAIL = "your.email@example.com"; 
   ```

## 💻 Usage

Place your `.bib` file (e.g., `references.bib`) in the project directory.

**On macOS / Linux:**
Make sure the bash script is executable, then run it:
```bash
chmod +x run.sh
./run.sh references.bib
```

**On Windows:**
Use the batch script:
```cmd
run.bat references.bib
```

**Using Node Directly:**
```bash
node src/index.js references.bib
```

### Output
Downloaded PDFs will be saved automatically in the `downloads/` directory. The filename will be generated based on the paper's title or citation key.

## 📂 Project Structure

```text
paper-fetcher/
├── downloads/           # Directory where fetched PDFs are saved
├── src/
│   ├── index.js         # CLI Entry point & interface
│   ├── parser.js        # BibTeX parsing logic
│   ├── fetcher.js       # Core routing logic (DOI vs URL)
│   ├── scraper.js       # Cheerio-based web scraper for hidden DOIs
│   └── downloader.js    # Stream-based file downloader
├── run.sh               # Execution script for Linux/Mac
├── run.bat              # Execution script for Windows
├── package.json         # Dependencies & project metadata
└── README.md            # Project documentation
```

## ⚠️ Limitations & Legal Note

This tool relies on the **Unpaywall API** to legally bypass paywalls by finding author-uploaded open-access versions of papers (Green OA, Gold OA, etc.). 
- It **does not** bypass publisher paywalls illegally (like Sci-Hub).
- If a paper has no open-access alternative and the direct URL is not a PDF, the download will fail and the script will proceed to the next item.
- Some publisher websites use aggressive anti-bot protections (like Cloudflare), which may block the web scraper from finding a DOI on a fallback URL.

## 📜 License
MIT License. Feel free to modify and distribute as needed.