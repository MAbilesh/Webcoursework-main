/* ===================== REELWAVE shared behaviors ===================== */

/* ---------- Mobile navigation ---------- */
(function mobileNav(){
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  const scrim = document.getElementById('nav-scrim');
  if(!toggle || !nav) return;

  function open(){
    nav.classList.add('open');
    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded','true');
    scrim && scrim.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    nav.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    scrim && scrim.classList.remove('show');
    document.body.style.overflow = '';
  }
  toggle.addEventListener('click', () => nav.classList.contains('open') ? close() : open());
  scrim && scrim.addEventListener('click', close);
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if(window.innerWidth > 900) close(); });
})();

/* ---------- Scroll reveal ---------- */
(function scrollReveal(){
  const items = document.querySelectorAll('.reveal');
  if(!items.length) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    items.forEach(el => el.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => io.observe(el));
})();

/* ---------- Shop cart ---------- */
(function shopCart(){
  const cartIcon = document.getElementById('cart-icon');
  const cartPanel = document.querySelector('.cart');
  const closeCart = document.getElementById('close-cart');
  const cartContent = document.querySelector('.cart-content');
  const totalPrice = document.querySelector('.total-price');
  if(!cartIcon || !cartPanel) return;

  let items = [];

  function render(){
    cartContent.innerHTML = '';
    if(items.length === 0){
      cartContent.innerHTML = '<p style="color:var(--text-mute);font-size:.85rem;">Your cart is empty. Add something you like!</p>';
    }
    let total = 0;
    items.forEach((it, idx) => {
      total += it.price;
      const row = document.createElement('div');
      row.className = 'cart-box';
      row.innerHTML = `<img src="${it.img}" alt="${it.title}">
        <div style="flex:1"><div style="font-size:.88rem;font-weight:600">${it.title}</div>
        <div class="cart-price">$${it.price.toFixed(2)}</div></div>
        <button data-idx="${idx}" class="remove-item" style="background:none;border:none;color:var(--text-mute);font-size:1.1rem;cursor:pointer;">&times;</button>`;
      cartContent.appendChild(row);
    });
    totalPrice.textContent = '$' + total.toFixed(2);
    cartIcon.setAttribute('data-quantity', items.length);
  }

  document.querySelectorAll('.product-box').forEach(box => {
    const btn = box.querySelector('.add-cart');
    if(!btn) return;
    btn.addEventListener('click', () => {
      items.push({
        title: box.querySelector('.product-title').textContent,
        price: parseFloat(box.querySelector('.price').textContent.replace('$','')),
        img: box.querySelector('.product-img').getAttribute('src')
      });
      render();
      cartPanel.classList.add('show');
    });
  });

  cartContent && cartContent.addEventListener('click', (e) => {
    if(e.target.classList.contains('remove-item')){
      items.splice(e.target.dataset.idx, 1);
      render();
    }
  });

  cartIcon.addEventListener('click', () => cartPanel.classList.toggle('show'));
  closeCart && closeCart.addEventListener('click', () => cartPanel.classList.remove('show'));

  const payBtn = document.getElementById('pay-now');
  if(payBtn){
    payBtn.addEventListener('click', () => {
      if(items.length < 3){
        alert('You should have at least 3 items in your cart to checkout.');
        return;
      }
      sessionStorage.setItem('reelwave_total', totalPrice.textContent);
      window.location.href = 'billing.html';
    });
  }
  render();
})();

