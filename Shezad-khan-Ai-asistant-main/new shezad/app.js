// ─── CONFIG ──────────────────────────────────────────────────────────────────
const SK_PHOTO = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Shehzad_Khan_Pathan.jpg/220px-Shehzad_Khan_Pathan.jpg";
const WA_NUMBER = "917016440487";

function buildWALink(msg) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ─── APPOINTMENT STATE ────────────────────────────────────────────────────────
let apptStep = 0;
let apptData = {};

// ─── KNOWLEDGE BASE ──────────────────────────────────────────────────────────
const KB = {

  greeting: {
    triggers: ["hello", "hi", "hey", "kem cho", "namaste", "namaskar", "jai hind", "salam", "assalam", "good morning", "good evening", "start", "help", "શરૂ", "મદદ"],
    response: `🙏 <strong>Jai Hind! Jai Congress!</strong><br><br>
Welcome to the official AI assistant of <strong>Shehzad Khan Pathan</strong> — Corporator, Danilimda Ward, Ahmedabad &amp; Leader of Opposition, AMC.<br><br>
How can I serve you today?`,
    chips: ["Book Appointment", "AMC Complaint", "About Shehzad Khan", "Government Schemes", "Ward Development", "Contact Office"]
  },

  profile: {
    triggers: ["who is", "about", "profile", "history", "career", "biography", "background", "shehzad", "pathan", "kon chhe", "intro", "tell me", "parichay"],
    response: `<strong>Shehzad Khan Pathan</strong> is one of Gujarat's youngest and most dynamic elected representatives.<br><br>
First elected as Corporator from <strong>Danilimda Ward, Ahmedabad</strong> in 2019 at just 21 years of age — making him the <strong>youngest Corporator in AMC history</strong>. He was re-elected in the 2021 AMC elections.<br><br>
Representing the <strong>Indian National Congress (INC)</strong>, he currently serves as <strong>Leader of Opposition in the Ahmedabad Municipal Corporation (AMC)</strong> — holding the ruling BJP administration accountable on civic issues and development.<br><br>
At the national level, he serves as <strong>National Secretary of the Indian Youth Congress</strong>, building a strong youth movement across Gujarat.`,
    card: [
      ["Full Name", "Shehzad Khan Nasirkhan Pathan"],
      ["Gujarati", "શેહઝાદ ખાન પઠાણ"],
      ["Party", "Indian National Congress (INC)"],
      ["Ward", "Danilimda, Ahmedabad"],
      ["First Elected", "2019 at Age 21 (Youngest in AMC)"],
      ["Re-elected", "2021 AMC Elections"],
      ["AMC Role", "Leader of Opposition, AMC"],
      ["National Role", "National Secretary, Indian Youth Congress"],
      ["Instagram", "@shehzadkpathan (208K+ followers)"],
      ["Facebook", "ShehzadkhanSunnyBaba (22K+ likes)"],
      ["WhatsApp", "70164 40487"],
    ],
    chips: ["Ward Development", "Book Appointment", "Government Schemes", "Contact Office"]
  },

  appointment: {
    triggers: ["appointment", "meet", "milna", "booking", "schedule", "samay", "visit", "malne", "mulakat", "bhetvani", "time", "slot", "મળવું", "appointment", "book", "milvu"],
    response: null,
    isAppointment: true
  },

  amc: {
    triggers: ["amc", "municipal", "corporation", "water", "drainage", "garbage", "road", "light", "sanitation", "tax", "property", "birth", "sewage", "complaint", "ward", "repair", "footpath", "park", "gutter", "naali", "paani", "safai", "rasta", "amccrs"],
    response: `For <strong>AMC (Ahmedabad Municipal Corporation)</strong> civic services in <strong>Danilimda ward</strong> — roads, water, drainage, sanitation, property tax and more:<br><br>
Danilimda falls under the <strong>East Zone AMC</strong>. You can raise complaints online 24×7 or call the helpline.`,
    card: [
      ["AMC Zone", "East Zone, Ahmedabad"],
      ["24×7 Toll-Free", "1800 233 2330"],
      ["Online Portal", "amccrs.com"],
      ["Services", "Water · Property tax · Birth/Death cert · Roads · Drains · Street lights · Garbage"],
      ["MLA Escalation", "WhatsApp 70164 40487 for unresolved issues"],
    ],
    amcLink: true,
    chips: ["Raise a grievance", "Book appointment", "Government schemes"]
  },

  schemes: {
    triggers: ["scheme", "yojana", "government", "benefit", "subsidy", "help", "awas", "ayushman", "mudra", "kisan", "ujjwala", "jan dhan", "skill", "beti", "sarkar", "free", "loan", "ration", "pension", "housing", "health"],
    response: `Key <strong>Central &amp; State Government schemes</strong> available for Danilimda residents:<br><br>
<strong>🏛️ Central Government Schemes:</strong><br>
<span class="scheme-tag">🏠 PM Awas Yojana (Housing)</span>
<span class="scheme-tag">🏥 Ayushman Bharat (₹5L health cover)</span>
<span class="scheme-tag">🔥 PM Ujjwala Yojana (LPG)</span>
<span class="scheme-tag">🌾 PM Kisan Samman Nidhi</span>
<span class="scheme-tag">💰 PM Mudra Loan Yojana</span>
<span class="scheme-tag">🏦 Jan Dhan Yojana</span>
<span class="scheme-tag">📚 Skill India Mission</span>
<span class="scheme-tag">👧 Beti Bachao Beti Padhao</span>
<span class="scheme-tag">🛒 PM SVANidhi (Street Vendors)</span><br><br>
<strong>📋 Gujarat State Schemes:</strong><br>
<span class="scheme-tag">🃏 Ration Card (APL/BPL)</span>
<span class="scheme-tag">🧓 Old Age Pension</span>
<span class="scheme-tag">👩 Widow Assistance</span>
<span class="scheme-tag">🎓 Scholarship Programs</span><br><br>
📍 Visit nearest <strong>Jan Seva Kendra</strong> or WhatsApp <strong>70164 40487</strong> for guidance on applying.`,
    chips: ["Book appointment to apply", "AMC services", "Contact Office"]
  },

  work: {
    triggers: ["work", "development", "project", "kaam", "constituency", "initiative", "achievement", "danilimda", "done", "completed", "built", "vikas", "kary"],
    response: `<strong>Shehzad Khan Pathan's work for the people of Danilimda:</strong><br><br>
⚖️ <strong>Leader of Opposition, AMC</strong> — Actively raises ward issues, holds AMC accountable in civic body sessions<br>
🏗️ <strong>Ward Development</strong> — Roads, drainage, streetlight improvements raised consistently in AMC<br>
🤝 <strong>Community Service</strong> — Regular public meetings (jansampark) with Danilimda residents<br>
🎓 <strong>Youth Empowerment</strong> — As National Secy, Indian Youth Congress — creating leadership opportunities for local youth<br>
📱 <strong>Digital Outreach</strong> — 208K+ Instagram followers for direct constituent communication<br>
🏥 <strong>Health Camps</strong> — Organized free medical and welfare camps for Danilimda community<br>
📋 <strong>Scheme Guidance</strong> — Helps residents access central and state welfare schemes<br>
🚨 <strong>Grievance Resolution</strong> — Active WhatsApp helpline for urgent civic complaints`,
    chips: ["Government schemes", "Book appointment", "AMC issues", "Contact Office"]
  },

  grievance: {
    triggers: ["grievance", "problem", "issue", "sahay", "madad", "pareshani", "dikkat", "complain", "raise", "injustice", "fight", "urgent", "help me", "farayad"],
    response: `We are here for every resident of Danilimda. Use the right channel:<br><br>
<strong>🏛️ Corporator Office</strong> — Govt schemes, community issues, welfare:<br>
&nbsp;&nbsp;→ WhatsApp <strong>70164 40487</strong><br><br>
<strong>🏢 AMC Civic Issues</strong> — Roads, water, drainage, garbage, street lights:<br>
&nbsp;&nbsp;→ <a href="https://amccrs.com" target="_blank">amccrs.com</a> or toll-free: <strong>1800 233 2330</strong><br><br>
<strong>📋 State Govt Services</strong> — Ration card, caste cert, land records, pension:<br>
&nbsp;&nbsp;→ Nearest <strong>Jan Seva Kendra</strong><br><br>
<strong>🚨 Urgent</strong> — WhatsApp directly at <strong>70164 40487</strong>`,
    chips: ["AMC contacts", "Book appointment", "Government schemes"]
  },

  contact: {
    triggers: ["contact", "phone", "address", "email", "social", "reach", "helpline", "number", "website", "office", "where", "whatsapp", "instagram", "facebook"],
    response: `Here's how to reach <strong>Shehzad Khan Pathan</strong>:`,
    card: [
      ["WhatsApp / Call", "70164 40487"],
      ["Instagram", "@shehzadkpathan (208K followers)"],
      ["Facebook", "ShehzadkhanSunnyBaba (22K likes)"],
      ["AMC Helpline", "1800 233 2330 (24×7 toll-free)"],
      ["Working Hours", "Mon–Sat, 10:00 AM – 6:00 PM"],
    ],
    chips: ["Book appointment on WhatsApp", "Raise AMC complaint", "About Shehzad Khan"]
  },

  youth: {
    triggers: ["youth", "young", "congress", "yuva", "iyc", "indian youth", "national secretary", "generation"],
    response: `<strong>Shehzad Khan Pathan's National Youth Congress Role:</strong><br><br>
He serves as <strong>National Secretary of the Indian Youth Congress (IYC)</strong> — the youth wing of the Indian National Congress.<br><br>
🎯 Focus areas: Youth employment, education, political training for next-gen leaders<br>
🌐 Builds the INC youth network across Gujarat through grassroots engagement<br>
📱 Uses social media (208K+ Instagram) to connect directly with young voters<br><br>
His election at age 21 as AMC Corporator made him a symbol of youth leadership in Ahmedabad.`,
    chips: ["About Shehzad Khan", "Book Appointment", "Government schemes"]
  }
};

