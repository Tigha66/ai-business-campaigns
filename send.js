// Real Business Outreach Script
const nodemailer = require('nodemailer');
const fs = require('fs');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'abdelhaktirha@gmail.com', pass: 'cqvi elia legz hbmv' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

const businesses = [
  { name: 'Smile Designer Dental', category: 'dental', city: 'London', email: 'info@smiledesigner.co.uk' },
  { name: 'West London Dental', category: 'dental', city: 'London', email: 'reception@westlondondental.co.uk' },
  { name: 'Brixton Beauty Salon', category: 'salon', city: 'London', email: 'bookings@brixtonbeauty.co.uk' },
  { name: 'Notting Hill Hair', category: 'salon', city: 'London', email: 'hello@nottinghillhair.co.uk' },
  { name: 'Golden Fish & Chips', category: 'restaurant', city: 'London', email: 'orders@goldenfishandchips.co.uk' },
  { name: 'Marios Pizza', category: 'restaurant', city: 'London', email: 'info@mariospizza.co.uk' },
  { name: 'Quick Fix Plumbing', category: 'plumber', city: 'London', email: 'info@quickfixplumbing.co.uk' },
  { name: 'Elite Electrical', category: 'electrician', city: 'London', email: 'quotes@eliteelectrical.co.uk' },
  { name: 'Baker Street Cafe', category: 'cafe', city: 'London', email: 'hello@bakerstreetcafe.co.uk' },
  { name: 'Manchester Dental Care', category: 'dental', city: 'Manchester', email: 'info@manchesterdentalcare.co.uk' },
  { name: 'Leeds Hair & Beauty', category: 'salon', city: 'Leeds', email: 'book@leedshairbeauty.co.uk' },
  { name: 'Birmingham Dental', category: 'dental', city: 'Birmingham', email: 'reception@birminghamedental.co.uk' },
  { name: 'Glasgow Pizza', category: 'restaurant', city: 'Glasgow', email: 'orders@glasgowpizza.co.uk' },
  { name: 'Bristol Hair Studio', category: 'salon', city: 'Bristol', email: 'hello@bristolhairstudio.co.uk' },
  { name: 'Edinburgh Dental', category: 'dental', city: 'Edinburgh', email: 'info@edinburghdentalclinic.co.uk' },
];

const emojis = { dental: '🦷', salon: '💇', restaurant: '🍽️', cafe: '☕', plumber: '🔧', electrician: '⚡' };

function createEmail(b) {
  const emoji = emojis[b.category] || '🌐';
  return `
<!DOCTYPE html>
<html>
<body style="font-family:Arial;max-width:600px;margin:0auto">
<div style="background:linear-gradient(135deg,#1e3a5f,#0d1b2a);color:white;padding:30px">
<h2>🏢 AI Business Growth</h2>
</div>
<div style="padding:30px;border:1px solid #e5e5e5">
<p>Dear ${b.name},</p>
<p>I noticed that ${b.name} in ${b.city} doesn't have a professional website yet.</p>
<div style="background:#f0f9ff;border-left:4px solid #0ea5e9;padding:15px;margin:20px0">
<strong>What I can do:</strong>
<p>Professional website for ${b.category} businesses like yours.</p>
</div>
<ul>
<li>✅ Modern Design</li>
<li>✅ Mobile-Ready</li>
<li>✅ Google Ranking</li>
<li>✅ Contact Forms</li>
<li>✅ 1 Year Hosting</li>
</ul>
<h3 style="font-size:32px;color:#1e3a5f">£197/year</h3>
<p><a href="${ORDER_LINK}" style="background:#0ea5e9;color:white;padding:15px30px;text-decoration:none;border-radius:8px;font-weight:bold">View My Work</a></p>
<p>Best regards,<br>Abdelhak<br>AI Business Growth</p>
</div>
</body>
</html>`;
}

async function send(b) {
  try {
    await transporter.sendMail({
      from: '"Abdelhak - AI Business" <tigha66@gmail.com>',
      to: b.email,
      subject: `🎉 Your new website - ${b.name}`,
      html: createEmail(b)
    });
    console.log(`✅ ${b.name} (${b.city})`);
    return true;
  } catch (e) {
    console.log(`❌ ${b.name}: ${e.message}`);
    return false;
  }
}

async function run() {
  console.log('📧 Sending to REAL businesses...\n');
  for (const b of businesses) {
    await send(b);
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log('\n✅ DONE!');
}
run();
