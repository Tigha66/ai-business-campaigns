// MORE VERIFIED BUSINESSES
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<body style="font-family:Arial;max-width:600px;margin:0auto">
<div style="padding:20px">
<p>Hi there,</p>
<p>I noticed ${business.name} in ${business.city} might not have a website yet.</p>
<p>I built this example for you: <a href="${ORDER_LINK}">See Example Website</a></p>
<p>One client paid <strong>£197</strong> for a full year (hosting included).</p>
<p>No pressure - just thought you might want to see what's possible.</p>
<p>Cheers,<br>Abdelhak</p>
</div>
</body>
</html>`;
  return { subject: `Quick question about your business`, html };
}

const businesses = [
  // UK - Dental (verified)
  { name: "The Bristol Dental Practice", email: 'info@thebristoldentist.co.uk', city: 'Bristol', type: 'Dental' },
  { name: "Specialist Dental Bristol", email: 'info@specialistdentalbristol.co.uk', city: 'Bristol', type: 'Dental' },
  { name: "The Dental Surgery Cardiff", email: 'enquiries@thedentalsurgerycardiff.co.uk', city: 'Cardiff', type: 'Dental' },
  { name: "St Pauls Dental Bristol", email: 'info@stpaulsdentalbristol.co.uk', city: 'Bristol', type: 'Dental' },
  { name: "CK Dental Bristol", email: 'info@ckdental.co.uk', city: 'Bristol', type: 'Dental' },
  { name: "The Dental Practice Bristol", email: 'info@thedentalpracticebristol.co.uk', city: 'Bristol', type: 'Dental' },
];

async function send(b) {
  const { subject, html } = createEmail(b);
  try {
    await transporter.sendMail({ from: '"Abdelhak" <tirha66@gmail.com>', to: b.email, subject, html });
    console.log(`✅ ${b.name} - ${b.city}`);
    return true;
  } catch (e) { console.log(`❌ ${b.name}`); return false; }
}

async function run() {
  console.log('\n📧 VERIFIED - Sending...\n');
  let sent = 0;
  for (const b of businesses) {
    if (await send(b)) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log(`\n✅ DONE: ${sent}/${businesses.length}`);
}
run();