// ─── APPOINTMENT FLOW ─────────────────────────────────────────────────────────
function startAppointmentFlow() {
  apptStep = 1;
  apptData = {};
  addMessage(
    `📅 <strong>Book an Appointment with Shehzad Khan Pathan</strong><br><br>
I'll collect your details and send them directly to his WhatsApp. Let's go!<br><br>
<strong>Step 1 of 4 — Your full name:</strong><br>
Please type your name below.`,
    false, [], null
  );
}

function handleAppointmentStep(text) {
  if (apptStep === 1) {
    apptData.name = text;
    apptStep = 2;
    addMessage(text, true);
    setTimeout(() => {
      addMessage(
        `✅ Got it, <strong>${text}</strong>!<br><br>
<strong>Step 2 of 4 — Your WhatsApp number:</strong><br>
Please share your 10-digit mobile number.`,
        false, [], null
      );
    }, 500);
    return true;
  }
  if (apptStep === 2) {
    apptData.phone = text;
    apptStep = 3;
    addMessage(text, true);
    setTimeout(() => {
      addMessage(
        `✅ Noted!<br><br>
<strong>Step 3 of 4 — Purpose of meeting:</strong><br>
Briefly describe why you want to meet Shehzad Khan Pathan.<br>
<em>(e.g. road complaint, scheme help, community issue, personal matter)</em>`,
        false, [], null
      );
    }, 500);
    return true;
  }
  if (apptStep === 3) {
    apptData.purpose = text;
    apptStep = 4;
    addMessage(text, true);
    setTimeout(() => {
      addMessage(
        `✅ Understood!<br><br>
<strong>Step 4 of 4 — Preferred date &amp; time:</strong><br>
When would you like to meet?<br>
<em>(e.g. Monday 15 June, morning · Any weekday afternoon)</em>`,
        false, [], null
      );
    }, 500);
    return true;
  }
  if (apptStep === 4) {
    apptData.datetime = text;
    apptStep = 0;
    addMessage(text, true);
    setTimeout(() => showAppointmentSummary(), 500);
    return true;
  }
  return false;
}