/* ---------- Billing page ---------- */
(function billing(){
  const totalAmount = document.getElementById('totalAmount');
  if(totalAmount){
    totalAmount.textContent = sessionStorage.getItem('reelwave_total') || '$0';
  }
  const pairs = [
    ['editAddressBtn','addressForm'],
    ['editCustomerBtn','customerForm']
  ];
  pairs.forEach(([btnId, formId]) => {
    const btn = document.getElementById(btnId);
    const form = document.getElementById(formId);
    if(btn && form){
      btn.addEventListener('click', () => {
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
      });
    }
  });
  document.querySelectorAll('.close, .customerclose').forEach(x => {
    x.addEventListener('click', () => { x.closest('form').style.display = 'none'; });
  });
  const proceed = document.getElementById('proceedPaymentBtn');
  if(proceed){
    proceed.addEventListener('click', (e) => {
      e.preventDefault();
      const required = document.querySelectorAll('#Payment .detail');
      let ok = true;
      required.forEach(inp => { if(!inp.value.trim()) ok = false; });
      if(!ok){
        alert('Please fill in all the payment card details before proceeding.');
        return;
      }
      window.location.href = 'success.html';
    });
  }
  document.querySelectorAll('#addressForm, #customerForm').forEach(f=>{
    f.addEventListener('submit', e=>{ e.preventDefault(); f.style.display='none'; });
  });
})();

