import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, 'public');

async function sendHtml(fileName, res) {
    try {
        const filePath = path.join(publicDir, fileName);
        const content = await readFile(filePath, 'utf8');
        res.status(200).type('html').send(content);
    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
}

app.get('/', (req, res) => sendHtml('index.html', res));

app.get('/about', (req, res) => sendHtml('about.html', res));

app.get('/contact', (req, res) => sendHtml('contact.html', res));

app.use((req, res) => {
    res.status(404).send('Page not found');
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
