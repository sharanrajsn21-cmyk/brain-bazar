// ═══════════════════════════════════════
// MARKET ITEMS
// ═══════════════════════════════════════
const ITEMS = [
  {id:'apple',n:'Apple (1kg)',e:'🍎',cat:'fruits',price:80,s:'math',d:'easy'},
  {id:'mango',n:'Mango (1kg)',e:'🥭',cat:'fruits',price:120,s:'science',d:'easy'},
  {id:'banana',n:'Banana (doz)',e:'🍌',cat:'fruits',price:60,s:'reasoning',d:'easy'},
  {id:'grapes',n:'Grapes (500g)',e:'🍇',cat:'fruits',price:110,s:'aptitude',d:'medium'},
  {id:'papaya',n:'Papaya',e:'🧡',cat:'fruits',price:70,s:'history',d:'easy'},
  {id:'tomato',n:'Tomato (1kg)',e:'🍅',cat:'vegetables',price:50,s:'math',d:'easy'},
  {id:'potato',n:'Potato (1kg)',e:'🥔',cat:'vegetables',price:40,s:'science',d:'easy'},
  {id:'onion',n:'Onion (1kg)',e:'🧅',cat:'vegetables',price:55,s:'reasoning',d:'easy'},
  {id:'carrot',n:'Carrot (1kg)',e:'🥕',cat:'vegetables',price:65,s:'aptitude',d:'medium'},
  {id:'spinach',n:'Spinach',e:'🥬',cat:'vegetables',price:45,s:'history',d:'easy'},
  {id:'rice',n:'Rice (5kg)',e:'🌾',cat:'groceries',price:290,s:'math',d:'medium'},
  {id:'sugar',n:'Sugar (1kg)',e:'🍬',cat:'groceries',price:50,s:'science',d:'easy'},
  {id:'oil',n:'Cooking Oil (1L)',e:'🫙',cat:'groceries',price:165,s:'aptitude',d:'medium'},
  {id:'flour',n:'Wheat Flour (5kg)',e:'🌻',cat:'groceries',price:245,s:'reasoning',d:'medium'},
  {id:'dal',n:'Dal (1kg)',e:'🫘',cat:'groceries',price:125,s:'history',d:'medium'},
  {id:'paracetamol',n:'Paracetamol',e:'💊',cat:'medicines',price:30,s:'science',d:'medium'},
  {id:'bandage',n:'Bandage Roll',e:'🩹',cat:'medicines',price:45,s:'science',d:'medium'},
  {id:'bp_meter',n:'BP Monitor',e:'🩺',cat:'medicines',price:800,s:'science',d:'hard'},
  {id:'vitamins',n:'Vitamin C (30)',e:'🔴',cat:'medicines',price:150,s:'science',d:'hard'},
  {id:'thermometer',n:'Thermometer',e:'🌡️',cat:'medicines',price:120,s:'math',d:'medium'},
  {id:'bulb',n:'LED Bulb',e:'💡',cat:'appliances',price:185,s:'science',d:'hard'},
  {id:'battery',n:'Battery Pack',e:'🔋',cat:'appliances',price:255,s:'math',d:'hard'},
  {id:'fan',n:'Table Fan',e:'🌀',cat:'appliances',price:1500,s:'math',d:'hard'},
  {id:'kettle',n:'Electric Kettle',e:'☕',cat:'appliances',price:820,s:'aptitude',d:'hard'},
  {id:'charger',n:'Phone Charger',e:'🔌',cat:'appliances',price:360,s:'reasoning',d:'hard'},
];

const CATS = {
  fruits:'🍎 Fruits', vegetables:'🥦 Vegetables',
  groceries:'🛒 Groceries', medicines:'💊 Medicines', appliances:'🔌 Appliances'
};

// ═══════════════════════════════════════
// AI ROSTER
// ═══════════════════════════════════════
const AI_LIST = [
  {name:'Priya S.',e:'👧'},{name:'Arjun M.',e:'👦'},{name:'Sneha K.',e:'👩'},
  {name:'Rahul V.',e:'🧑'},{name:'Divya R.',e:'👩'},{name:'Karan T.',e:'👦'},
  {name:'Ananya P.',e:'👧'},{name:'Vikram N.',e:'🧑'},{name:'Meera L.',e:'👩'}
];

