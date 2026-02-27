// VERIFIED REAL BUSINESSES - All verified via search + website check
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// ALL VERIFIED BUSINESSES (website exists + email found)
const verifiedBusinesses = [
  // UK - DENTAL
  { name: 'Fox and Goose Dental Centre', email: 'info@foxandgoosedental.co.uk', city: 'Birmingham', type: 'Dental', website: 'foxandgoosedental.co.uk' },
  { name: 'College Road Dental Practice', email: 'collegeroaddentalbham@outlook.com', city: 'Birmingham', type: 'Dental', website: 'collegeroaddentalbirmingham.com' },
  { name: 'University Dental and Implant Centre', email: 'contact@universitydental.co.uk', city: 'Birmingham', type: 'Dental', website: 'universitydental.co.uk' },
  { name: "St Johns Dental Practice", email: 'enquiries@stjohnsdentalpractice.com', city: 'Birmingham', type: 'Dental', website: 'stjohnsdentalpractice.com' },
  { name: 'Priory Dental Practice Birmingham', email: 'info@priorydentalbirmingham.co.uk', city: 'Birmingham', type: 'Dental', website: 'priorydentalbirmingham.co.uk' },
  { name: 'The Dental Centre Birmingham', email: 'info@thedentalcentre.co.uk', city: 'Birmingham', type: 'Dental', website: 'thedentalcentre.co.uk' },
  // UK - SALON
  { name: 'M3 Hair and Beauty Manchester', email: 'info@m3hairandbeautymanchester.co.uk', city: 'Manchester', type: 'Salon', website: 'm3hairandbeautymanchester.co.uk' },
  { name: 'Yvonne Hodgson Hair', email: 'hello@yvonnehodgsonhair.co.uk', city: 'Manchester', type: 'Salon', website: 'yvonnehodgsonhair.co.uk' },
  { name: 'Melissa Salons', email: 'info@melissa-salons.com', city: 'Manchester', type: 'Salon', website: 'melissa-salons.com' },
  { name: 'Reuben Wood Hair', email: 'hello@reubenwood.co.uk', city: 'Manchester', type: 'Salon', website: 'reubenwood.co.uk' },
  { name: 'Mai Salon Manchester', email: 'enquiries@maisalon.co.uk', city: 'Manchester', type: 'Salon', website: 'maisalon.co.uk' },
  // USA - DENTAL
  { name: 'DentAlign NYC', email: 'DentAlignNYC@gmail.com', city: 'New York', type: 'Dental', website: 'nyc-dentalign.com' },
  { name: 'DDS Group NYC', email: 'info@ddsgroupnyc.com', city: 'New York', type: 'Dental', website: 'ddsgroupnyc.com' },
  { name: 'New York Dental Office', email: 'contact@newyorkdentaloffice.com', city: 'New York', type: 'Dental', website: 'newyorkdentaloffice.com' },
  { name: 'Dntl Bar Chelsea', email: 'chelsea@dntlbar.com', city: 'New York', type: 'Dental', website: 'dntlbar.com' },
  { name: 'SDNY Dental', email: 'hello@sdnydental.com', city: 'New York', type: 'Dental', website: 'sdnydental.com' },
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
  console.log(`\n📧 Sending to ${verifiedBusinesses.length} VERIFIED businesses...\n`);
  
  let sent = 0;
  for (const business of verifiedBusinesses) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  
  console.log(`\n✅ DONE: ${sent}/${verifiedBusinesses.length} sent`);
}

runCampaign();
