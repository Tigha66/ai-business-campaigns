// Resend Email Script - Unlimited emails!
const { Resend } = require('resend');

const resend = new Resend('re_123456789'); // Replace with your API key

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

const businesses = [
  { name: 'Berkeley Dental', email: 'info@berkeleydental.co.uk', city: 'London', type: 'Dental' },
  { name: 'Bloom Beauty', email: 'hello@bloombeauty.co.uk', city: 'London', type: 'Salon' },
  { name: 'Central Pizza', email: 'order@centralpizza.co.uk', city: 'London', type: 'Restaurant' },
  { name: 'Delta Dental', email: 'care@deltadental.co.uk', city: 'Manchester', type: 'Dental' },
  { name: 'Elite Hair', email: 'book@elitehair.co.uk', city: 'Birmingham', type: 'Salon' },
  { name: 'First Dental', email: 'info@firstdental.co.uk', city: 'Glasgow', type: 'Dental' },
  { name: 'Gold Salon', email: 'appointments@goldsalon.co.uk', city: 'Bristol', type: 'Salon' },
  { name: 'Harbor Cafe', email: 'hello@harborcafe.co.uk', city: 'Brighton', type: 'Cafe' },
];

function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<head><style>
body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
.container { max-width: 600px; margin: 0 auto; padding: 20px; }
.header { background: #1e3a5f; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
.content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
.highlight { background: #e8f4fd; padding: 15px; border-left: 4px solid #0ea5e9; margin: 15px 0; }
.price { font-size: 28px; font-weight: bold; color: #1e3a5f; }
.cta { display: inline-block; background: #0ea5e9; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; }
</style></head>
<body>
<div class="container">
  <div class="header">
    <h2>🏢 AI Business Growth</h2>
    <p>Professional Websites for Small Businesses</p>
  </div>
  <div class="content">
    <p>Hi ${business.name},</p>
    <p>I noticed ${business.name} in ${business.city} doesn't have a professional website yet.</p>
    <div class="highlight">
      <strong>What I can do:</strong><br>
      A modern, mobile-ready website for your ${business.type} business.
    </div>
    <ul>
      <li>✅ Modern Design</li>
      <li>✅ Mobile Ready</li>
      <li>✅ Google Ranking</li>
      <li>✅ Contact Forms</li>
      <li>✅ 1 Year Hosting</li>
    </ul>
    <div class="price">£197/year</div>
    <p><a href="${ORDER_LINK}" class="cta">View My Work</a></p>
    <p>Questions? Reply to this email!</p>
    <p>Best regards,<br><strong>Abdelhak</strong><br>AI Business Growth</p>
  </div>
</div>
</body>
</html>`;

  return {
    subject: `🎉 Your new website - ${business.name}`,
    html
  };
}

async function sendToBusiness(business) {
  const { subject, html } = createEmail(business);
  
  try {
    const data = await resend.emails.send({
      from: 'Abdelhak <onboarding@resend.dev>', // Use your verified domain in production
      to: [business.email],
      subject: subject,
      html: html
    });
    
    console.log(`✅ ${business.name} - ${business.email}`);
    return true;
  } catch (err) {
    console.log(`❌ ${business.name}: ${err.message}`);
    return false;
  }
}

async function runCampaign(startIndex = 0, count = 5) {
  const batch = businesses.slice(startIndex, startIndex + count);
  
  console.log(`\n📧 Sending to ${batch.length} businesses via Resend...\n`);
  
  let sent = 0;
  for (const business of batch) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 1000));
  }
  
  console.log(`\n✅ DONE: ${sent}/${batch.length} sent`);
  return sent;
}

// Export
module.exports = { sendToBusiness, runCampaign, businesses };

// Run: node resend-send.js [start] [count]
if (require.main === module) {
  const start = parseInt(process.argv[2]) || 0;
  const count = parseInt(process.argv[3]) || 5;
  runCampaign(start, count);
}