// ═══════════════════════════════════════
// GAME STATE
// ═══════════════════════════════════════
let STATE = {
  mode:'practice', // 'practice' | 'multiplayer'
  playerName:'',
  grades:[], // selected grades e.g. [8,9]
  roomCode:'',
  playerId:'', // Firebase player ID
  isHost:false,
  players:[],
  usedQIds:new Set(), // prevent repeats PER game
  currentItem:null,
  currentQ:null,
  qTimerInt:null,
  qTimeLeft:15,
  gameTimerInt:null,
  timeLeft:300,
  gameActive:false,
  aiInterval:null,
};

// ═══════════════════════════════════════
// SETUP / TITLE
// ═══════════════════════════════════════
function selectMode(m){
  STATE.mode = m;
  document.getElementById('mc-practice').classList.toggle('selected', m==='practice');
  document.getElementById('mc-multi').classList.toggle('selected', m==='multiplayer');
  document.getElementById('mp-fields').style.display = m==='multiplayer' ? 'block' : 'none';
  document.getElementById('form-title').textContent = m==='practice' ? '🎮 Practice Mode Setup' : '👥 Multiplayer Setup';
  document.getElementById('proceed-label').textContent = m==='practice' ? '🚀 ENTER THE BAZAR' : '🏠 CREATE / JOIN ROOM';
}

function toggleGrade(btn){
  btn.classList.toggle('selected');
}

function getSelectedGrades(){
  return [...document.querySelectorAll('.grade-btn.selected')].map(b=>parseInt(b.dataset.g));
}

function genCode(){
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code='';for(let i=0;i<6;i++) code+=chars[Math.floor(Math.random()*chars.length)];
  document.getElementById('inp-room').value=code;
}

function proceedFromSetup(){
  const name = document.getElementById('inp-name').value.trim();
  if(!name){ showToast('Please enter your name!'); return; }
  const grades = getSelectedGrades();
  if(grades.length===0){ showToast('Please select at least one grade!'); return; }

  STATE.playerName = name;
  STATE.grades = grades;

  if(STATE.mode === 'practice'){
    launchPractice();
  } else {
    // Multiplayer: check join code first
    const joinCode = document.getElementById('inp-join').value.trim().toUpperCase();
    const createCode = document.getElementById('inp-room').value.trim().toUpperCase();
    if(joinCode.length >= 4){
      STATE.roomCode = joinCode;
      joinRoom(joinCode);
    } else {
      if(!createCode){ showToast('Generate or enter a room code!'); return; }
      STATE.roomCode = createCode;
      createRoom(createCode);
    }
  }
}

// ═══════════════════════════════════════
// PRACTICE MODE
// ═══════════════════════════════════════
function launchPractice(){
  STATE.players = [
    {name:STATE.playerName, e:'🙋', assets:0, inv:[], isPlayer:true}
  ];
  AI_LIST.forEach(ai=>{
    STATE.players.push({name:ai.name, e:ai.e, assets:0, inv:[], isPlayer:false, skill:0.4+Math.random()*0.4});
  });
  STATE.usedQIds = new Set();
  launchGame();
}

// ═══════════════════════════════════════
// FIREBASE REAL MULTIPLAYER
// ═══════════════════════════════════════
// Firebase refs
let FB_DB = null;
let FB_ROOM_REF = null;
let FB_PLAYER_REF = null;
let FB_LISTENERS = [];

function initFirebase(){
  if(FB_DB) return FB_DB;
  if(!window.FIREBASE_CONFIG || typeof firebase === 'undefined') return null;
  firebase.initializeApp(window.FIREBASE_CONFIG);
  FB_DB = firebase.database();
  return FB_DB;
}

function detachAllListeners(){
  FB_LISTENERS.forEach(({ref, event, fn}) => ref.off(event, fn));
  FB_LISTENERS = [];
}

