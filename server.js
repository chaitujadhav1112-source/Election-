// ============================================================
// ElectoSmart — Backend Server
// A simple Express.js server that serves static files and
// provides API endpoints for the chatbot and quiz features.
// ============================================================

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Middleware ----------
// Parse JSON request bodies (for chatbot messages)
app.use(express.json());

// Serve all files in the "public" folder as static assets
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================
// CHATBOT KNOWLEDGE BASE
// Each entry has:
//   - keywords: words to match in the user's message
//   - response: the bot's reply
//   - priority: higher = checked first (for more specific matches)
// ============================================================
const knowledgeBase = [
  {
    keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good evening'],
    response: "Hello! 👋 Welcome to ElectoSmart. I'm here to help you understand the election process. Feel free to ask me anything about voting, elections, or your rights as a citizen!",
    priority: 1
  },
  {
    keywords: ['how to vote', 'voting process', 'how do i vote', 'cast vote', 'how can i vote'],
    response: "🗳️ **How to Vote — Step by Step:**\n\n1. **Check your eligibility** — You must be 18+ and a citizen of India.\n2. **Register as a voter** — Apply for a Voter ID card (EPIC) through the NVSP portal or your local Electoral Registration Officer.\n3. **Find your polling station** — Check your voter slip or visit the ECI website.\n4. **Visit on polling day** — Carry your Voter ID or any approved photo ID.\n5. **Verify your identity** — Officials will check your name against the voter list.\n6. **Cast your vote** — Press the button next to your chosen candidate on the EVM.\n7. **Get inked!** — Indelible ink is applied to your finger to prevent duplicate voting.\n8. **Collect your slip** — The VVPAT machine prints a slip to verify your vote.\n\nRemember: Your vote is secret and protected by law! 🇮🇳",
    priority: 10
  },
  {
    keywords: ['who can vote', 'eligibility', 'eligible', 'voting age', 'age to vote', 'minimum age'],
    response: "✅ **Who Can Vote in India?**\n\nYou are eligible to vote if you meet ALL of these criteria:\n\n• **Age:** You must be **18 years or older** on the qualifying date (January 1st of the year the voter list is revised).\n• **Citizenship:** You must be a **citizen of India**.\n• **Registration:** You must be **registered as a voter** in your constituency.\n• **Sound mind:** You must not have been declared of unsound mind by a court.\n• **Not disqualified:** You must not be disqualified under any law (e.g., certain criminal convictions).\n\n📝 **Note:** NRIs (Non-Resident Indians) can also vote! They need to register as overseas voters.",
    priority: 10
  },
  {
    keywords: ['document', 'documents needed', 'id proof', 'voter id', 'what to carry', 'identity proof', 'voter card'],
    response: "📄 **Documents Accepted for Voting:**\n\nYou need to carry **any one** of these approved photo IDs to the polling station:\n\n1. 🪪 **Voter ID Card (EPIC)** — The primary document\n2. 🛂 **Passport**\n3. 🪪 **Driving License**\n4. 🏢 **PAN Card**\n5. 📱 **Aadhaar Card**\n6. 🏦 **Bank/Post Office Passbook with photo**\n7. 🎓 **Student ID** (issued by recognized institution)\n8. 💼 **Government Employee ID**\n9. 📜 **MNREGA Job Card**\n\n⚠️ **Important:** Make sure the photo on your ID is clearly recognizable. If you don't have any of these, contact your local Electoral Registration Officer.",
    priority: 10
  },
  {
    keywords: ['election commission', 'eci', 'who conducts', 'who organizes'],
    response: "🏛️ **Election Commission of India (ECI)**\n\nThe ECI is an autonomous constitutional body responsible for administering elections in India.\n\n• **Established:** 25th January 1950 (celebrated as National Voters' Day)\n• **Head:** Chief Election Commissioner (CEC)\n• **Members:** CEC + 2 Election Commissioners\n• **Article:** Established under **Article 324** of the Indian Constitution\n• **Functions:**\n  - Conducting free and fair elections\n  - Preparing and updating voter lists\n  - Implementing the Model Code of Conduct\n  - Registering political parties\n  - Allotting election symbols\n\nThe ECI operates independently of the government to ensure unbiased elections. 🇮🇳",
    priority: 8
  },
  {
    keywords: ['evm', 'electronic voting', 'voting machine', 'machine'],
    response: "🖥️ **Electronic Voting Machine (EVM)**\n\nEVMs are used in India for casting and counting votes electronically.\n\n**Key Facts:**\n• **Introduced:** First used in 1982 (Kerala by-election)\n• **Nationwide use:** Since 2004 General Elections\n• **Components:** Ballot Unit + Control Unit\n• **Power:** Runs on battery (no electricity needed)\n• **Capacity:** Can record up to **3,840 votes**\n• **Security:** Tamper-proof with one-time programmable chips\n\n**VVPAT (Voter Verifiable Paper Audit Trail):**\n• Attached to EVMs since 2017 nationwide\n• Prints a slip showing which candidate you voted for\n• Slip is visible for 7 seconds, then drops into a sealed box\n• Used for verification if results are disputed\n\nEVMs have made voting faster, more accurate, and reduced invalid votes! ⚡",
    priority: 8
  },
  {
    keywords: ['nota', 'none of the above', 'reject all', 'no candidate'],
    response: "❌ **NOTA — None Of The Above**\n\n• **Introduced:** September 2013 (Supreme Court ruling)\n• **Purpose:** Allows voters to reject ALL candidates\n• **Symbol:** A ballot paper with a cross mark ✘\n• **Position:** Last option on the EVM\n\n**How it works:**\n• If you don't support any candidate, press the NOTA button\n• Your vote is counted but doesn't go to any candidate\n• Even if NOTA gets the most votes, the candidate with the next highest votes wins\n\n**Why it matters:**\n• It's a form of protest against unworthy candidates\n• It encourages parties to field better candidates\n• It protects voter secrecy (instead of not showing up)\n\nUsing NOTA is a democratic right — exercising it sends a strong message! 📢",
    priority: 8
  },
  {
    keywords: ['register', 'registration', 'how to register', 'voter registration', 'enroll', 'new voter'],
    response: "📝 **How to Register as a Voter:**\n\n**Online Method (Recommended):**\n1. Visit the NVSP portal: **voters.eci.gov.in**\n2. Click on **'Register as a New Voter'**\n3. Fill **Form 6** with your details\n4. Upload: Passport photo, Age proof, Address proof\n5. Submit and note your reference number\n6. Track your application status online\n\n**Offline Method:**\n1. Get **Form 6** from your local Electoral Registration Office\n2. Fill it in and attach required documents\n3. Submit to the ERO or Booth Level Officer (BLO)\n4. A verification officer may visit your address\n\n**Required Documents:**\n• Age proof (Birth certificate, Class 10 marksheet, Passport)\n• Address proof (Aadhaar, Utility bill, Rent agreement)\n• Passport-size photograph\n\n⏱️ **Processing Time:** Usually 2-4 weeks after verification.",
    priority: 9
  },
  {
    keywords: ['types of election', 'kinds of election', 'election types', 'lok sabha', 'rajya sabha', 'state election', 'local election'],
    response: "🏛️ **Types of Elections in India:**\n\n1. **General Elections (Lok Sabha)**\n   - Elects Members of Parliament (MPs)\n   - 543 constituencies across India\n   - Held every **5 years**\n   - Uses direct voting (first-past-the-post)\n\n2. **State Assembly Elections (Vidhan Sabha)**\n   - Elects Members of Legislative Assembly (MLAs)\n   - Each state has its own election cycle\n   - Also held every **5 years**\n\n3. **Rajya Sabha Elections**\n   - Elected by **MLAs** (not direct public voting)\n   - Members serve **6-year terms**\n   - One-third members retire every 2 years\n\n4. **Local Body Elections (Panchayat/Municipal)**\n   - Gram Panchayat, Municipal Corporation, etc.\n   - Conducted by **State Election Commissions**\n\n5. **By-Elections**\n   - Held when a seat becomes vacant mid-term\n   - Due to death, resignation, or disqualification",
    priority: 8
  },
  {
    keywords: ['result', 'counting', 'how are votes counted', 'who wins', 'winner'],
    response: "📊 **How Election Results Are Determined:**\n\n**Counting Process:**\n1. **Counting Day** — Usually 2-3 days after the last polling phase\n2. **Counting Centers** — Set up in each constituency, heavily guarded\n3. **EVM Opening** — Machines are opened round by round\n4. **Round-wise counting** — Results displayed after each round\n5. **VVPAT Verification** — Random VVPAT slips are matched with EVM results (5 booths per constituency)\n\n**Who Wins?**\n• India uses the **First-Past-The-Post (FPTP)** system\n• The candidate with the **most votes wins** — no minimum percentage needed\n• In case of a tie, a **lottery draw** decides the winner!\n\n**After Results:**\n• Results are announced by the Returning Officer\n• Winners get a **Certificate of Election**\n• The party/coalition with majority (272+ seats in Lok Sabha) forms the government\n\nResults are usually declared within **24-48 hours** of counting! 📈",
    priority: 8
  },
  {
    keywords: ['model code', 'code of conduct', 'campaign rules', 'election rules'],
    response: "📜 **Model Code of Conduct (MCC)**\n\nThe MCC is a set of guidelines for political parties and candidates during elections.\n\n**Key Rules:**\n• ❌ No appeals based on caste, religion, or community\n• ❌ No use of government resources for campaigning\n• ❌ No campaigning within **48 hours** before polling\n• ❌ No distribution of alcohol, money, or gifts to voters\n• ✅ Peaceful processions with prior permission\n• ✅ Equal opportunity for all parties on government media\n\n**When it applies:**\nFrom the date elections are **announced** until **results are declared**.\n\n**Enforcement:**\nThe Election Commission can take action including:\n• Warning or censuring candidates\n• Filing criminal cases\n• Cancelling elections in extreme cases\n\nThe MCC ensures a level playing field for all parties! ⚖️",
    priority: 7
  },
  {
    keywords: ['booth', 'polling station', 'where to vote', 'polling booth'],
    response: "📍 **How to Find Your Polling Station:**\n\n1. **Check your Voter Slip** — Delivered to your address before elections\n2. **NVSP Website:** Visit voters.eci.gov.in and search by name or EPIC number\n3. **Voter Helpline App** — Download from Play Store/App Store\n4. **SMS:** Send SMS 'EPIC <your voter ID number>' to 1950\n5. **Call:** Dial **1950** (Voter Helpline)\n\n**At the Polling Station:**\n• Polling hours: Usually **7 AM to 6 PM**\n• If you're in the queue before 6 PM, you **will** be allowed to vote\n• Facilities for elderly, disabled, and pregnant women (priority entry)\n• Separate queues for men and women at some stations\n\n🏫 Polling stations are typically set up in schools, community centers, or government buildings near your registered address.",
    priority: 7
  },
  {
    keywords: ['thank', 'thanks', 'thank you', 'bye', 'goodbye'],
    response: "You're welcome! 😊 Thank you for using ElectoSmart. Remember, every vote counts — be an informed voter! 🗳️🇮🇳\n\nFeel free to come back anytime you have questions about elections.",
    priority: 2
  },
  {
    keywords: ['help', 'what can you do', 'features', 'options'],
    response: "🤖 **I can help you with:**\n\n• 🗳️ How to vote (step-by-step process)\n• ✅ Who can vote (eligibility criteria)\n• 📄 Documents needed for voting\n• 📝 How to register as a voter\n• 🏛️ About the Election Commission\n• 🖥️ How EVMs work\n• ❌ What is NOTA\n• 📊 How votes are counted\n• 🏛️ Types of elections in India\n• 📜 Model Code of Conduct\n• 📍 How to find your polling station\n\nJust type your question and I'll do my best to help! 💡",
    priority: 3
  }
];

