const express = require('express');
const cors = require("cors");
const rateLimit = require('express-rate-limit');
const fs = require('fs');

const app = express();
app.use(cors());
// Trust only a reverse proxy on the same host (e.g. Apache or nginx). With `true`
// any client could spoof X-Forwarded-For and dodge the rate limit.
app.set('trust proxy', process.env.TRUST_PROXY || 'loopback');
const PORT = process.env.PORT || 3000;
// HOST=127.0.0.1 keeps the service reachable only through the local proxy.
const HOST = process.env.HOST;

// Load reasons from JSON, one list per language.
const reasonsByLang = {
  cs: JSON.parse(fs.readFileSync('./reasons.cs.json', 'utf-8')),
  en: JSON.parse(fs.readFileSync('./reasons.json', 'utf-8')),
};

// Rate limiter: 120 requests per minute per IP
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 120,
  message: { error: "Too many requests, please try again later. (120 reqs/min/IP)" }
});

app.use(limiter);

// Random rejection reason endpoints: /no answers in English (upstream
// behaviour), /ne in Czech. ?lang=cs or ?lang=en overrides the default.
const randomReason = (defaultLang) => (req, res) => {
  const lang = Object.hasOwn(reasonsByLang, req.query.lang) ? req.query.lang : defaultLang;
  const reasons = reasonsByLang[lang];
  const reason = reasons[Math.floor(Math.random() * reasons.length)];
  res.json({ reason });
};
app.get('/no', randomReason('en'));
app.get('/ne', randomReason('cs'));

// Start server
app.listen(PORT, HOST, () => {
  console.log(`No-as-a-Service is running on port ${PORT}`);
});