/* ---------- Comments / rating ---------- */
(function comments(){
  const stars = document.querySelectorAll('.rate h5');
  const form = document.getElementById('comment');
  if(!stars.length || !form) return;
  const inputs = document.querySelectorAll('.button input');
  let selected = -1;

  stars.forEach((star, index) => {
    star.addEventListener('click', () => {
      selected = index;
      stars.forEach(s => s.classList.remove('selected'));
      for(let i=0;i<=index;i++) stars[i].classList.add('selected');
      inputs[selected].checked = true;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(selected === -1){
      alert('Please select a rating before submitting your feedback.');
      return;
    }
    document.querySelector('.popup').classList.add('show');
  });
})();
function closePopup(){
  const p = document.querySelector('.popup');
  if(p) p.classList.remove('show');
}

/* ---------- Quiz ---------- */
(function quiz(){
  const quizSection = document.querySelector('.quiz-section');
  if(!quizSection) return;

  const questions = [
    { q: "What instrument did Ringo Starr play in The Beatles?", options: ["Bass guitar","Trumpet","Drums","Saxophone"], answer: 2 },
    { q: "Which movie won the Academy Award for Best Picture in 2020?", options: ["1917","Joker","Parasite","Ford v Ferrari"], answer: 2 },
    { q: "Who directed the movie 'Titanic' (1997)?", options: ["Steven Spielberg","James Cameron","Christopher Nolan","Ridley Scott"], answer: 1 },
    { q: "Which sport uses a shuttlecock?", options: ["Tennis","Squash","Badminton","Table Tennis"], answer: 2 },
    { q: "In which video game franchise is 'Master Chief' the main character?", options: ["Halo","Gears of War","Destiny","Doom"], answer: 0 },
    { q: "Which artist released the album '1989'?", options: ["Ariana Grande","Taylor Swift","Adele","Beyoncé"], answer: 1 },
    { q: "What is the highest-grossing film of all time (unadjusted)?", options: ["Avengers: Endgame","Avatar","Titanic","Star Wars"], answer: 1 },
    { q: "How many players are on a cricket team?", options: ["9","10","11","12"], answer: 2 },
    { q: "Which console is developed by Sony?", options: ["Xbox Series X","Nintendo Switch","PlayStation 5","Steam Deck"], answer: 2 },
    { q: "Who played the Joker in 'The Dark Knight' (2008)?", options: ["Jared Leto","Joaquin Phoenix","Heath Ledger","Jack Nicholson"], answer: 2 }
  ];

  let current = 0, score = 0;
  const quizBox = document.querySelector('.quiz-box');
  const resultBox = document.querySelector('.result-box');
  const homeSection = document.querySelector('.home');
  const startBtn = document.querySelector('.start-btn');
  const nextBtn = document.querySelector('.next-btn');
  const questionText = document.querySelector('.question-text');
  const optionList = document.querySelector('.option-list');
  const headerScore = document.querySelector('.header-score');
  const questionTotal = document.querySelector('.question-total');
  const progressVal = document.querySelector('.progress-value');
  const scoreText = document.querySelector('.score-text');
  const tryAgainBtn = document.querySelector('.tryAgain-btn');
  const goHomeBtn = document.querySelector('.goHome-btn');
  const popup = document.querySelector('.popup-info');
  const exitBtn = document.querySelector('.exit-btn');
  const continueBtn = document.querySelector('.continue-btn');

  const progressFill = document.querySelector('.progress-fill');
  let selectedOption = null;

  function loadQuestion(){
    const item = questions[current];
    questionText.textContent = (current+1) + '. ' + item.q;
    questionTotal.textContent = (current+1) + ' of ' + questions.length + ' Questions';
    if(progressFill) progressFill.style.width = (((current+1) / questions.length) * 100) + '%';
    optionList.innerHTML = '';
    optionList.classList.remove('question-fade');
    void optionList.offsetWidth; /* restart animation */
    optionList.classList.add('question-fade');
    selectedOption = null;
    item.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.setAttribute('role','radio');
      btn.setAttribute('aria-checked','false');
      btn.innerHTML = `<span>${String.fromCharCode(65+i)}. ${opt}</span>`;
      btn.addEventListener('click', () => {
        [...optionList.children].forEach(c => { c.classList.remove('selected'); c.setAttribute('aria-checked','false'); });
        btn.classList.add('selected');
        btn.setAttribute('aria-checked','true');
        selectedOption = i;
      });
      optionList.appendChild(btn);
    });
  }

  startBtn && startBtn.addEventListener('click', () => {
    popup.classList.add('show');
  });
  continueBtn && continueBtn.addEventListener('click', (e) => {
    e.preventDefault();
    popup.classList.remove('show');
    homeSection.style.display = 'none';
    quizBox.style.display = 'block';
    current = 0; score = 0;
    headerScore.textContent = 'Score: 0/' + questions.length;
    loadQuestion();
  });
  exitBtn && exitBtn.addEventListener('click', () => popup.classList.remove('show'));

  nextBtn && nextBtn.addEventListener('click', () => {
    if(selectedOption === null){
      alert('Please select an answer to continue.');
      return;
    }
    if(selectedOption === questions[current].answer) score++;
    headerScore.textContent = 'Score: ' + score + '/' + questions.length;
    current++;
    if(current < questions.length){
      loadQuestion();
    } else {
      quizBox.style.display = 'none';
      resultBox.classList.add('show');
      const pct = Math.round((score/questions.length)*100);
      progressVal.textContent = pct + '%';
      scoreText.textContent = 'Your score ' + score + ' out of ' + questions.length;
      document.querySelector('.circular-progress').style.background =
        `conic-gradient(var(--gold) ${pct*3.6}deg, var(--surface-2) 0deg)`;
    }
  });

  tryAgainBtn && tryAgainBtn.addEventListener('click', () => {
    resultBox.classList.remove('show');
    quizBox.style.display = 'block';
    current = 0; score = 0;
    headerScore.textContent = 'Score: 0/' + questions.length;
    loadQuestion();
  });
  goHomeBtn && goHomeBtn.addEventListener('click', () => window.location.href = 'index.html');
})();

/* ---------- Gallery controls ---------- */
(function gallery(){
  const content = document.getElementById('content');
  if(!content) return;
  const modes = {
    'light-mode-btn': { bg:'#f5f1e8', text:'#1a1428' },
    'dark-mode-btn': { bg:'#0a0812', text:'#f5f1e8' },
    'little-dark-mode-btn': { bg:'#191428', text:'#f5f1e8' }
  };
  Object.keys(modes).forEach(id => {
    const btn = document.getElementById(id);
    btn && btn.addEventListener('click', () => {
      content.style.background = modes[id].bg;
      content.style.color = modes[id].text;
    });
  });
  const sizes = { 'decrease-font-btn':'.92rem', 'default-font-btn':'1rem', 'increase-font-btn':'1.15rem' };
  Object.keys(sizes).forEach(id => {
    const btn = document.getElementById(id);
    btn && btn.addEventListener('click', () => { content.style.fontSize = sizes[id]; });
  });
})();
