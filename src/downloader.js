import fs from 'node:fs';
import path from 'node:path';
import axios from 'axios';

export async function downloadPDF(pdfUrl, filename) {
    const downloadPath = path.resolve('downloads', filename);
    
    // Ensure downloads directory exists
    if (!fs.existsSync('downloads')) {
        fs.mkdirSync('downloads');
    }

    const response = await axios({
        method: 'GET',
        url: pdfUrl,
        responseType: 'stream',
        headers: { 'User-Agent': 'Mozilla/5.0' }
    });

    return new Promise((resolve, reject) => {
        const writer = fs.createWriteStream(downloadPath);
        response.data.pipe(writer);
        let error = null;
        writer.on('error', err => {
            error = err;
            writer.close();
            reject(err);
        });
        writer.on('close', () => {
            if (!error) resolve(downloadPath);
        });
    });
}