// NEW APPROACH - More Personal, Less Salesy
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

// NEW EMAIL TEMPLATE - Better approach
function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<body style="font-family:Arial;max-width:600px;margin:0auto">
<div style="padding:20px">
<p>Hi there,</p>

<p>I'm reaching out because I noticed ${business.name} in ${business.city} might not have a website yet.</p>

<p>I built this example for you: <a href="${ORDER_LINK}">See Example Website</a></p>

<p>It's a simple, clean site that shows:</p>
<ul>
<li>What you do</li>
<li>Contact details</li>
<li>Opening hours</li>
<li>Services you offer</li>
</ul>

<p>One client paid <strong>£197</strong> for a full year (hosting included).</p>

<p>No pressure at all - I just thought you might want to see what's possible.</p>

<p>Cheers,<br>Abdelhak</p>

<p>P.S. Reply if you'd like to see more or have any questions.</p>
</div>
</body>
</html>`;

  return { subject: `Quick question about your business`, html };
}

const verifiedBusinesses = [
  // UK - NEW CITIES
  { name: "Briggate Dental", email: 'hello@briggatedental.com', city: 'Leeds', type: 'Dental' },
  { name: "Leeds Dental Clinic", email: 'info@leedsdentalclinic.co.uk', city: 'Leeds', type: 'Dental' },
  { name: "Leeds Dental Care", email: 'info@leedsdentalcare.co.uk', city: 'Leeds', type: 'Dental' },
  { name: "Burley House Dental Care", email: 'info@burleyhousedentalcare.com', city: 'Leeds', type: 'Dental' },
  { name: "Leeds City Dentalcare", email: 'info@leedscitydentalcare.co.uk', city: 'Leeds', type: 'Dental' },
  { name: "Adel Dental Practice", email: 'info@adeldentalpractice.co.uk', city: 'Leeds', type: 'Dental' },
  { name: "North Leeds Dental", email: 'info@northleedsdental.com', city: 'Leeds', type: 'Dental' },
];

async function sendToBusiness(business) {
  const { subject, html } = createEmail(business);
  
  try {
    await transporter.sendMail({
      from: '"Abdelhak" <tirha66@gmail.com>',
      to: business.email,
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

async function run() {
  console.log('\n📧 NEW APPROACH - Sending...\n');
  
  let sent = 0;
  for (const business of verifiedBusinesses) {
    const success = await sendToBusiness(business);
    if (success) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  
  console.log(`\n✅ DONE: ${sent}/${verifiedBusinesses.length} sent`);
}

run();
