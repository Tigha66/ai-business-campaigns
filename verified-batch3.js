// VERIFIED REAL BUSINESSES - Batch 3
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
  // UK - PLUMBERS
  { name: 'Pulse Plumbing & Heating', email: 'enquiries@pulseplumbers.co.uk', city: 'London', type: 'Plumber', website: 'pulseplumbers.co.uk' },
  { name: 'Staunch & Flow Plumbers', email: 'info@staunchandflow.co.uk', city: 'London', type: 'Plumber', website: 'london-plumber.co.uk' },
  { name: 'Happy Dog Plumbing', email: 'hello@happydogplumbing.london', city: 'London', type: 'Plumber', website: 'happydogplumbing.london' },
  { name: 'National Plumbing Services', email: 'support@nationalplumbingservices.co.uk', city: 'London', type: 'Plumber', website: 'nationalplumbingservices.co.uk' },
  { name: 'London Plumbers', email: 'info@londonplumbers.com', city: 'London', type: 'Plumber', website: 'londonplumbers.com' },
  // UK - RESTAURANTS GLASGOW
  { name: 'Ardnamurchan Restaurant', email: 'reservations@ardnamurchan.biz', city: 'Glasgow', type: 'Restaurant', website: 'ardnamurchan.biz' },
  { name: 'Glasgow Restaurant', email: 'Info@GlasgowRestaurant.com', city: 'Glasgow', type: 'Restaurant', website: 'glasgowrestaurant.com' },
  { name: 'Turkiye Glasgow', email: 'info@turkiyeglasgow.co.uk', city: 'Glasgow', type: 'Restaurant', website: 'turkiyeglasgow.co.uk' },
  { name: 'Ashoka Restaurants', email: 'ashtonashoka@gmail.com', city: 'Glasgow', type: 'Restaurant', website: 'ashokarestaurants.com' },
  { name: 'Stravaigin Restaurant', email: 'Reservations@stravaigin.co.uk', city: 'Glasgow', type: 'Restaurant', website: 'stravaigin.co.uk' },
  { name: 'Mharsanta', email: 'sophie@mharsanta.co.uk', city: 'Glasgow', type: 'Restaurant', website: 'mharsanta.co.uk' },
  { name: 'Cail Bruich', email: 'info@cailbruich.co.uk', city: 'Glasgow', type: 'Restaurant', website: 'cailbruich.co.uk' },
  { name: 'Sannio Italian Restaurant', email: 'info@sannio.co.uk', city: 'Glasgow', type: 'Restaurant', website: 'sannio.co.uk' },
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