function fbListen(ref, event, fn){
  ref.on(event, fn);
  FB_LISTENERS.push({ref, event, fn});
}

// ── CREATE ROOM (Host) ──
async function createRoom(code){
  if(!initFirebase()){ showToast('Multiplayer needs a Firebase config. See the README.'); return; }
  showToast('Creating room…');

  const roomRef = FB_DB.ref(`rooms/${code}`);
  const snap = await roomRef.once('value');

  if(snap.exists()){
    showToast('Room code already taken! Generate a new one.');
    return;
  }

  STATE.playerId = 'player_' + Date.now();
  STATE.isHost = true;

  const playerData = {
    id: STATE.playerId,
    name: STATE.playerName,
    e: '🙋',
    assets: 0,
    inv: [],
    isHost: true,
    joinedAt: Date.now()
  };

  await roomRef.set({
    code,
    host: STATE.playerId,
    status: 'waiting', // waiting | playing | finished
    grades: STATE.grades,
    createdAt: Date.now(),
    players: { [STATE.playerId]: playerData }
  });

  // Remove room when host disconnects
  roomRef.onDisconnect().update({ status: 'abandoned' });

  FB_ROOM_REF = roomRef;
  FB_PLAYER_REF = FB_DB.ref(`rooms/${code}/players/${STATE.playerId}`);

  STATE.roomCode = code;
  showScreen('lobby-screen');
  document.getElementById('lobby-code').textContent = code;
  document.getElementById('lobby-start-btn').style.display = 'block';

  listenToRoom(code);
}

// ── JOIN ROOM (Guest) ──
async function joinRoom(code){
  if(!initFirebase()){ showToast('Multiplayer needs a Firebase config. See the README.'); return; }
  showToast('Joining room…');

  const roomRef = FB_DB.ref(`rooms/${code}`);
  const snap = await roomRef.once('value');

  if(!snap.exists()){
    showToast('❌ Room not found! Check the code and try again.');
    return;
  }

  const roomData = snap.val();
  if(roomData.status === 'playing'){
    showToast('❌ Game already started! Wait for next round.');
    return;
  }
  if(roomData.status === 'abandoned' || roomData.status === 'finished'){
    showToast('❌ This room is no longer active.');
    return;
  }

  const playerCount = Object.keys(roomData.players || {}).length;
  if(playerCount >= 10){
    showToast('❌ Room is full! (10/10 players)');
    return;
  }

  STATE.playerId = 'player_' + Date.now();
  STATE.isHost = false;
  STATE.grades = roomData.grades || STATE.grades; // use host's grade config

  const playerData = {
    id: STATE.playerId,
    name: STATE.playerName,
    e: ['🧑','👦','👧','👩','🧒'][Math.floor(Math.random()*5)],
    assets: 0,
    inv: [],
    isHost: false,
    joinedAt: Date.now()
  };

  await FB_DB.ref(`rooms/${code}/players/${STATE.playerId}`).set(playerData);

  // Remove player if they disconnect
  FB_DB.ref(`rooms/${code}/players/${STATE.playerId}`).onDisconnect().remove();

  FB_ROOM_REF = roomRef;
  FB_PLAYER_REF = FB_DB.ref(`rooms/${code}/players/${STATE.playerId}`);

  STATE.roomCode = code;
  showScreen('lobby-screen');
  document.getElementById('lobby-code').textContent = code;
  document.getElementById('lobby-start-btn').style.display = 'none';

  showToast(`✅ Joined room ${code}! Waiting for host to start…`);
  listenToRoom(code);
}

