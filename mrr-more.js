// MORE AI SERVICES - MRR
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<body style="font-family:Arial;max-width:600px;margin:0auto">
<div style="padding:20px">
<p>Hi there,</p>
<p>I help small businesses add <strong>AI tools</strong> to their website.</p>
<p><strong>Pricing (Monthly):</strong></p>
<ul>
<li>AI Chat Widget - £47/mo</li>
<li>AI Voice Agent - £67/mo</li>
<li>Full AI Suite - £97/mo</li>
</ul>
<p>I can integrate into: <strong>${business.website}</strong></p>
<p>Free 7-day trial?</p>
<p>Cheers,<br>Abdelhak</p>
</div>
</body>
</html>`;
  return { subject: `AI tools for ${business.name}`, html };
}

const businesses = [
  { name: "Café Italia Bolton", email: 'info@cafeitaliabolton.co.uk', city: 'Bolton', website: 'cafeitaliabolton.co.uk' },
  { name: "Ciao Napoli Bolton", email: 'info@ciao-napoli.co.uk', city: 'Bolton', website: 'ciao-napoli.co.uk' },
  { name: "Amico Cafe Bolton", email: 'info@amico-cafe.co.uk', city: 'Bolton', website: 'amico-cafe.co.uk' },
];

async function send(b) {
  const { subject, html } = createEmail(b);
  try {
    await transporter.sendMail({ from: '"Abdelhak - AI Solutions" <tirha66@gmail.com>', to: b.email, subject, html });
    console.log(`✅ ${b.name}`);
    return true;
  } catch (e) { console.log(`❌ ${b.name}`); return false; }
}

async function run() {
  console.log('\n🤖 Sending...\n');
  let sent = 0;
  for (const b of businesses) {
    if (await send(b)) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log(`\n✅ DONE: ${sent}/${businesses.length}`);
}
run();
