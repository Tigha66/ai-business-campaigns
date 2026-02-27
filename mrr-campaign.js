// AI SERVICES OUTREACH - MRR Model
// Offer AI Chat Widget + Voice Agent for monthly recurring revenue
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// AI SERVICES - MRR Pricing
const pricing = `
<h3>AI Services (Monthly Recurring):</h3>
<ul>
<li><strong>AI Chat Widget</strong> - £47/month - 24/7 chat on your website</li>
<li><strong>AI Voice Agent</strong> - £67/month - Answers calls automatically</li>
<li><strong>AI Suite (Both)</strong> - £97/month - Chat + Voice + Email AI</li>
</ul>
`;

// MRR Email Template
function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<body style="font-family:Arial;max-width:600px;margin:0auto">
<div style="padding:20px">
<p>Hi there,</p>

<p>I help small businesses add <strong>AI tools</strong> to their existing website.</p>

<p><strong>What I offer:</strong></p>
<ul>
<li><strong>AI Chat Widget</strong> - £47/mo - Answers customer questions 24/7</li>
<li><strong>AI Voice Agent</strong> - £67/mo - Answers phone calls automatically</li>
<li><strong>Full AI Suite</strong> - £97/mo - Chat + Voice + Email AI</li>
</ul>

<p>Most businesses miss calls and messages. AI can handle that for you - so you don't have to!</p>

<p>I can integrate this into your existing website: <strong>${business.website}</strong></p>

<p>Interested in a <strong>free 7-day trial</strong>?</p>

<p>Cheers,<br>Abdelhak</p>
</div>
</body>
</html>`;

  return { subject: `AI tools for ${business.name}`, html };
}

// Verified businesses with websites - offer AI services
const businesses = [
  // UK - Verified with websites
  { name: "Elegance Hair Salon Bradford", email: 'info@elegancehairsalonbradford.co.uk', city: 'Bradford', website: 'elegancehairsalonbradford.co.uk' },
  { name: "Elise Luxury Hair Boutique", email: 'official@eliseluxuryhair.co.uk', city: 'Bradford', website: 'eliseluxuryhair.co.uk' },
  { name: "Faye Louise Hair Salon", email: 'info@fayelouisehairsalon.co.uk', city: 'Bradford', website: 'fayelouisehairsalon.co.uk' },
  { name: "Millionhairs Body Complex", email: 'info@millionhairsbodycomplex.co.uk', city: 'Bradford', website: 'millionhairsbodycomplex.co.uk' },
];

async function send(b) {
  const { subject, html } = createEmail(b);
  try {
    await transporter.sendMail({ 
      from: '"Abdelhak - AI Solutions" <tirha66@gmail.com>', 
      to: b.email, 
      subject, 
      html 
    });
    console.log(`✅ ${b.name} - AI Services MRR`);
    return true;
  } catch (e) { 
    console.log(`❌ ${b.name}: ${e.message}`); 
    return false; 
  }
}

async function run() {
  console.log('\n🤖 AI SERVICES OUTREACH - MRR...\n');
  let sent = 0;
  for (const b of businesses) {
    if (await send(b)) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log(`\n✅ DONE: ${sent}/${businesses.length}`);
}
run();