function showAppointmentSummary() {
  const msg =
`Namaskar Shehzadbhai 🙏

*New Appointment Request*

👤 Name: ${apptData.name}
📞 Phone: ${apptData.phone}
📋 Purpose: ${apptData.purpose}
📅 Preferred Time: ${apptData.datetime}

Sent via Official AI Assistant`;

  const waLink = buildWALink(msg);

  const html = `
<strong>✅ All details collected!</strong><br><br>
<div class="wa-card">
  <div class="wa-card-title"><i class="ti ti-brand-whatsapp"></i> Ready to send to Shehzadbhai's WhatsApp</div>
  <div class="wa-card-body">
    👤 <strong>Name:</strong> ${apptData.name}<br>
    📞 <strong>Phone:</strong> ${apptData.phone}<br>
    📋 <strong>Purpose:</strong> ${apptData.purpose}<br>
    📅 <strong>Preferred time:</strong> ${apptData.datetime}
  </div>
  <a href="${waLink}" target="_blank" class="wa-action-btn">
    <i class="ti ti-brand-whatsapp"></i> Send to Shehzadbhai on WhatsApp
  </a>
</div>`;

  addMessage(html, false, ["Book another appointment", "AMC Complaint", "Government Schemes", "Contact Office"]);
}

// ─── REPLY LOGIC ─────────────────────────────────────────────────────────────
function getReply(userText) {
  const t = userText.toLowerCase();
  if (apptStep > 0) return { isStep: true };
  for (const [, data] of Object.entries(KB)) {
    if (data.triggers && data.triggers.some(tr => t.includes(tr))) return data;
  }
  return {
    response: `Thank you for reaching out to the office of <strong>Shehzad Khan Pathan</strong>, Corporator – Danilimda.<br><br>
For urgent help, please WhatsApp directly at <strong>70164 40487</strong>.<br>
Office hours: Mon–Sat, 10 AM – 6 PM.`,
    chips: ["Book Appointment", "AMC complaint", "About Shehzad Khan", "Government schemes", "Contact Office"]
  };
}

