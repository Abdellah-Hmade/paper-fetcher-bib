import axios from 'axios';
import { downloadPDF } from './downloader.js';
import { scrapeForDOI } from './scraper.js';

const UNPAYWALL_EMAIL = "bot@example.com"; // Replace with your email for Unpaywall

export async function getPdfByDoi(doi, filename) {
    try {
        const cleanDoi = doi.replace(/^(https?:\/\/)?(dx\.)?doi\.org\//i, '');
        const apiUrl = `https://api.unpaywall.org/v2/${cleanDoi}?email=${UNPAYWALL_EMAIL}`;
        
        const response = await axios.get(apiUrl);
        const bestOaLocation = response.data.best_oa_location;

        if (bestOaLocation?.url_for_pdf) {
            await downloadPDF(bestOaLocation.url_for_pdf, filename);
            return true;
        }
        return false;
    } catch (error) {
        return false;
    }
}

export async function processReference(ref) {
    const title = ref.entryTags.title ? ref.entryTags.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() : ref.citationKey;
    const filename = `${title}.pdf`;
    
    // 1. Try DOI directly
    if (ref.entryTags.doi) {
        const success = await getPdfByDoi(ref.entryTags.doi, filename);
        if (success) return { status: 'success', method: 'DOI', filename };
    }

    // 2. Fallback to URL
    if (ref.entryTags.url) {
        try {
            const url = ref.entryTags.url;
            // Check headers to see if it's already a PDF
            const headResponse = await axios.head(url, { timeout: 5000 });
            
            if (headResponse.headers['content-type'] === 'application/pdf') {
                await downloadPDF(url, filename);
                return { status: 'success', method: 'Direct URL (PDF)', filename };
            }

            // 3. If it's a webpage, scrape for DOI
            const scrapedDoi = await scrapeForDOI(url);
            if (scrapedDoi) {
                const success = await getPdfByDoi(scrapedDoi, filename);
                if (success) return { status: 'success', method: 'Scraped DOI', filename };
            }
        } catch (error) {
            // Suppress error to move to next reference
        }
    }

    return { status: 'failed', method: 'None', filename: null };
}