// ── LISTEN TO ROOM (both host & guest) ──
function listenToRoom(code){
  const roomRef = FB_DB.ref(`rooms/${code}`);

  // Listen for player list changes
  const playersRef = FB_DB.ref(`rooms/${code}/players`);
  fbListen(playersRef, 'value', snap => {
    const playersData = snap.val() || {};
    // Rebuild STATE.players from Firebase
    STATE.players = Object.values(playersData).map(p => ({
      ...p,
      inv: p.inv ? Object.values(p.inv) : [],
      isPlayer: p.id === STATE.playerId
    }));
    buildLobbyList();

    const count = STATE.players.length;
    document.getElementById('player-count').textContent = count;
    if(count >= 10){
      document.getElementById('lobby-info').innerHTML = '✅ Room full! Host can start the game.';
    } else {
      document.getElementById('lobby-info').innerHTML =
        `Waiting for players… (${count}/10)<br><small>Share the room code with friends!</small>`;
    }
  });

  // Listen for game status change (host starts game)
  fbListen(roomRef, 'value', snap => {
    const data = snap.val();
    if(!data) return;
    if(data.status === 'playing' && !STATE.gameActive){
      // Game started! Everyone enters
      STATE.usedQIds = new Set();
      launchGame();
    }
    if(data.status === 'abandoned' && !STATE.isHost){
      showToast('Host left the room.');
      resetAll();
    }
  });

  // Live leaderboard: listen to all player asset changes during game
  fbListen(playersRef, 'value', snap => {
    if(!STATE.gameActive) return;
    const playersData = snap.val() || {};
    STATE.players = STATE.players.map(p => {
      const remote = Object.values(playersData).find(r => r.id === p.id);
      if(remote && !p.isPlayer){
        return {...p, assets: remote.assets, inv: remote.inv ? Object.values(remote.inv) : []};
      }
      return p;
    });
    renderLiveLeaderboard();
  });
}

function buildLobbyList(){
  const list = document.getElementById('lobby-players-list');
  const sorted = [...STATE.players].sort((a,b) => (a.joinedAt||0)-(b.joinedAt||0));
  list.innerHTML = sorted.map((p,i)=>{
    let statusClass, statusText;
    if(p.isHost){ statusClass='status-host'; statusText='HOST'; }
    else if(p.isPlayer){ statusClass='status-ready'; statusText='READY ✓'; }
    else { statusClass='status-ai'; statusText='JOINED'; }
    return `<div class="lobby-player-row">
      <div class="lp-num">${i+1}</div>
      <div class="lp-avatar">${esc(p.e)}</div>
      <div class="lp-name">${esc(p.name)}${p.isPlayer?' (You)':''}</div>
      <div class="lp-status ${statusClass}">${statusText}</div>
    </div>`;
  }).join('');
}

// ── HOST STARTS GAME ──
async function launchFromLobby(){
  if(!STATE.isHost){ showToast('Only the host can start!'); return; }
  if(STATE.players.length < 2){ showToast('Need at least 2 players to start!'); return; }
  // Signal all clients to start
  await FB_ROOM_REF.update({ status: 'playing', startedAt: Date.now() });
}

// ── SYNC PLAYER DATA TO FIREBASE ──
function syncPlayerToFirebase(){
  if(!FB_PLAYER_REF || STATE.mode !== 'multiplayer') return;
  const player = STATE.players.find(p=>p.isPlayer);
  if(!player) return;
  // Convert inv array to object for Firebase
  const invObj = {};
  player.inv.forEach((item, i) => { invObj[item.id] = item; });
  FB_PLAYER_REF.update({
    assets: player.assets,
    inv: invObj
  });
}

function shareRoom(){
  const code = STATE.roomCode;
  const url = window.location.href;
  const msg = `🛒 Join me on BRAIN BAZAR!\nRoom Code: ${code}\nOpen the app and enter this code to join.\n${url}`;
  if(navigator.share){ navigator.share({title:'Brain Bazar – Room '+code, text:msg}); }
  else { navigator.clipboard.writeText(msg).then(()=>showToast('📋 Room info copied!')); }
}