// ─── RENDER HELPERS ──────────────────────────────────────────────────────────
function renderCard(rows) {
  return `<div class="icard">${rows.map(([l, v]) =>
    `<div class="irow"><span class="ilabel">${l}</span><span class="ival">${v}</span></div>`
  ).join('')}</div>`;
}

function renderChips(chips) {
  return `<div class="chips">${chips.map(c =>
    `<button class="chip" onclick="handleChip(this)">${c}</button>`
  ).join('')}</div>`;
}

function renderAmcLink() {
  return `<div class="amc-link-card">
    <strong>🏢 File AMC complaint directly online:</strong>
    <a href="https://amccrs.com" target="_blank">
      <i class="ti ti-external-link"></i> Open AMCCRS Portal
    </a>
    <div style="margin-top:8px;font-size:12px;color:#555;">Or call toll-free: <strong>1800 233 2330</strong></div>
  </div>`;
}

function addMessage(html, isUser, chips = [], card = null) {
  const msgs = document.getElementById('msgs');
  const div = document.createElement('div');
  div.className = 'msg ' + (isUser ? 'user' : 'bot');

  let content = `<div class="bubble">${html}`;
  if (card) content += renderCard(card);
  if (chips.length) content += renderChips(chips);
  content += `</div>`;

  if (!isUser) {
    const avWrap = `<div class="bot-av-wrap">
      <img src="${SK_PHOTO}" class="bot-photo" alt="SK"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
      />
      <div class="bot-av">SK</div>
    </div>`;
    div.innerHTML = avWrap + content;
  } else {
    div.innerHTML = content;
  }

  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('msgs');
  const d = document.createElement('div');
  d.className = 'typing-wrap'; d.id = 'typing';
  d.innerHTML = `<div class="bot-av-wrap">
    <img src="${SK_PHOTO}" class="bot-photo" alt="SK"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
    />
    <div class="bot-av">SK</div>
  </div>
  <div class="typing"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>`;
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
}
function removeTyping() { const t = document.getElementById('typing'); if (t) t.remove(); }

// ─── INTERACTION ──────────────────────────────────────────────────────────────
function processInput(text) {
  if (apptStep > 0) { handleAppointmentStep(text); return; }
  const reply = getReply(text);
  if (reply.isAppointment) {
    showTyping();
    setTimeout(() => { removeTyping(); startAppointmentFlow(); }, 600);
    return;
  }
  showTyping();
  setTimeout(() => {
    removeTyping();
    let html = reply.response;
    // Append AMC link card if this is the AMC reply
    if (reply.amcLink) html += renderAmcLink();
    addMessage(html, false, reply.chips || [], reply.card || null);
  }, 700 + Math.random() * 400);
}

function handleChip(btn) {
  const text = btn.textContent.trim();
  btn.closest('.chips').querySelectorAll('.chip').forEach(b => b.disabled = true);
  addMessage(text, true);
  processInput(text);
}

function quickTopic(text) {
  addMessage(text, true);
  processInput(text);
}

function handleSend() {
  const inp = document.getElementById('inp');
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  if (apptStep > 0) { handleAppointmentStep(text); return; }
  addMessage(text, true);
  processInput(text);
}

document.getElementById('inp').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSend();
});

// ─── WELCOME ─────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    addMessage(
      `🙏 <strong>Jai Hind! Jai Congress!</strong><br><br>
Welcome to the official AI assistant of <strong>Shehzad Khan Pathan</strong> — Corporator, Danilimda Ward &amp; Leader of Opposition, AMC.<br><br>
I can help you book appointments, raise AMC complaints, find government schemes, and more. How can I help you today?`,
      false,
      ["Book Appointment", "AMC Complaint", "About Shehzad Khan", "Government Schemes", "Ward Development", "Contact Office"]
    );
  }, 400);
});
