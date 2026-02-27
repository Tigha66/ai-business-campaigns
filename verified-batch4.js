// VERIFIED REAL BUSINESSES - Batch 4 (USA)
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// USA HAIR SALONS
const verifiedBusinesses = [
  // USA - HAIR SALONS LA
  { name: 'Logunova Beauty Salon', email: 'info@logunova.com', city: 'Los Angeles', type: 'Salon', website: 'logunova.com' },
  { name: 'The Hair Parlor On 8th', email: 'info@thehairparloron8th.com', city: 'Los Angeles', type: 'Salon', website: 'thehairparloron8th.com' },
  { name: 'HAIR Los Angeles', email: 'shop@hair.vision', city: 'Los Angeles', type: 'Salon', website: 'hairlosangeles.com' },
  { name: 'Chris McMillan The Salon', email: 'hello@chrismcmillanthesalon.com', city: 'Los Angeles', type: 'Salon', website: 'chrismcmillanthesalon.com' },
  { name: 'Nova Arts Salon', email: 'info@novaartssalon.com', city: 'Los Angeles', type: 'Salon', website: 'novaartssalon.com' },
  { name: 'The Green Salon', email: 'info@thegreensalons.net', city: 'Los Angeles', type: 'Salon', website: 'thegreensalons.net' },
  { name: 'Meche Salon', email: 'hello@mechesalonla.com', city: 'Los Angeles', type: 'Salon', website: 'mechesalonla.com' },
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
  console.log(`\n📧 Sending to ${verifiedBusinesses.length} USA businesses...\n`);
  
  let sent = 0;
  for (const business of verifiedBusinesses) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  
  console.log(`\n✅ DONE: ${sent}/${verifiedBusinesses.length} sent`);
}

runCampaign();
