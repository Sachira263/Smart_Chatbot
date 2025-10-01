// server.js
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const rules = [
  { keywords: ['hi','hello','helo'], reply: 'හෙලෝ! මට උදව් කරන්න පුළුවන්ද?' },
  { keywords: ['help','assist','assist me'], reply: 'ඔයාට කොහොම උදව් ඕනද? විස්තර කිය්‌න්න.' },
  { keywords: ['weather'], reply: 'මම දැන් weather data එකක් ගන්න බැහැ, නමුත් temperature/ humidity මොනවාද කියලා දෙන්න.' },
];

function getReply(message) {
  const text = message.toLowerCase();
  for (const r of rules) {
    for (const kw of r.keywords) {
      if (text.includes(kw)) return r.reply;
    }
  }
  return "මට ඒ ගැන තේරෙන්නෙ නැහැ — වෙනත් විදියකින් පැහැදිලි කරන්න.";
}

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'message missing' });
  const reply = getReply(message);
  res.json({ reply });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on', PORT));
