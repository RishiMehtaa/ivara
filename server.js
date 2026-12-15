import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.static(__dirname, { index: 'index.html' }));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/ivara.html', (_req, res) => {
  res.redirect(301, '/');
});

app.get('/download-brochure', (_req, res) => {
  const brochurePath = path.join(__dirname, 'Ivara - Brochure V5.pdf');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Ivara_Brochure.pdf"');
  res.setHeader('Cache-Control', 'no-store');
  res.sendFile(brochurePath, (err) => {
    if (err && !res.headersSent) {
      res.status(404).send('Brochure not found');
    }
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