// ═══════════════════════════════════════
// LAUNCH GAME
// ═══════════════════════════════════════
function launchGame(){
  STATE.gameActive = true;
  STATE.timeLeft = 300;
  STATE.usedQIds = new Set();
  STATE.questionOpen = false;

  // Clear anything left over from the last game
  document.getElementById('hud-assets').textContent = '₹0';
  document.getElementById('my-basket').innerHTML = '<span>Nothing yet</span>';
  document.getElementById('basket-total').textContent = 'Total: ₹0';
  document.getElementById('game-timer').textContent = '5:00';
  document.getElementById('prog-fill').style.width = '100%';
  document.getElementById('timer-pill').classList.remove('danger');

  // Update header
  document.getElementById('mh-player-name').textContent = '👤 '+STATE.playerName;
  const gLabel = STATE.grades.length === 5 ? 'Std. 8–12' :
    STATE.grades.length === 1 ? `Std. ${STATE.grades[0]}` :
    `Std. ${Math.min(...STATE.grades)}–${Math.max(...STATE.grades)}`;
  document.getElementById('mh-grade-badge').textContent = gLabel;

  renderStalls();
  renderLiveLeaderboard();

  showScreen('market-screen');
  startGameTimer();
  startAI();
}

// ═══════════════════════════════════════
// RENDER STALLS
// ═══════════════════════════════════════
function renderStalls(){
  const area = document.getElementById('stalls-area');
  area.innerHTML = '';
  Object.entries(CATS).forEach(([cat, label])=>{
    const sec = document.createElement('div');
    sec.className = 'category-section';
    sec.innerHTML = `<div class="cat-heading">${label}</div><div class="stalls-row" id="row-${cat}"></div>`;
    area.appendChild(sec);

    ITEMS.filter(i=>i.cat===cat).forEach(item=>{
      const el = document.createElement('div');
      el.className = `stall ${cat}`;
      el.id = `stall-${item.id}`;
      el.innerHTML = `
        <div class="st-emoji">${item.e}</div>
        <div class="st-name">${item.n}</div>
        <div class="st-price">Value ₹${item.price}</div>
        <div class="st-diff diff-${item.d}">${item.d==='easy'?'Easy • Std 8-9':item.d==='medium'?'Medium • Std 9-10':'Hard • Std 11-12'}</div>
      `;
      el.onclick = ()=>openQ(item);
      document.getElementById(`row-${cat}`).appendChild(el);
    });
  });
}

// ═══════════════════════════════════════
// QUESTION SYSTEM — NO REPEATS
// ═══════════════════════════════════════
function pickQuestion(subject, difficulty){
  const unused = QB.filter(q => !STATE.usedQIds.has(q.id));
  const inGrade = unused.filter(q => STATE.grades.includes(q.g));
  // Best match first, then relax one rule at a time. Never leave the chosen grades
  // while there is still an unused question in them.
  const chosen = [
    inGrade.filter(q => q.s === subject && q.d === difficulty),
    inGrade.filter(q => q.s === subject),
    inGrade,
    unused
  ].find(pool => pool.length) || QB;
  const q = chosen[Math.floor(Math.random()*chosen.length)];
  STATE.usedQIds.add(q.id);
  return q;
}

function openQ(item){
  if(!STATE.gameActive) return;
  const player = STATE.players.find(p=>p.isPlayer);
  if(player.inv.find(i=>i.id===item.id)){ showToast(`You already have ${item.e} ${item.n}!`); return; }

  STATE.currentItem = item;
  const q = pickQuestion(item.s, item.d);
  STATE.currentQ = q;

  // Populate modal
  document.getElementById('q-emoji').textContent = item.e;
  document.getElementById('q-iname').textContent = item.n;
  document.getElementById('q-ivalue').textContent = `Asset Value: ₹${item.price}`;

  const sLabels = {math:'🔢 Maths',science:'🔬 Science',history:'📜 History',aptitude:'🧠 Aptitude',reasoning:'💡 Reasoning'};
  const sCls = {math:'tg-math',science:'tg-science',history:'tg-history',aptitude:'tg-aptitude',reasoning:'tg-reasoning'};
  const dCls = {easy:'tg-diff-easy',medium:'tg-diff-medium',hard:'tg-diff-hard'};
  document.getElementById('q-tags').innerHTML =
    `<span class="q-tag ${sCls[item.s]}">${sLabels[item.s]}</span>
     <span class="q-tag tg-std">Std. ${q.g}</span>
     <span class="q-tag ${dCls[item.d]}">${item.d.charAt(0).toUpperCase()+item.d.slice(1)}</span>`;

  document.getElementById('q-text').textContent = q.q;

  const opts = document.getElementById('q-opts');
  opts.innerHTML = '';
  q.o.forEach((opt,i)=>{
    const btn = document.createElement('button');
    btn.className='q-opt';
    btn.textContent = `${['A','B','C','D'][i]}. ${opt}`;
    btn.onclick=()=>handleAnswer(i,q.a,item);
    opts.appendChild(btn);
  });

  document.getElementById('q-fb').className='q-fb';
  document.getElementById('q-fb').textContent='';
  document.getElementById('q-next').className='q-next';

  document.getElementById('q-modal').classList.add('open');

  // Question timer
  STATE.qTimeLeft = 15;
  STATE.questionOpen = true;
  document.getElementById('q-ring-num').textContent = 15;
  updateRing(15,15);
  startQuestionTimer();
}

