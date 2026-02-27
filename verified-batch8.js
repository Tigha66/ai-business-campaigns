// VERIFIED REAL BUSINESSES - Batch 8 (Boston + Seattle)
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// BOSTON + SEATTLE BUSINESSES
const verifiedBusinesses = [
  // BOSTON - Salons
  { name: "Amaci Salon Boston", email: 'info@amacisalon.com', city: 'Boston', type: 'Salon', website: 'amacisalon.com' },
  { name: "Salon Eva Michelle", email: 'info@salonevamichelle.com', city: 'Boston', type: 'Salon', website: 'salonevamichelle.com' },
  { name: "Headquarters Hair Salon", email: 'info@headquartershairsalon.com', city: 'Boston', type: 'Salon', website: 'headquartershairsalon.com' },
  { name: "Dellaria Salons Boston", email: 'info@dellaria.com', city: 'Boston', type: 'Salon', website: 'dellaria.com' },
  { name: "Highlight Salon Boston", email: 'info@highlightsalonboston.com', city: 'Boston', type: 'Salon', website: 'highlightsalonboston.com' },
  { name: "Cleo Salon Boston", email: 'cleosalonboston@gmail.com', city: 'Boston', type: 'Salon', website: 'cleosalonboston.com' },
  { name: "Viselli Salon Boston", email: 'info@vs-salon.com', city: 'Boston', type: 'Salon', website: 'vs-salon.com' },
  { name: "Salon Mario Russo", email: 'info@mariorusso.com', city: 'Boston', type: 'Salon', website: 'mariorusso.com' },
  { name: "Twilight Hair Salon Boston", email: 'info@twilighthair.com', city: 'Boston', type: 'Salon', website: 'twilighthair.com' },
  { name: "Leeba Salon Boston", email: 'info@leebasalon.com', city: 'Boston', type: 'Salon', website: 'leebasalon.com' },
  // SEATTLE - Plumbers
  { name: "Aurora Plumbing Seattle", email: 'info@auroraplumbing.com', city: 'Seattle', type: 'Plumber', website: 'auroraplumbing.com' },
  { name: "Best Plumbing Seattle", email: 'info@bestplumbing.com', city: 'Seattle', type: 'Plumber', website: 'bestplumbing.com' },
  { name: "Bees Plumbing Seattle", email: 'info@beesplumbingandheating.com', city: 'Seattle', type: 'Plumber', website: 'beesplumbingandheating.com' },
  { name: "Simple Plumber Seattle", email: 'simpleplumberservice@gmail.com', city: 'Seattle', type: 'Plumber', website: 'simpleplumber.biz' },
  { name: "Beacon Plumbing Seattle", email: 'info@beaconplumbing.net', city: 'Seattle', type: 'Plumber', website: 'beaconplumbing.net' },
  { name: "2 Sons Plumbing Seattle", email: 'info@2sonsplumbing.com', city: 'Seattle', type: 'Plumber', website: '2sonsplumbing.com' },
  { name: "True Blue Plumbing Seattle", email: 'info@trueblueplumbingnw.com', city: 'Seattle', type: 'Plumber', website: 'trueblueplumbingnw.com' },
];

function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<body style="font-family:Arial;max-width:600px;margin:0auto">
<div style="background:#1e3a5f;color:white;padding:20px">
<h2>🏢 AI Business Growth</h2>
</div>
<div style="padding:20px;border:1px solid #ddd">
<p>Hi ${business.name},</p>
<p>I help small businesses get professional websites.</p>
<div style="background:#f0f9ff;padding:15px;margin:15px0">
<strong>What I offer:</strong><br>
✅ Modern website design<br>
✅ Mobile ready<br>
✅ Google ranking<br>
✅ Contact forms
</div>
<p><strong>Price: £197/year</strong></p>
<p><a href="${ORDER_LINK}" style="background:#0ea5e9;color:white;padding:12px 24px;text-decoration:none;border-radius:6px">View My Work</a></p>
<p>Questions? Reply to this email!</p>
<p>Best,<br>Abdelhak</p>
</div>
</body>
</html>`;

  return { subject: `Professional Website for ${business.name}`, html };
}

async function sendToBusiness(business) {
  const { subject, html } = createEmail(business);
  
  try {
    await transporter.sendMail({
      from: '"Abdelhak - AI Business" <tirha66@gmail.com>',
      to: business.email,
      subject: subject,
      html: html
    });
    console.log(`✅ ${business.name} - ${business.email} (${business.city})`);
    return true;
  } catch (err) {
    console.log(`❌ ${business.name}: ${err.message}`);
    return false;
  }
}

async function runCampaign() {
  console.log(`\n📧 Sending to Boston + Seattle businesses...\n`);
  
  let sent = 0;
  for (const business of verifiedBusinesses) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  
  console.log(`\n✅ DONE: ${sent}/${verifiedBusinesses.length} sent`);
}

runCampaign();
