// VERIFIED REAL BUSINESSES - Batch 5 (More Cities)
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// EDINBURGH, BRISTOL, CHICAGO
const verifiedBusinesses = [
  // EDINBURGH - Dental
  { name: 'Links Dental Practice Edinburgh', email: 'info@linksdentalpractice.co.uk', city: 'Edinburgh', type: 'Dental', website: 'linksdentalpractice.co.uk' },
  { name: 'Gorgie Road Dental', email: 'info@gorgieroaddental.com', city: 'Edinburgh', type: 'Dental', website: 'gorgieroaddental.com' },
  { name: 'Marchmont Dental Care', email: 'info@marchmontdentalcare.co.uk', city: 'Edinburgh', type: 'Dental', website: 'marchmontdentalcare.co.uk' },
  { name: "Lauriston\'s Dental Care", email: 'reception@lauristondentalcare.co.uk', city: 'Edinburgh', type: 'Dental', website: 'lauristondentalcare.co.uk' },
  { name: 'Cherrybank Dental Edinburgh', email: 'info@cherrybankedinburgh.co.uk', city: 'Edinburgh', type: 'Dental', website: 'cherrybankedinburgh.co.uk' },
  // BRISTOL - Salons
  { name: 'Dyenamix Hair and Beauty', email: 'dyenamix@outlook.com', city: 'Bristol', type: 'Salon', website: 'dyenamixhairandbeauty.co.uk' },
  { name: "Fergal Doyle Hair", email: 'hello@fergaldoylehair.com', city: 'Bristol', type: 'Salon', website: 'fergaldoylehair.com' },
  { name: "McQueens Hairdressing Bristol", email: 'mcqueens@hotmail.co.uk', city: 'Bristol', type: 'Salon', website: 'mcqueenshairbristol.co.uk' },
  { name: 'Pig Tails Hair Studio', email: 'style@pigtailshair.co.uk', city: 'Bristol', type: 'Salon', website: 'pigtailshair.co.uk' },
  { name: 'Innovation Hair & Beauty', email: 'info@innovation-unisex.co.uk', city: 'Bristol', type: 'Salon', website: 'innovation-unisex.co.uk' },
  { name: 'Gaudi Hair Salon Bristol', email: 'info@gaudihair.com', city: 'Bristol', type: 'Salon', website: 'gaudihair.com' },
  { name: 'Lonicera Hairdressing', email: 'Lonicerahairdressing182@gmail.com', city: 'Bristol', type: 'Salon', website: 'lonicera-hairdressing.co.uk' },
  // CHICAGO - Plumbers
  { name: 'Suburban Plumbing Experts', email: 'suburbanplumbingexperts@gmail.com', city: 'Chicago', type: 'Plumber', website: 'suburbanplumbingexperts.com' },
  { name: 'Chicago Home Plumber', email: 'contact@chicagohomeplumber.com', city: 'Chicago', type: 'Plumber', website: 'chicagohomeplumber.com' },
  { name: 'Sound Plumbing Chicago', email: 'soundplumbing@gmail.com', city: 'Chicago', type: 'Plumber', website: 'soundplumbing.com' },
  { name: 'Burris & Sons Plumbing', email: 'greatburris@sbcglobal.net', city: 'Chicago', type: 'Plumber', website: 'burrisandsons.com' },
  { name: 'Chicago Plumbing Experts', email: 'chicagoplumbingexpert@gmail.com', city: 'Chicago', type: 'Plumber', website: 'chicagoplumbingexperts.com' },
  { name: 'Power Plumbing Inc', email: 'power@powerplumbinginc.com', city: 'Chicago', type: 'Plumber', website: 'powerplumbinginc.com' },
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
  console.log(`\n📧 Sending to ${verifiedBusinesses.length} businesses...\n`);
  
  let sent = 0;
  for (const business of verifiedBusinesses) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  
  console.log(`\n✅ DONE: ${sent}/${verifiedBusinesses.length} sent`);
}

runCampaign();