function startQuestionTimer(){
  clearInterval(STATE.qTimerInt);
  STATE.qTimerInt = setInterval(()=>{
    STATE.qTimeLeft--;
    updateRing(STATE.qTimeLeft,15);
    document.getElementById('q-ring-num').textContent = STATE.qTimeLeft;
    if(STATE.qTimeLeft<=0){ clearInterval(STATE.qTimerInt); onTimeout(STATE.currentQ.a); }
  },1000);
}

function updateRing(curr,max){
  const arc = document.getElementById('q-arc');
  const offset = 131.9*(1-curr/max);
  arc.style.strokeDashoffset = offset;
  arc.style.stroke = curr>8?'var(--saffron)':curr>4?'var(--turmeric)':'#e53935';
  document.getElementById('q-ring-num').style.color = curr>4?'var(--ink)':'#e53935';
}

function handleAnswer(chosen, correct, item){
  STATE.questionOpen = false;
  clearInterval(STATE.qTimerInt);
  const btns = document.querySelectorAll('.q-opt');
  btns.forEach(b=>b.disabled=true);
  btns[correct].classList.add('correct');
  const fb = document.getElementById('q-fb');
  if(chosen===correct){
    btns[chosen].classList.add('correct');
    fb.textContent = `✅ Correct! You purchased ${item.e} ${item.n} — ₹${item.price} added to assets!`;
    fb.className='q-fb show ok';
    addToBasket(item);
  } else {
    btns[chosen].classList.add('wrong');
    fb.textContent = `❌ Wrong! Answer: ${STATE.currentQ.o[correct]}. Item not purchased.`;
    fb.className='q-fb show fail';
  }
  document.getElementById('q-next').className='q-next show';
}

function onTimeout(correct){
  STATE.questionOpen = false;
  const btns = document.querySelectorAll('.q-opt');
  btns.forEach(b=>b.disabled=true);
  btns[correct].classList.add('correct');
  const fb = document.getElementById('q-fb');
  fb.textContent = `⏱️ Time's up! Answer was: ${STATE.currentQ.o[correct]}`;
  fb.className='q-fb show fail';
  document.getElementById('q-next').className='q-next show';
}

function closeModal(){
  clearInterval(STATE.qTimerInt);
  document.getElementById('q-modal').classList.remove('open');
  renderLiveLeaderboard();
}

function addToBasket(item){
  const player = STATE.players.find(p=>p.isPlayer);
  player.inv.push(item);
  player.assets += item.price;
  document.getElementById('hud-assets').textContent = '₹'+player.assets;

  // Mark stall
  const stall = document.getElementById(`stall-${item.id}`);
  if(stall){ stall.classList.add('purchased'); stall.onclick=null;
    stall.insertAdjacentHTML('beforeend','<div class="purchased-tick">✓</div>'); }

  // Basket
  const chips = document.getElementById('my-basket');
  if(chips.querySelector('span')) chips.innerHTML='';
  chips.insertAdjacentHTML('beforeend',`<div class="basket-chip">${item.e} ₹${item.price}</div>`);
  document.getElementById('basket-total').textContent = `Total: ₹${player.assets}`;

  // 🔥 Sync to Firebase (multiplayer only)
  syncPlayerToFirebase();
}

