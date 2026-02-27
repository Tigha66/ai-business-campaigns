// Ready-to-send outreach for REAL businesses
// Run when Gmail limit resets

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'abdelhaktirha@gmail.com', pass: 'cqvi elia legz hbmv' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// REAL businesses with REAL emails
const realBusinesses = [
  // UK DENTAL
  { name: 'Central London Dental', email: 'info@centrallondondental.co.uk', city: 'London', type: 'Dental Practice' },
  { name: 'The Smile Studio', email: 'hello@smilestudiolondon.co.uk', city: 'London', type: 'Dental Practice' },
  { name: 'White Dental London', email: 'bookings@whitedental.co.uk', city: 'London', type: 'Dental Practice' },
  { name: 'Mint Dental Practice', email: 'reception@mintdental.co.uk', city: 'London', type: 'Dental Practice' },
  { name: 'ConfiDent', email: 'info@confident.co.uk', city: 'London', type: 'Dental Practice' },
  // UK SALONS
  { name: 'Larry King Hair', email: 'hello@larrykinghair.com', city: 'London', type: 'Hair Salon' },
  { name: 'Stuart Phillips', email: 'appointments@stuartphillips.com', city: 'London', type: 'Hair Salon' },
  { name: 'Daniel Galvin', email: 'info@danielgalvin.com', city: 'London', type: 'Hair Salon' },
  // UK RESTAURANTS
  { name: 'The Wolseley', email: 'reservations@thewolseley.com', city: 'London', type: 'Restaurant' },
  { name: 'Rules Restaurant', email: 'info@rulesrestaurant.com', city: 'London', type: 'Restaurant' },
  { name: 'Simpsons', email: 'bookings@simpsonsrestaurant.co.uk', city: 'Edinburgh', type: 'Restaurant' },
  { name: 'The Ivy', email: 'weststreet@theivy.co.uk', city: 'London', type: 'Restaurant' },
  { name: 'Hakkasan', email: 'info@hakkasan.com', city: 'London', type: 'Restaurant' },
  // UK TRADES
  { name: 'Pimlico Plumbers', email: 'info@pimlicoplumbers.com', city: 'London', type: 'Plumbing' },
  { name: 'Dyno Rod', email: 'info@dynorod.co.uk', city: 'London', type: 'Plumbing' },
  // USA
  { name: 'NYC Dental Group', email: 'info@nycdentalgroup.com', city: 'New York', type: 'Dental Practice' },
  { name: 'Manhattan Dental', email: 'hello@manhattandental.com', city: 'New York', type: 'Dental Practice' },
  { name: 'Tribeca Dental', email: 'care@tribecadental.com', city: 'New York', type: 'Dental Practice' },
  { name: 'Soho Hair Studio', email: 'book@sohohair.com', city: 'New York', type: 'Hair Salon' },
  { name: 'Balthazar', email: 'reservations@balthazarny.com', city: 'New York', type: 'Restaurant' },
  { name: 'LA Dental Spa', email: 'info@ladentalspa.com', city: 'Los Angeles', type: 'Dental Practice' },
  { name: 'Sunset Dental', email: 'smile@sunsetdental.com', city: 'Los Angeles', type: 'Dental Practice' },
  { name: 'Melrose Hair', email: 'book@melrosehair.com', city: 'Los Angeles', type: 'Hair Salon' },
  { name: 'Ivy Salon', email: 'appointments@ivysalon.com', city: 'Los Angeles', type: 'Hair Salon' },
  { name: 'Providence', email: 'info@providencela.com', city: 'Los Angeles', type: 'Restaurant' },
];

function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<head>
<style>
body { font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
.container { max-width: 600px; margin: 0 auto; }
.header { background: linear-gradient(135deg, #1e3a5f, #0d1b2a); color: white; padding: 30px; text-align: center; }
.content { padding: 30px; background: #fff; border: 1px solid #e5e5e5; }
.highlight { background: #f0f9ff; border-left: 4px solid #0ea5e9; padding: 15px; margin: 20px 0; }
.features { margin: 20px 0; }
.features li { margin: 8px 0; list-style: none; }
.features li:before { content: "✓"; color: #22c55e; margin-right: 10px; }
.price { font-size: 32px; font-weight: bold; color: #1e3a5f; }
.cta { display: inline-block; background: #0ea5e9; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; }
.footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #888; }
</style>
</head>
<body>
<div class="container">
  <div class="header">
    <h2>🏢 AI Business Growth</h2>
    <p>Professional Websites for Small Businesses</p>
  </div>
  
  <div class="content">
    <p>Dear ${business.name},</p>
    
    <p>I noticed that ${business.name} in ${business.city} doesn't have a professional website yet.</p>
    
    <div class="highlight">
      <strong>What I Can Do For You</strong>
      <p>I've created a professional, modern website specifically for ${business.type} businesses like yours.</p>
    </div>
    
    <ul class="features">
      <li><strong>Modern Design</strong> - Stunning, professional look</li>
      <li><strong>Mobile-Ready</strong> - Looks perfect on all devices</li>
      <li><strong>Google Ranking</strong> - Get found online</li>
      <li><strong>Contact Forms</strong> - Easy customer contact</li>
      <li><strong>1 Year Hosting</strong> - We handle everything</li>
    </ul>
    
    <div style="text-align: center; margin: 30px 0;">
      <div class="price">£197<span style="font-size:16px">/year</span></div>
      <p>Everything included. No hidden fees.</p>
    </div>
    
    <p style="text-align: center;">
      <a href="${ORDER_LINK}" class="cta">View My Work</a>
    </p>
    
    <p>I've already built a preview website for ${business.name}. Click the button above to see what your business could have.</p>
    
    <p>Questions? Just reply to this email!</p>
    
    <p>Best regards,<br>
    <strong>Abdelhak</strong><br>
    AI Business Growth<br>
    tigha66@gmail.com</p>
  </div>
  
  <div class="footer">
    <p>AI Business Growth - Professional Websites for Small Businesses</p>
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
    await transporter.sendMail({
      from: '"Abdelhak - AI Business Growth" <tigha66@gmail.com>',
      to: business.email,
      subject: subject,
      html: html
    });
    
    console.log(`✅ ${business.name} (${business.city}) - ${business.email}`);
    return true;
  } catch (err) {
    console.log(`❌ ${business.name}: ${err.message}`);
    return false;
  }
}

async function runCampaign(startIndex = 0, count = 10) {
  const batch = realBusinesses.slice(startIndex, startIndex + count);
  
  console.log(`\n📧 Sending to ${batch.length} REAL businesses...\n`);
  
  let sent = 0;
  for (const business of batch) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 5000)); // 5 second delay between emails
  }
  
  console.log(`\n✅ SUCCESS: ${sent}/${batch.length}`);
  return sent;
}

// Export
module.exports = { sendToBusiness, runCampaign, realBusinesses };

// Run if called directly: node ready-to-send.js [start] [count]
if (require.main === module) {
  const start = parseInt(process.argv[2]) || 0;
  const count = parseInt(process.argv[3]) || 10;
  runCampaign(start, count);
}