// Default response when no keyword matches
const defaultResponse = "🤔 I'm not sure about that, but I'm constantly learning! Here are some topics I can help with:\n\n• How to vote\n• Who can vote\n• Documents needed\n• Voter registration\n• Election Commission\n• EVMs and VVPAT\n• NOTA\n• Types of elections\n• Vote counting process\n\nTry asking about any of these topics! 💡";

// ============================================================
// QUIZ QUESTIONS
// Each question has: question text, 4 options, correct answer index
// ============================================================
const quizQuestions = [
  {
    id: 1,
    question: "What is the minimum age to vote in India?",
    options: ["16 years", "17 years", "18 years", "21 years"],
    correct: 2,
    explanation: "According to the Indian Constitution (61st Amendment Act, 1988), the minimum voting age is 18 years."
  },
  {
    id: 2,
    question: "Which body conducts elections in India?",
    options: ["Supreme Court", "Parliament", "Election Commission of India", "President of India"],
    correct: 2,
    explanation: "The Election Commission of India (ECI), established under Article 324, is responsible for conducting elections."
  },
  {
    id: 3,
    question: "What does EVM stand for?",
    options: ["Electronic Verification Machine", "Electronic Voting Machine", "Election Voting Mechanism", "Electronic Vote Manager"],
    correct: 1,
    explanation: "EVM stands for Electronic Voting Machine, used nationwide in India since 2004."
  },
  {
    id: 4,
    question: "What is NOTA?",
    options: ["A political party", "None Of The Above option", "A type of ballot paper", "A voting machine"],
    correct: 1,
    explanation: "NOTA (None Of The Above) allows voters to reject all candidates. It was introduced in 2013."
  },
  {
    id: 5,
    question: "How many seats are there in the Lok Sabha?",
    options: ["500", "543", "550", "600"],
    correct: 1,
    explanation: "The Lok Sabha has 543 elected seats from constituencies across India."
  },
  {
    id: 6,
    question: "What is VVPAT?",
    options: [
      "Voter Verified Paper Audit Trail",
      "Vote Validation Paper Assessment Tool",
      "Verified Voting Process And Tracking",
      "Voter Verification And Paper Test"
    ],
    correct: 0,
    explanation: "VVPAT is Voter Verifiable Paper Audit Trail — it prints a slip showing your vote for verification."
  },
  {
    id: 7,
    question: "Under which Article is the Election Commission established?",
    options: ["Article 280", "Article 324", "Article 356", "Article 370"],
    correct: 1,
    explanation: "Article 324 of the Indian Constitution establishes the Election Commission of India."
  },
  {
    id: 8,
    question: "When is National Voters' Day celebrated?",
    options: ["26th January", "15th August", "25th January", "2nd October"],
    correct: 2,
    explanation: "National Voters' Day is celebrated on 25th January — the founding day of ECI (1950)."
  },
  {
    id: 9,
    question: "What voting system does India follow?",
    options: [
      "Proportional Representation",
      "First-Past-The-Post",
      "Ranked Choice Voting",
      "Two-Round System"
    ],
    correct: 1,
    explanation: "India follows the First-Past-The-Post (FPTP) system — the candidate with the most votes wins."
  },
  {
    id: 10,
    question: "What is the term duration of the Lok Sabha?",
    options: ["4 years", "5 years", "6 years", "7 years"],
    correct: 1,
    explanation: "The Lok Sabha has a term of 5 years, unless dissolved earlier by the President."
  }
];