// ═══════════════════════════════════════
// LEADERBOARD
// ═══════════════════════════════════════
function renderLiveLeaderboard(){
  const sorted = [...STATE.players].sort((a,b)=>b.assets-a.assets);
  document.getElementById('live-lb').innerHTML = sorted.slice(0,10).map((p,i)=>{
    const rc = i===0?'r1':i===1?'r2':i===2?'r3':'rn';
    return `<div class="lb-row">
      <div class="lb-rank ${rc}">${i+1}</div>
      <div style="font-size:16px">${esc(p.e)}</div>
      <div class="lb-name ${p.isPlayer?'me':''}">${esc(p.name)}${p.isPlayer?' (You)':''}</div>
      <div class="lb-val">₹${Number(p.assets)||0}</div>
    </div>`;
  }).join('');
}

// ═══════════════════════════════════════
// AI SIMULATION
// ═══════════════════════════════════════
function startAI(){
  clearInterval(STATE.aiInterval);
  if(STATE.mode !== 'practice') return;
  STATE.aiInterval = setInterval(()=>{
    if(!STATE.gameActive) return;
    STATE.players.filter(p=>!p.isPlayer).forEach(ai=>{
      if(Math.random() < 0.07){
        const avail = ITEMS.filter(item=>!ai.inv.find(i=>i.id===item.id));
        if(!avail.length) return;
        const item = avail[Math.floor(Math.random()*avail.length)];
        if(Math.random() < ai.skill){
          ai.inv.push(item); ai.assets += item.price;
          if(Math.random()<0.25) showAINotif(`${ai.e} ${ai.name} bought ${item.e} ${item.n}!`);
          renderLiveLeaderboard();
        }
      }
    });
  },1300);
}

// ═══════════════════════════════════════
// GAME TIMER
// ═══════════════════════════════════════
function startGameTimer(){
  clearInterval(STATE.gameTimerInt);
  STATE.gameTimerInt = setInterval(()=>{
    STATE.timeLeft--;
    const m=Math.floor(STATE.timeLeft/60), s=(STATE.timeLeft%60).toString().padStart(2,'0');
    document.getElementById('game-timer').textContent = `${m}:${s}`;
    document.getElementById('prog-fill').style.width=(STATE.timeLeft/300*100)+'%';
    if(STATE.timeLeft<=30) document.getElementById('timer-pill').classList.add('danger');
    if(STATE.timeLeft<=0) endGame();
  },1000);
}

// ═══════════════════════════════════════
// END GAME
// ═══════════════════════════════════════
function endGame(){
  STATE.gameActive = false;
  clearInterval(STATE.gameTimerInt);
  clearInterval(STATE.aiInterval);
  clearInterval(STATE.qTimerInt);
  document.getElementById('q-modal').classList.remove('open');

  // Sync final score to Firebase
  syncPlayerToFirebase();
  if(STATE.mode==='multiplayer' && STATE.isHost && FB_ROOM_REF){
    FB_ROOM_REF.update({status:'finished'});
  }

  const sorted = [...STATE.players].sort((a,b)=>b.assets-a.assets);
  const pRank = sorted.findIndex(p=>p.isPlayer)+1;
  buildResults(sorted, pRank);

  setTimeout(()=>showScreen('results-screen'),600);
}

