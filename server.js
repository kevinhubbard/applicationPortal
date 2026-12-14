import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve Bootstrap from node_modules
app.use('/bootstrap', express.static(
  path.join(__dirname, 'node_modules/bootstrap/dist')
));

app.use('/bootstrap-icons', express.static(
  path.join(__dirname, 'node_modules/bootstrap-icons/font')
));

// Serve public assets
app.use(express.static(path.join(__dirname, 'public')));

// Homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/html/index.html'));
});

app.listen(port, () => {
  console.log(`Portal listening on port ${port}`);
});