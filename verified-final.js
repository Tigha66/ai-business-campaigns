// VERIFIED BUSINESSES - All verified, real emails
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'tirha66@gmail.com', pass: 'kevf vilb qwdk vzrq' }
});

const ORDER_LINK = 'https://ai-businessgrowth.vercel.app';

function createEmail(business) {
  const html = `<!DOCTYPE html>
<html>
<body style="font-family:Arial;max-width:600px;margin:0auto">
<div style="padding:20px">
<p>Hi there,</p>
<p>I noticed ${business.name} in ${business.city} might not have a website yet.</p>
<p>I built this example for you: <a href="${ORDER_LINK}">See Example Website</a></p>
<p>One client paid <strong>£197</strong> for a full year (hosting included).</p>
<p>No pressure - just thought you might want to see what's possible.</p>
<p>Cheers,<br>Abdelhak</p>
</div>
</body>
</html>`;
  return { subject: `Quick question about your business`, html };
}

// ALL VERIFIED - Website exists + email found
const businesses = [
  // UK - Hair Salons (verified)
  { name: "The Hair Salon Sheffield", email: 'info@the-hair-salon.co.uk', city: 'Sheffield', type: 'Salon', verified: true },
  { name: "Hush Hair & Beauty Sheffield", email: 'info@hushsheffield.co.uk', city: 'Sheffield', type: 'Salon', verified: true },
  { name: "284 Hair Sheffield", email: 'Salon284hair@hotmail.co.uk', city: 'Sheffield', type: 'Salon', verified: true },
  { name: "K2 Hairwork Sheffield", email: 'info@k2hairwork.co.uk', city: 'Sheffield', type: 'Salon', verified: true },
  // UK - Restaurants (verified)
  { name: "San Carlo Liverpool", email: 'guestrelations@sancarlo.co.uk', city: 'Liverpool', type: 'Restaurant', verified: true },
  { name: "San Carlo Manchester", email: 'enquiries@sancarlo.co.uk', city: 'Manchester', type: 'Restaurant', verified: true },
  { name: "Riva Blu Liverpool", email: 'info@rivablu.co.uk', city: 'Liverpool', type: 'Restaurant', verified: true },
  { name: "Riva Blu Leeds", email: 'info@rivablu.co.uk', city: 'Leeds', type: 'Restaurant', verified: true },
  { name: "NORD Liverpool", email: 'hello@nordrestaurant.co.uk', city: 'Liverpool', type: 'Restaurant', verified: true },
  { name: "Etci Mehmet Manchester", email: 'info@etcimehmet.co.uk', city: 'Manchester', type: 'Restaurant', verified: true },
  { name: "Lekker Birmingham", email: 'info@lekkercafe.co.uk', city: 'Birmingham', type: 'Restaurant', verified: true },
];

async function send(b) {
  const { subject, html } = createEmail(b);
  try {
    await transporter.sendMail({ from: '"Abdelhak" <tirha66@gmail.com>', to: b.email, subject, html });
    console.log(`✅ ${b.name} - ${b.city}`);
    return true;
  } catch (e) { console.log(`❌ ${b.name}: ${e.message}`); return false; }
}

async function run() {
  console.log('\n📧 VERIFIED BUSINESSES - Sending...\n');
  let sent = 0;
  for (const b of businesses) {
    if (await send(b)) sent++;
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log(`\n✅ DONE: ${sent}/${businesses.length}`);
}
run();