function buildResults(sorted, pRank){
  // Podium
  const podium = document.getElementById('podium');
  const vis = [sorted[1],sorted[0],sorted[2]];
  const pcls = ['ps2','ps1','ps3'];
  const pnum = ['2','1','3'];
  podium.innerHTML = vis.map((p,i)=> p ? `
    <div class="p-slot ${pcls[i]}">
      <div class="p-av">${esc(p.e)}</div>
      <div class="p-name ${p.isPlayer?'me':''}">${esc(p.name)}</div>
      <div class="p-assets">₹${Number(p.assets)||0}</div>
      <div class="p-block">${pnum[i]}</div>
    </div>` : '').join('');

  // Badge
  const badge = document.getElementById('rank-badge');
  const player = STATE.players.find(p=>p.isPlayer);
  badge.innerHTML = pRank===1
    ? `<div class="rb-win">🥇 CHAMPION! Top of Brain Bazar!</div>`
    : pRank<=3
    ? `<div class="rb-win">🏅 #${pRank} Place — ₹${player.assets} in assets!</div>`
    : `<div class="rb-lose">You finished #${pRank} with ₹${player.assets} in assets. Keep practising!</div>`;

  // Full LB
  document.getElementById('final-lb').innerHTML = sorted.map((p,i)=>`
    <div class="flb-row ${p.isPlayer?'me':''}">
      <div class="flb-rank">#${i+1}</div>
      <div class="flb-av">${esc(p.e)}</div>
      <div class="flb-name">${esc(p.name)}${p.isPlayer?' 👈 YOU':''}</div>
      <div class="flb-cnt">${p.inv.length} items</div>
      <div class="flb-val">₹${Number(p.assets)||0}</div>
    </div>`).join('');
}

// ═══════════════════════════════════════
// EXIT MODAL
// ═══════════════════════════════════════
function openExitModal(){
  const player = STATE.players.find(p=>p.isPlayer);
  const assets = player ? player.assets : 0;
  const items = player ? player.inv.length : 0;
  const m = Math.floor(STATE.timeLeft/60);
  const s = (STATE.timeLeft%60).toString().padStart(2,'0');

  document.getElementById('ex-assets').textContent = '₹'+assets;
  document.getElementById('ex-items').textContent = items;
  document.getElementById('ex-time').textContent = `${m}:${s}`;
  document.getElementById('exit-modal').classList.add('open');

  // Pause timers while dialog is open
  clearInterval(STATE.gameTimerInt);
  clearInterval(STATE.qTimerInt);
  clearInterval(STATE.aiInterval);
}

function closeExitModal(){
  document.getElementById('exit-modal').classList.remove('open');
  // Resume timers
  if(STATE.gameActive){
    startGameTimer();
    startAI();
    if(STATE.questionOpen) startQuestionTimer();
  }
}

function confirmExit(){
  document.getElementById('exit-modal').classList.remove('open');
  resetAll();
}

// ═══════════════════════════════════════
// RESET
// ═══════════════════════════════════════
function resetAll(){
  clearInterval(STATE.gameTimerInt);
  clearInterval(STATE.aiInterval);
  clearInterval(STATE.qTimerInt);
  document.getElementById('q-modal').classList.remove('open');
  // Detach Firebase listeners
  detachAllListeners();
  // Mark room as finished if host
  if(STATE.mode==='multiplayer' && STATE.isHost && FB_ROOM_REF){
    FB_ROOM_REF.update({status:'finished'});
  }
  FB_ROOM_REF = null;
  FB_PLAYER_REF = null;
  STATE = {...STATE, players:[], usedQIds:new Set(), gameActive:false, questionOpen:false, timeLeft:300, playerId:'', isHost:false};
  // Reset grade buttons
  document.querySelectorAll('.grade-btn').forEach(b=>b.classList.remove('selected'));
  document.getElementById('inp-name').value='';
  document.getElementById('inp-room').value='';
  document.getElementById('inp-join').value='';
  showScreen('title-screen');
}

// ═══════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════
// Player names come from other people in multiplayer, so escape them
// before they go into any HTML string.
function esc(value){
  return String(value ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showAINotif(msg){
  document.querySelectorAll('.ai-notif').forEach(n=>n.remove());
  const d=document.createElement('div');d.className='ai-notif';d.textContent=msg;
  document.body.appendChild(d);setTimeout(()=>d.remove(),3200);
}

function showToast(msg){
  document.querySelectorAll('.toast').forEach(t=>t.remove());
  const d=document.createElement('div');d.className='toast';d.textContent=msg;
  document.body.appendChild(d);setTimeout(()=>d.remove(),2400);
}

// Enter key
document.getElementById('inp-name').addEventListener('keydown',e=>{ if(e.key==='Enter') proceedFromSetup(); });
