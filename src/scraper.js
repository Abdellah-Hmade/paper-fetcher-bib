import axios from 'axios';
import * as cheerio from 'cheerio';

export async function scrapeForDOI(url) {
    try {
        const response = await axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
        });
        
        const $ = cheerio.load(response.data);
        let doi = null;

        // Check common scholarly meta tags for DOIs
        const metaTags = [
            $('meta[name="citation_doi"]').attr('content'),
            $('meta[name="dc.identifier"]').attr('content'),
            $('meta[name="DC.Identifier.DOI"]').attr('content')
        ];

        for (const tag of metaTags) {
            if (tag && tag.startsWith('10.')) {
                doi = tag;
                break;
            }
        }

        // Fallback: look for doi.org links in the body
        if (!doi) {
            const doiLink = $('a[href*="doi.org/10."]').first().attr('href');
            if (doiLink) {
                doi = doiLink.split('doi.org/')[1];
            }
        }

        return doi;
    } catch (error) {
        return null;
    }
}