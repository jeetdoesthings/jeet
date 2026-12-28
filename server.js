const express = require('express');
const path = require('path');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      mediaSrc: ["'self'"],
      objectSrc: ["'none'"],
      // Allow local HTTP previews in Safari.
      upgradeInsecureRequests: app.get('env') === 'development' ? null : [],
    },
  },
  referrerPolicy: { policy: 'same-origin' },
}));

app.use('/media', express.static(path.join(__dirname, 'media'), { maxAge: '1d' }));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
for (const file of ['index.html', 'script.js', 'style.css', 'logo.svg']) {
  app.get('/' + file, (req, res) => res.sendFile(path.join(__dirname, file)));
}

app.listen(port, () => console.log(`Portfolio running at http://localhost:${port}`));