// ============================================================
// API ROUTES
// ============================================================

/**
 * POST /api/chat
 * Receives a user message and returns a bot response
 * Body: { "message": "user's question" }
 */
app.post('/api/chat', (req, res) => {
  const userMessage = (req.body.message || '').toLowerCase().trim();

  // If the message is empty, prompt the user
  if (!userMessage) {
    return res.json({
      reply: "It looks like you sent an empty message. Try asking something like 'How do I vote?' 🗳️"
    });
  }

  // Search the knowledge base for matching keywords
  // Sort by priority (highest first) so specific matches win
  let bestMatch = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    let matchScore = 0;
    for (const keyword of entry.keywords) {
      if (userMessage.includes(keyword)) {
        // Longer keyword matches are more valuable
        matchScore += keyword.length * entry.priority;
      }
    }
    if (matchScore > bestScore) {
      bestScore = matchScore;
      bestMatch = entry;
    }
  }

  // Return the best match or the default response
  const reply = bestMatch ? bestMatch.response : defaultResponse;

  res.json({ reply });
});

/**
 * GET /api/quiz
 * Returns all quiz questions (without correct answers hidden)
 * The frontend receives answers too for client-side checking
 */
app.get('/api/quiz', (req, res) => {
  res.json({ questions: quizQuestions });
});

// ============================================================
// SERVE THE FRONTEND
// For any route not matched by API, serve index.html (SPA support)
// ============================================================
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ============================================================
// START THE SERVER
// ============================================================
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║                                           ║
  ║   ⚡ ElectoSmart Server is Running!       ║
  ║                                           ║
  ║   🌐 URL: http://localhost:${PORT}           ║
  ║   📁 Serving: ./public                    ║
  ║   🤖 Chatbot: POST /api/chat              ║
  ║   📝 Quiz:    GET  /api/quiz              ║
  ║                                           ║
  ╚═══════════════════════════════════════════╝
  `);
});
