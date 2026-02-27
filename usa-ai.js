// USA AI SERVICES - MRR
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
<li>AI Chat Widget - $59/mo (£47)</li>
<li>AI Voice Agent - $89/mo (£67)</li>
<li>Full AI Suite - $129/mo (£97)</li>
</ul>
<p>Free 7-day trial available.</p>
<p>Cheers,<br>Abdelhak</p>
</div>
</body>
</html>`;
  return { subject: `AI tools for ${business.name}`, html };
}

const businesses = [
  { name: "Stars Cafe Austin", email: 'Info@starscafeaustin.com', city: 'Austin', website: 'starscafeaustin.com' },
  { name: "Local Foods Austin", email: 'info@localfoodstexas.com', city: 'Austin', website: 'localfoodstexas.com' },
  { name: "Hestia Austin", email: 'info@hestiaaustin.com', city: 'Austin', website: 'hestiaaustin.com' },
  { name: "Cafe Largesse Austin", email: 'info@cafelargesse.com', city: 'Austin', website: 'cafelargesse.com' },
  { name: "Local Cafe Denver", email: 'info@local-cafe.com', city: 'Denver', website: 'local-cafe.com' },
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
  console.log('\n🤖 USA AI Services...\n');
  let sent = 0;
  for (const b of businesses) {
    if (await send(b)) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log(`\n✅ DONE: ${sent}/${businesses.length}`);
}
run();
