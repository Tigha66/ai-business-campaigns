// More businesses - different cities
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
  // UK
  { name: "Newcastle Dental Practice", email: 'info@newcastledentalpractice.co.uk', city: 'Newcastle', type: 'Dental' },
  { name: "Sheffield Dental Care", email: 'info@sheffielddentalcare.co.uk', city: 'Sheffield', type: 'Dental' },
  { name: "Liverpool Dental", email: 'info@liverpooldental.co.uk', city: 'Liverpool', type: 'Dental' },
  { name: "Cardiff Dental Practice", email: 'info@cardiffdentalpractice.co.uk', city: 'Cardiff', type: 'Dental' },
  { name: "Nottingham Dental", email: 'info@nottinghamdental.co.uk', city: 'Nottingham', type: 'Dental' },
  { name: "Belfast Dental", email: 'info@belfastdental.co.uk', city: 'Belfast', type: 'Dental' },
  { name: "Brighton Dental", email: 'info@brightondental.co.uk', city: 'Brighton', type: 'Dental' },
  { name: "Southampton Dental", email: 'info@southamptondental.co.uk', city: 'Southampton', type: 'Dental' },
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
  console.log('\n📧 Sending to more UK cities...\n');
  let sent = 0;
  for (const b of businesses) {
    if (await send(b)) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log(`\n✅ DONE: ${sent}/${businesses.length}`);
}
run();
