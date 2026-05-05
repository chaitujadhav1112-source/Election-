// ============================================================
// ElectoSmart — Frontend Application Logic
// Works across all pages — only initializes features found on the current page
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  lucide.createIcons();

  // ===== CHATBOT KNOWLEDGE BASE =====
  const knowledgeBase = [
    { keywords: ['hello','hi','hey','greetings','good morning','good evening'],
      response: "Hello! 👋 Welcome to ElectoSmart. I'm here to help you understand the election process. Feel free to ask me anything about voting, elections, or your rights as a citizen!", priority: 1 },
    { keywords: ['how to vote','voting process','how do i vote','cast vote','how can i vote'],
      response: "🗳️ **How to Vote — Step by Step:**\n\n1. **Check your eligibility** — You must be 18+ and a citizen of India.\n2. **Register as a voter** — Apply for a Voter ID card (EPIC) through the NVSP portal.\n3. **Find your polling station** — Check your voter slip or the ECI website.\n4. **Visit on polling day** — Carry your Voter ID or any approved photo ID.\n5. **Verify your identity** — Officials check your name against the voter list.\n6. **Cast your vote** — Press the button next to your chosen candidate on the EVM.\n7. **Get inked!** — Indelible ink is applied to prevent duplicate voting.\n8. **Collect your slip** — The VVPAT machine prints a slip to verify your vote.\n\nYour vote is secret and protected by law! 🇮🇳", priority: 10 },
    { keywords: ['who can vote','eligibility','eligible','voting age','age to vote','minimum age'],
      response: "✅ **Who Can Vote in India?**\n\n• **Age:** You must be **18 years or older**\n• **Citizenship:** You must be a **citizen of India**\n• **Registration:** You must be **registered as a voter**\n• **Sound mind:** Not declared of unsound mind by a court\n• **Not disqualified:** Not disqualified under any law\n\n📝 NRIs can also vote as overseas voters!", priority: 10 },
    { keywords: ['document','documents needed','id proof','voter id','what to carry','identity proof','voter card'],
      response: "📄 **Documents Accepted for Voting:**\n\n1. 🪪 Voter ID Card (EPIC)\n2. 🛂 Passport\n3. 🪪 Driving License\n4. 🏢 PAN Card\n5. 📱 Aadhaar Card\n6. 🏦 Bank/Post Office Passbook with photo\n7. 🎓 Student ID\n8. 💼 Government Employee ID\n9. 📜 MNREGA Job Card\n\n⚠️ Make sure the photo on your ID is clearly recognizable.", priority: 10 },
    { keywords: ['election commission','eci','who conducts','who organizes'],
      response: "🏛️ **Election Commission of India (ECI)**\n\n• **Established:** 25th January 1950\n• **Head:** Chief Election Commissioner (CEC)\n• **Members:** CEC + 2 Election Commissioners\n• **Article:** Established under **Article 324**\n• **Functions:** Conducting elections, updating voter lists, enforcing Model Code of Conduct, registering parties\n\nThe ECI operates independently of the government. 🇮🇳", priority: 8 },
    { keywords: ['evm','electronic voting','voting machine','machine'],
      response: "🖥️ **Electronic Voting Machine (EVM)**\n\n• **First used:** 1982 (Kerala by-election)\n• **Nationwide:** Since 2004\n• **Components:** Ballot Unit + Control Unit\n• **Power:** Runs on battery\n• **Capacity:** Up to 3,840 votes\n• **Security:** Tamper-proof chips\n\n**VVPAT** prints a verification slip visible for 7 seconds.", priority: 8 },
    { keywords: ['nota','none of the above','reject all','no candidate'],
      response: "❌ **NOTA — None Of The Above**\n\n• **Introduced:** September 2013\n• **Purpose:** Reject ALL candidates\n• **Position:** Last option on the EVM\n• Even if NOTA wins, the next highest candidate wins\n• It's a form of democratic protest! 📢", priority: 8 },
    { keywords: ['register','registration','how to register','voter registration','enroll','new voter'],
      response: "📝 **How to Register as a Voter:**\n\n**Online:**\n1. Visit voters.eci.gov.in\n2. Click 'Register as a New Voter'\n3. Fill Form 6\n4. Upload documents\n5. Submit and track\n\n**Offline:**\n1. Get Form 6 from local office\n2. Fill and attach documents\n3. Submit to ERO or BLO\n\n⏱️ Processing: 2–4 weeks.", priority: 9 },
    { keywords: ['types of election','kinds of election','election types','lok sabha','rajya sabha','state election'],
      response: "🏛️ **Types of Elections in India:**\n\n1. **General Elections (Lok Sabha)** — 543 MPs, every 5 years\n2. **State Assembly (Vidhan Sabha)** — MLAs, every 5 years\n3. **Rajya Sabha** — Elected by MLAs, 6-year terms\n4. **Local Body (Panchayat/Municipal)** — By State Election Commissions\n5. **By-Elections** — When a seat becomes vacant", priority: 8 },
    { keywords: ['result','counting','how are votes counted','who wins','winner'],
      response: "📊 **How Results Are Determined:**\n\n1. Counting: 2–3 days after last polling phase\n2. EVMs opened round by round\n3. VVPAT verified for 5 random booths\n4. **First-Past-The-Post** — most votes wins!\n5. Tie? Lottery draw decides!\n6. 272+ Lok Sabha seats = form government\n\nResults declared within 24–48 hours! 📈", priority: 8 },
    { keywords: ['model code','code of conduct','campaign rules','election rules'],
      response: "📜 **Model Code of Conduct (MCC)**\n\n• No appeals based on caste/religion\n• No government resources for campaigning\n• No campaigning within 48 hours before polling\n• No distribution of money or gifts\n• Applies from announcement to results ⚖️", priority: 7 },
    { keywords: ['booth','polling station','where to vote','polling booth'],
      response: "📍 **Find Your Polling Station:**\n\n1. Check your Voter Slip\n2. Visit voters.eci.gov.in\n3. Use the Voter Helpline App\n4. SMS: 'EPIC <voter ID>' to 1950\n5. Call: 1950\n\n🏫 Stations are at schools, community centers near you.", priority: 7 },
    { keywords: ['thank','thanks','thank you','bye','goodbye'],
      response: "You're welcome! 😊 Remember, every vote counts! 🗳️🇮🇳", priority: 2 },
    { keywords: ['help','what can you do','features','options'],
      response: "🤖 **I can help with:**\n\n• 🗳️ How to vote\n• ✅ Who can vote\n• 📄 Documents needed\n• 📝 Voter registration\n• 🏛️ Election Commission\n• 🖥️ EVMs\n• ❌ NOTA\n• 📊 Vote counting\n• 🏛️ Election types\n• 📜 Code of Conduct\n• 📍 Polling stations\n\nJust type your question! 💡", priority: 3 }
  ];
  const defaultResponse = "🤔 I'm not sure about that. Try asking about:\n\n• How to vote\n• Who can vote\n• Documents needed\n• Voter registration\n• EVMs / NOTA\n• Types of elections\n• Vote counting\n\nTry one of these topics! 💡";

  // ===== QUIZ QUESTIONS =====
  const quizQuestions = [
    { id:1, question:"What is the minimum age to vote in India?", options:["16 years","17 years","18 years","21 years"], correct:2, explanation:"The minimum voting age is 18 years (61st Amendment Act, 1988)." },
    { id:2, question:"Which body conducts elections in India?", options:["Supreme Court","Parliament","Election Commission of India","President of India"], correct:2, explanation:"The ECI, under Article 324, conducts elections." },
    { id:3, question:"What does EVM stand for?", options:["Electronic Verification Machine","Electronic Voting Machine","Election Voting Mechanism","Electronic Vote Manager"], correct:1, explanation:"EVM = Electronic Voting Machine, used nationwide since 2004." },
    { id:4, question:"What is NOTA?", options:["A political party","None Of The Above option","A type of ballot paper","A voting machine"], correct:1, explanation:"NOTA allows voters to reject all candidates (introduced 2013)." },
    { id:5, question:"How many seats are there in the Lok Sabha?", options:["500","543","550","600"], correct:1, explanation:"The Lok Sabha has 543 elected seats." },
    { id:6, question:"What is VVPAT?", options:["Voter Verifiable Paper Audit Trail","Vote Validation Paper Assessment Tool","Verified Voting Process And Tracking","Voter Verification And Paper Test"], correct:0, explanation:"VVPAT prints a slip showing your vote for verification." },
    { id:7, question:"Under which Article is the Election Commission established?", options:["Article 280","Article 324","Article 356","Article 370"], correct:1, explanation:"Article 324 establishes the ECI." },
    { id:8, question:"When is National Voters' Day celebrated?", options:["26th January","15th August","25th January","2nd October"], correct:2, explanation:"National Voters' Day is on 25th January (ECI's founding day)." },
    { id:9, question:"What voting system does India follow?", options:["Proportional Representation","First-Past-The-Post","Ranked Choice Voting","Two-Round System"], correct:1, explanation:"India uses First-Past-The-Post (FPTP)." },
    { id:10, question:"What is the term duration of the Lok Sabha?", options:["4 years","5 years","6 years","7 years"], correct:1, explanation:"Lok Sabha has a 5-year term." }
  ];

  // ===== NAVBAR (all pages) =====
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
  }

  // ===== SCROLL ANIMATIONS (all pages) =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.animate-on-scroll, .timeline-item').forEach(el => observer.observe(el));

  // ===== STEP-BY-STEP GUIDE (learn.html) =====
  const progressFill = document.getElementById('progressFill');
  if (progressFill) {
    const progressText = document.getElementById('progressText');
    let completedSteps = JSON.parse(localStorage.getItem('electosmart_completed') || '[]');

    completedSteps.forEach(n => {
      const card = document.querySelector(`.step-card[data-step="${n}"]`);
      if (card) card.classList.add('completed');
    });
    updateProgress();

    document.querySelectorAll('.step-card').forEach(card => {
      card.querySelector('.step-toggle').addEventListener('click', () => {
        card.classList.toggle('expanded');
        card.querySelector('.toggle-text').textContent = card.classList.contains('expanded') ? 'Show Less' : 'Learn More';
      });
      card.querySelector('.step-complete-btn').addEventListener('click', () => {
        const n = parseInt(card.dataset.step);
        if (card.classList.contains('completed')) {
          card.classList.remove('completed');
          completedSteps = completedSteps.filter(s => s !== n);
        } else {
          card.classList.add('completed');
          if (!completedSteps.includes(n)) completedSteps.push(n);
        }
        localStorage.setItem('electosmart_completed', JSON.stringify(completedSteps));
        updateProgress();
      });
    });

    function updateProgress() {
      const pct = (completedSteps.length / 6) * 100;
      progressFill.style.width = pct + '%';
      progressText.textContent = completedSteps.length === 6
        ? '🎉 All steps completed! You\'re election-ready!'
        : `${completedSteps.length} of 6 steps completed`;
    }
  }

  // ===== CHATBOT (chatbot.html) =====
  const chatWindow = document.getElementById('chatWindow');
  if (chatWindow) {
    const chatInput = document.getElementById('chatInput');
    document.getElementById('chatSendBtn').addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

    document.querySelectorAll('.suggestion-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        chatInput.value = chip.dataset.question;
        sendMessage();
      });
    });

    function sendMessage() {
      const text = chatInput.value.trim();
      if (!text) return;
      appendMessage(text, 'user');
      chatInput.value = '';
      const typingEl = showTyping();
      setTimeout(() => {
        typingEl.remove();
        appendMessage(getChatResponse(text), 'bot');
      }, 600 + Math.random() * 400);
    }

    function getChatResponse(userMsg) {
      const msg = userMsg.toLowerCase().trim();
      let bestMatch = null, bestScore = 0;
      for (const entry of knowledgeBase) {
        let score = 0;
        for (const kw of entry.keywords) {
          if (msg.includes(kw)) score += kw.length * entry.priority;
        }
        if (score > bestScore) { bestScore = score; bestMatch = entry; }
      }
      return bestMatch ? bestMatch.response : defaultResponse;
    }

    function appendMessage(text, sender) {
      const msgDiv = document.createElement('div');
      msgDiv.className = `chat-message ${sender}-message`;
      const avatar = document.createElement('div');
      avatar.className = 'message-avatar';
      avatar.textContent = sender === 'bot' ? '🤖' : '👤';
      const bubble = document.createElement('div');
      bubble.className = 'message-bubble';
      bubble.innerHTML = `<p>${text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n- /g,'\n• ').replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>')}</p>`;
      msgDiv.appendChild(avatar);
      msgDiv.appendChild(bubble);
      chatWindow.appendChild(msgDiv);
      chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function showTyping() {
      const typing = document.createElement('div');
      typing.className = 'chat-message bot-message';
      typing.innerHTML = `<div class="message-avatar">🤖</div><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
      chatWindow.appendChild(typing);
      chatWindow.scrollTop = chatWindow.scrollHeight;
      return typing;
    }
  }

  // ===== QUIZ (quiz.html) =====
  const quizStartBtn = document.getElementById('quizStartBtn');
  if (quizStartBtn) {
    let currentQ = 0, score = 0;
    const quizRetryBtn = document.getElementById('quizRetryBtn');

    quizStartBtn.addEventListener('click', startQuiz);
    quizRetryBtn.addEventListener('click', startQuiz);

    function startQuiz() {
      currentQ = 0; score = 0;
      document.getElementById('quizStart').style.display = 'none';
      document.getElementById('quizResults').style.display = 'none';
      document.getElementById('quizActive').style.display = 'block';
      showQuestion();
    }

    function showQuestion() {
      const q = quizQuestions[currentQ], total = quizQuestions.length;
      document.getElementById('quizProgressFill').style.width = ((currentQ / total) * 100) + '%';
      document.getElementById('quizQuestionNum').textContent = `Question ${currentQ + 1} of ${total}`;
      document.getElementById('quizScore').textContent = `Score: ${score}`;
      document.getElementById('quizQuestion').textContent = q.question;
      document.getElementById('quizExplanation').style.display = 'none';
      document.getElementById('quizNextBtn').style.display = 'none';
      const optionsDiv = document.getElementById('quizOptions');
      optionsDiv.innerHTML = '';
      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.addEventListener('click', () => selectAnswer(idx, btn));
        optionsDiv.appendChild(btn);
      });
    }

    function selectAnswer(idx, selectedBtn) {
      const q = quizQuestions[currentQ];
      const allBtns = document.querySelectorAll('.quiz-option');
      allBtns.forEach(b => { b.classList.add('disabled'); b.style.pointerEvents = 'none'; });
      if (idx === q.correct) { selectedBtn.classList.add('correct'); score++; }
      else { selectedBtn.classList.add('incorrect'); allBtns[q.correct].classList.add('correct'); }
      document.getElementById('quizExplanation').textContent = '💡 ' + q.explanation;
      document.getElementById('quizExplanation').style.display = 'block';
      const nextBtn = document.getElementById('quizNextBtn');
      nextBtn.style.display = 'inline-flex';
      nextBtn.textContent = currentQ < quizQuestions.length - 1 ? 'Next Question →' : 'See Results →';
      nextBtn.onclick = () => { currentQ++; currentQ < quizQuestions.length ? showQuestion() : showResults(); };
      document.getElementById('quizScore').textContent = `Score: ${score}`;
    }

    function showResults() {
      document.getElementById('quizActive').style.display = 'none';
      document.getElementById('quizResults').style.display = 'block';
      const total = quizQuestions.length, pct = Math.round((score / total) * 100);
      let icon, title, message, color;
      if (pct >= 80) { icon='🏆'; title='Excellent!'; message='Outstanding understanding of elections!'; color='var(--success)'; }
      else if (pct >= 60) { icon='👏'; title='Good Job!'; message='Review the topics you missed.'; color='var(--accent)'; }
      else if (pct >= 40) { icon='📚'; title='Keep Learning!'; message='Check the Learn section for more.'; color='var(--warning)'; }
      else { icon='💪'; title="Don't Give Up!"; message='Try the Learn section first!'; color='var(--error)'; }
      document.getElementById('resultsIcon').textContent = icon;
      document.getElementById('resultsTitle').textContent = title;
      document.getElementById('resultsScore').innerHTML = `<span style="color:${color}">${score}/${total}</span>`;
      document.getElementById('resultsMessage').textContent = message;
      lucide.createIcons();
    }
  }

  // ===== FAQ ACCORDION (faq.html) =====
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        item.querySelector('.faq-answer').style.maxHeight = item.querySelector('.faq-answer').scrollHeight + 'px';
      }
    });
  });
});
