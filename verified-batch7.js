// VERIFIED REAL BUSINESSES - Batch 7 (Houston + Dallas)
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// HOUSTON + DALLAS BUSINESSES
const verifiedBusinesses = [
  // HOUSTON - Plumbers
  { name: "Abacus Plumbing Houston", email: 'info@abacusplumbing.net', city: 'Houston', type: 'Plumber', website: 'abacusplumbing.net' },
  { name: "All in The Family Plumbing", email: 'service@allinthefamilyplumbing.com', city: 'Houston', type: 'Plumber', website: 'allinthefamilyplumbing.com' },
  { name: "All the Time Plumbing", email: 'info@allthetimeplumbing.com', city: 'Houston', type: 'Plumber', website: 'allthetimeplumbing.com' },
  { name: "IGD Plumbing & Air", email: 'info@igdplumbing.com', city: 'Houston', type: 'Plumber', website: 'igdplumbing.com' },
  { name: "Texas Quality Plumbing", email: 'info@texasqualityplumbing.com', city: 'Houston', type: 'Plumber', website: 'texasqualityplumbing.com' },
  { name: "1-Tom-Plumber Houston", email: 'houston@1tomplumber.com', city: 'Houston', type: 'Plumber', website: '1tomplumber.com' },
  // DALLAS - Dental
  { name: "North Dallas Family Dental", email: 'info@northdallasfamilydental.com', city: 'Dallas', type: 'Dental', website: 'northdallasfamilydental.com' },
  { name: "Midtown Family Dentistry Dallas", email: 'info@midtowndentistrydallas.com', city: 'Dallas', type: 'Dental', website: 'midtowndentistrydallas.com' },
  { name: "Dallas Dental Group", email: 'info@dallasdental.com', city: 'Dallas', type: 'Dental', website: 'dallasdental.com' },
  { name: "Kozlow & Rowell Dentistry", email: 'info@dallasdentist.net', city: 'Dallas', type: 'Dental', website: 'dallasdentist.net' },
  { name: "Dallas Laser Dentistry", email: 'info@dallascosmeticdentist.us', city: 'Dallas', type: 'Dental', website: 'dallascosmeticdentist.us' },
  { name: "Royal Lane Dental Center", email: 'info@royallanedental.com', city: 'Dallas', type: 'Dental', website: 'royallanedental.com' },
  { name: "Galaxia Dental Dallas", email: 'info@galaxiadentaldallas.com', city: 'Dallas', type: 'Dental', website: 'galaxiadentaldallas.com' },
  { name: "Dallas DDS", email: 'info@dallasdds.net', city: 'Dallas', type: 'Dental', website: 'dallasdds.net' },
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
  console.log(`\n📧 Sending to Houston + Dallas businesses...\n`);
  
  let sent = 0;
  for (const business of verifiedBusinesses) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  
  console.log(`\n✅ DONE: ${sent}/${verifiedBusinesses.length} sent`);
}

runCampaign();
