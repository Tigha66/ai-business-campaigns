// VERIFIED REAL BUSINESSES - Batch 6 (Miami)
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// MIAMI BUSINESSES
const verifiedBusinesses = [
  // MIAMI - Dental
  { name: "Bayfront Dental Miami", email: 'info@bayfrontdental.com', city: 'Miami', type: 'Dental', website: 'bayfrontdental.com' },
  { name: "South Florida Dental Arts", email: 'info@southfloridadentalarts.com', city: 'Miami', type: 'Dental', website: 'southfloridadentalarts.com' },
  { name: "DB Dental Care Miami", email: 'info@dbdentalcare.net', city: 'Miami', type: 'Dental', website: 'dbdentalcare.net' },
  { name: "My Smile Miami", email: 'info@mysmilemiami.com', city: 'Miami', type: 'Dental', website: 'mysmilemiami.com' },
  { name: "Phanord & Associates", email: 'rphanord@phanord.com', city: 'Miami', type: 'Dental', website: 'phanord.com' },
  { name: "Fain Dental Arts", email: 'info@drsylvanfain.com', city: 'Miami', type: 'Dental', website: 'drsylvanfain.com' },
  { name: "Midtown Dental Miami", email: 'info@midtowndentalmiami.com', city: 'Miami', type: 'Dental', website: 'midtowndentalmiami.com' },
  { name: "Flagler Dental Clinic", email: 'info@flaglerdentalclinic.com', city: 'Miami', type: 'Dental', website: 'flaglerdentalclinic.com' },
  // MIAMI - Salons
  { name: "Beach Hair Salon", email: 'info@beachhairsalon.com', city: 'Miami Beach', type: 'Salon', website: 'beachhairsalon.com' },
  { name: "CAMI Salon & Spa", email: 'cami@camisalon.com', city: 'Miami Beach', type: 'Salon', website: 'camisalon.com' },
  { name: "Peter Alexander Salon", email: 'info@peteralexandersalon.com', city: 'Miami Beach', type: 'Salon', website: 'peteralexandersalon.com' },
  { name: "Danny Jelaca Salon", email: 'info@dannyjelaca.com', city: 'Miami', type: 'Salon', website: 'dannyjelaca.com' },
  { name: "Oren Salon Miami", email: 'info@orensalon.com', city: 'Miami Beach', type: 'Salon', website: 'orensalon.com' },
  { name: "McAllister Spa", email: 'info@spamiamibeach.com', city: 'Miami Beach', type: 'Salon', website: 'spamiamibeach.com' },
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
  console.log(`\n📧 Sending to ${verifiedBusinesses.length} Miami businesses...\n`);
  
  let sent = 0;
  for (const business of verifiedBusinesses) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  
  console.log(`\n✅ DONE: ${sent}/${verifiedBusinesses.length} sent`);
}

runCampaign();
