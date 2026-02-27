// AI SUITE OUTREACH - For businesses WITH websites
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// AI SUITE - for businesses that ALREADY have websites
function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<body style="font-family:Arial;max-width:600px;margin:0auto">
<div style="padding:20px">
<p>Hi there,</p>

<p>I help small businesses with <strong>AI tools</strong> to save time and get more customers.</p>

<p>Since you already have a website, I wanted to offer:</p>

<ul>
<li><strong>AI Receptionist</strong> - Answers calls 24/7 (£297/month)</li>
<li><strong>AI Voice</strong> - Natural phone voice (£197/month)</li>
<li><strong>AI Chat</strong> - Chat on your website (£147/month)</li>
<li><strong>Full AI Suite</strong> - All above + email (£497/month)</li>
</ul>

<p>Most businesses waste hours on phone calls and messages. AI can handle that for you.</p>

<p>Would you be interested in a <strong>free demo</strong>?</p>

<p>Cheers,<br>Abdelhak</p>

<p>P.S. We also do websites if you ever need an upgrade!</p>
</div>
</body>
</html>`;

  return { subject: `AI tools for your business`, html };
}

// Use businesses we've already verified (they have websites)
const businessesWithWebsites = [
  { name: "Bow Lane Dental Group", email: 'reception@bowlanedental.com', city: 'London' },
  { name: "Hari's Salon", email: 'weddings@harissalon.com', city: 'London' },
  { name: "Rules Restaurant", email: 'info@rules.co.uk', city: 'London' },
  { name: "Fox and Goose Dental", email: 'info@foxandgoosedental.co.uk', city: 'Birmingham' },
  { name: "Yvonne Hodgson Hair", email: 'hello@yvonnehodgsonhair.co.uk', city: 'Manchester' },
  { name: "Links Dental Edinburgh", email: 'info@linksdentalpractice.co.uk', city: 'Edinburgh' },
  { name: "Fergal Doyle Hair", email: 'hello@fergaldoylehair.com', city: 'Bristol' },
  { name: "Bayfront Dental Miami", email: 'info@bayfrontdental.com', city: 'Miami' },
  { name: "Suburban Plumbing Chicago", email: 'suburbanplumbingexperts@gmail.com', city: 'Chicago' },
  { name: "Amaci Salon Boston", email: 'info@amacisalon.com', city: 'Boston' },
];

async function send(b) {
  const { subject, html } = createEmail(b);
  try {
    await transporter.sendMail({ from: '"Abdelhak - AI Tech" <tirha66@gmail.com>', to: b.email, subject, html });
    console.log(`✅ ${b.name} - AI Suite`);
    return true;
  } catch (e) { console.log(`❌ ${b.name}`); return false; }
}

async function run() {
  console.log('\n🤖 AI SUITE OUTREACH (Businesses WITH websites)...\n');
  let sent = 0;
  for (const b of businessesWithWebsites) {
    if (await send(b)) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log(`\n✅ DONE: ${sent}/${businessesWithWebsites.length}`);
}
run();
