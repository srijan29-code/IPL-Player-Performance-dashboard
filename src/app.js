import './styles.css';

const teams = [
  { name:'Mumbai Indians', short:'MI', titles:5, venue:'Wankhede Stadium', color:'#1d4d8f', founded:2008, image:'https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?auto=format&fit=crop&w=800&q=80' },
  { name:'Chennai Super Kings', short:'CSK', titles:5, venue:'M. A. Chidambaram Stadium', color:'#f5c542', founded:2008, image:'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=800&q=80' },
  { name:'Royal Challengers Bengaluru', short:'RCB', titles:1, venue:'M. Chinnaswamy Stadium', color:'#c71f36', founded:2008, image:'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=800&q=80' },
  { name:'Kolkata Knight Riders', short:'KKR', titles:3, venue:'Eden Gardens', color:'#493b79', founded:2008, image:'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80' },
  { name:'Rajasthan Royals', short:'RR', titles:1, venue:'Sawai Mansingh Stadium', color:'#ea4b8b', founded:2008, image:'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=800&q=80' },
  { name:'Sunrisers Hyderabad', short:'SRH', titles:1, venue:'Rajiv Gandhi Stadium', color:'#f58a1f', founded:2012, image:'https://images.unsplash.com/photo-1629266636361-dbc9c3dfb222?auto=format&fit=crop&w=800&q=80' },
  { name:'Delhi Capitals', short:'DC', titles:0, venue:'Arun Jaitley Stadium', color:'#174a91', founded:2008, image:'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&w=800&q=80' },
  { name:'Punjab Kings', short:'PBKS', titles:0, venue:'Maharaja Yadavindra Singh Stadium', color:'#ed1b24', founded:2008, image:'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80' },
  { name:'Gujarat Titans', short:'GT', titles:1, venue:'Narendra Modi Stadium', color:'#0a2f51', founded:2022, image:'https://images.unsplash.com/photo-1555597408-26bc8e548a46?auto=format&fit=crop&w=800&q=80' },
  { name:'Lucknow Super Giants', short:'LSG', titles:0, venue:'Ekana Cricket Stadium', color:'#00a1a6', founded:2022, image:'https://images.unsplash.com/photo-1628891431757-6b9ad9c8ed07?auto=format&fit=crop&w=800&q=80' }
];

const players = [
  {name:'Virat Kohli',role:'Batter',team:'RCB',nationality:'India',runs:8661,img:'https://images.unsplash.com/photo-1627935257346-6a2e11d0db58?auto=format&fit=crop&w=700&q=82'},
  {name:'Rohit Sharma',role:'Batter',team:'MI',nationality:'India',runs:6630,img:'https://images.unsplash.com/photo-1593766827228-918b83eeb6eb?auto=format&fit=crop&w=700&q=82'},
  {name:'MS Dhoni',role:'Wicketkeeper',team:'CSK',nationality:'India',runs:5243,img:'https://images.unsplash.com/photo-1562077772-3bd90403f7f0?auto=format&fit=crop&w=700&q=82'},
  {name:'Shubman Gill',role:'Batter',team:'GT',nationality:'India',runs:3210,img:'https://images.unsplash.com/photo-1628269792058-c6f021044f4c?auto=format&fit=crop&w=700&q=82'},
  {name:'Jasprit Bumrah',role:'Bowler',team:'MI',nationality:'India',runs:0,img:'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=700&q=82'},
  {name:'Andre Russell',role:'All-rounder',team:'KKR',nationality:'West Indies',runs:2488,img:'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=82'}
];

const matches = [
  {date:'18 Apr 2026',venue:'Wankhede Stadium',a:'MI',b:'CSK',result:'Mumbai Indians won by 12 runs',status:'Completed'},
  {date:'19 Apr 2026',venue:'M. Chinnaswamy',a:'RCB',b:'SRH',result:'Match starts 19:30',status:'Upcoming'},
  {date:'20 Apr 2026',venue:'Eden Gardens',a:'KKR',b:'RR',result:'Match starts 19:30',status:'Upcoming'},
];

const nav = [
  ['Discover','discover'],['Teams','teams'],['Players','players'],['Matches','matches'],
  ['Rivalries','rivalries'],['Records','records'],['Legends','legends']
];

function logo(){ return `<a class="brand" href="#discover" aria-label="Boundary home"><span class="brand-mark"></span><span>BOUNDARY</span></a>`; }
function shell(){ return `<header class="topbar">${logo()}
  <nav class="nav">${nav.map(([n,id])=>`<a href="#${id}">${n}</a>`).join('')}</nav>
  <div class="nav-tools"><button class="icon-btn" id="searchBtn" aria-label="Search">⌕</button><select class="season-select" id="seasonSelect" aria-label="Season"><option>IPL 2026</option><option>IPL 2025</option><option>IPL 2024</option><option>IPL 2023</option></select><button class="icon-btn menu-btn" id="menuBtn" aria-label="Menu">☰</button></div>
</header><nav class="mobile-nav" id="mobileNav">${nav.map(([n,id])=>`<a href="#${id}">${n}</a>`).join('')}</nav>`;
}

function hero(){
  return `<section class="hero" id="discover"><div class="hero-inner shell"><div class="hero-copy"><div class="eyebrow">The IPL Universe · 2026</div><h1>The IPL. Every story. Every season.</h1><p>Explore the franchises, players, rivalries and unforgettable moments that make the Indian Premier League.</p><div class="hero-actions"><a class="btn btn-primary" href="#teams">Explore the Universe →</a><a class="btn btn-ghost" href="#teams">Discover teams</a></div></div><div class="hero-match"><small>Featured final · 2025</small><strong>RCB 190/9<br>vs PBKS 184/7</strong><span class="eyebrow">Royal Challengers Bengaluru</span></div></div></section>`;
}

let teamIndex = 0;
function franchiseFeature(){
  const t=teams[teamIndex];
  return `<section class="feature-layout" id="teams"><div class="feature-copy"><div><div class="eyebrow">Featured franchise / ${t.short}</div><h2>${t.name}</h2><p style="line-height:1.7;max-width:480px">Founded in ${t.founded}, ${t.name} call ${t.venue} home and have shaped the tournament through ${t.titles} championship ${t.titles===1?'title':'titles'}.</p></div><div class="feature-meta"><div><small>Championships</small><strong class="serif" style="font-size:32px">${t.titles}</strong></div><div><small>Home venue</small><strong>${t.venue}</strong></div></div></div><div class="feature-image" style="background-image:linear-gradient(transparent,rgba(10,20,17,.15)),url('${t.image}')"><div class="franchise-switcher"><button id="prevTeam" aria-label="Previous team">←</button><button id="nextTeam" aria-label="Next team">→</button></div></div></section>`;
}

function playersSection(){
  return `<section class="section" id="players"><div class="shell"><div class="section-head"><div><div class="eyebrow">Player gallery</div><h2>The names behind the numbers.</h2></div><a class="text-link" href="#playersTable">View complete directory</a></div><div class="directory"><aside class="filters"><div class="filter-block"><label for="playerSearch">Search</label><input id="playerSearch" placeholder="Player name"></div><div class="filter-block"><label for="roleFilter">Role</label><select id="roleFilter"><option value="All">All roles</option><option>Batter</option><option>Bowler</option><option>All-rounder</option><option>Wicketkeeper</option></select></div><div class="filter-block"><label for="teamFilter">Team</label><select id="teamFilter"><option value="All">All teams</option>${teams.map(t=>`<option>${t.short}</option>`).join('')}</select></div></aside><div><div class="directory-grid" id="playerGrid">${playerCards(players)}</div><div class="table-wrap" id="playersTable" style="margin-top:24px"><table><thead><tr><th>Player</th><th>Role</th><th>Team</th><th>Career runs</th></tr></thead><tbody>${players.map(p=>`<tr><td><strong>${p.name}</strong></td><td>${p.role}</td><td>${p.team}</td><td>${p.runs.toLocaleString()}</td></tr>`).join('')}</tbody></table></div></div></div></div></section>`;
}
function playerCards(list){
  return list.map(p=>`<article class="player-card"><img src="${p.img}" alt="${p.name}" loading="lazy"><small>${p.team} · ${p.role}</small><h3>${p.name}</h3><span>${p.runs ? p.runs.toLocaleString()+' career runs' : 'Strike bowler'}</span></article>`).join('');
}

function matchesSection(){
  return `<section class="section section-sand" id="matches"><div class="shell"><div class="section-head"><div><div class="eyebrow">Match explorer</div><h2>On the field.</h2></div><select class="season-select" id="matchStatus"><option>All matches</option><option>Upcoming</option><option>Completed</option></select></div><div class="tabs"><button class="tab active" data-status="All">All matches</button><button class="tab" data-status="Upcoming">Upcoming</button><button class="tab" data-status="Completed">Completed</button></div><div class="match-grid" id="matchGrid">${matchCards(matches)}</div></div></section>`;
}
function matchCards(list){
  return list.map(m=>`<article class="match-card"><small>${m.status} · ${m.date}</small><div class="teams"><span>${m.a}</span><span>${m.b}</span></div><div class="result">${m.result}</div><p>${m.venue}</p></article>`).join('');
}

function rivalrySection(){
  return `<section id="rivalries"><div class="rivalry-hero shell"><div class="team-name">Mumbai<br>Indians</div><div class="versus">Vs · 38 meetings</div><div class="team-name">Chennai<br>Super Kings</div></div><div class="section section-green"><div class="shell"><div class="section-head"><div><div class="eyebrow">Rivalry room</div><h2>El Clásico of the IPL.</h2></div><a class="text-link" href="#matchTimeline">Explore timeline</a></div><div class="stats-line" style="border-color:rgba(255,255,255,.25)"><div class="stat"><span class="label">MI wins</span><span class="value">20</span></div><div class="stat"><span class="label">CSK wins</span><span class="value">18</span></div><div class="stat"><span class="label">No result</span><span class="value">—</span></div><div class="stat"><span class="label">Highest score</span><span class="value">219</span></div><div class="stat"><span class="label">Lowest score</span><span class="value">97</span></div></div></div></div></section>`;
}

function recordsSection(){
  return `<section class="section" id="records"><div class="shell"><div class="section-head"><div><div class="eyebrow">Record book</div><h2>Numbers set in stone.</h2></div></div><div class="records-layout"><aside class="filters"><div class="filter-block"><label>Category</label><select id="recordCategory"><option>Batting</option><option>Bowling</option><option>Fielding</option><option>Team records</option></select></div><div class="filter-block"><label>Season</label><select><option>All seasons</option><option>IPL 2025</option><option>IPL 2024</option><option>IPL 2023</option></select></div></aside><div class="record-list" id="recordList">${recordItems('Batting')}</div></div></div></section>`;
}
function recordItems(category){
  const data = category==='Bowling'?[
    ['Most wickets','225','Yuzvendra Chahal'],['Best average','12.50','Alzarri Joseph'],['Best economy','6.09','Sunil Narine'],['Best strike rate','12.91','Yuzvendra Chahal']
  ]:category==='Fielding'?[
    ['Most catches','142','Virat Kohli'],['Most stumpings','39','MS Dhoni'],['Most dismissals','190','MS Dhoni'],['Season catches','23','Faf du Plessis']
  ]:category==='Team records'?[
    ['Highest total','287/3','SRH'],['Lowest total','49','RCB'],['Biggest win','146 runs','MI'],['Highest chase','262/2','PBKS']
  ]:[
    ['Most runs','8661','Virat Kohli'],['Highest score','175*','Chris Gayle'],['Most centuries','9','Virat Kohli'],['Most sixes','357','Chris Gayle']
  ];
  return data.map(r=>`<div class="record-item"><span>${r[0]}</span><strong>${r[1]}</strong><small>${r[2]}</small></div>`).join('');
}

function labAndVenues(){
  return `<section class="section section-sand" id="lab"><div class="shell"><div class="section-head"><div><div class="eyebrow">The cricket lab</div><h2>Read the shape of the game.</h2></div><select class="season-select"><option>IPL 2025</option><option>IPL 2024</option></select></div><div class="lab-layout"><div><h3 class="serif">Run rate by phase</h3><div class="chart"><div class="chart-bars">${[42,68,54,82,76,64,91,58,74,88].map(h=>`<div class="chart-bar" style="height:${h}%"></div>`).join('')}</div><div class="chart-labels"><span>1–3</span><span>4–6</span><span>7–10</span><span>11–15</span><span>16–20</span></div></div></div><div><h3 class="serif">Sixes: 2025 season leaders</h3><div class="table-wrap"><table><thead><tr><th>Rank</th><th>Player</th><th>Sixes</th></tr></thead><tbody><tr><td>1</td><td><strong>N. Pooran</strong></td><td>40</td></tr><tr><td>2</td><td><strong>S. Yadav</strong></td><td>38</td></tr><tr><td>3</td><td><strong>V. Kohli</strong></td><td>32</td></tr><tr><td>4</td><td><strong>S. Gill</strong></td><td>30</td></tr></tbody></table></div></div></div></div></section>
  <section class="section" id="venues"><div class="shell"><div class="section-head"><div><div class="eyebrow">Venue explorer</div><h2>Where the stories unfold.</h2></div></div><div class="venue-grid">${[['Wankhede','Mumbai','33,108'],['M. Chinnaswamy','Bengaluru','40,000'],['Eden Gardens','Kolkata','68,000'],['Narendra Modi','Ahmedabad','132,000']].map(v=>`<article class="venue-card"><small>${v[1]}</small><h3>${v[0]}</h3><span>Capacity · ${v[2]}</span></article>`).join('')}</div></div></section>`;
}

function legendsAndStories(){
  return `<section class="section" id="legends"><div class="shell"><div class="section-head"><div><div class="eyebrow">The legacy collection</div><h2>The players who built the IPL.</h2></div></div><div class="legacy-grid">${[
    ['MS Dhoni','India · 2008–present','https://images.unsplash.com/photo-1562077772-3bd90403f7f0?auto=format&fit=crop&w=800&q=82'],
    ['Virat Kohli','India · 2008–present','https://images.unsplash.com/photo-1627935257346-6a2e11d0db58?auto=format&fit=crop&w=700&q=82'],
    ['Rohit Sharma','India · 2008–present','https://images.unsplash.com/photo-1593766827228-918b83eeb6eb?auto=format&fit=crop&w=700&q=82'],
    ['AB de Villiers','South Africa · 2008–2021','https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=82']
  ].map(l=>`<article class="legacy-card"><img src="${l[2]}" alt="${l[0]}" loading="lazy"><div><h3>${l[0]}</h3><p>${l[1]}</p></div></article>`).join('')}</div></div></section>
  <section class="section section-green"><div class="shell"><div class="section-head"><div><div class="eyebrow">From the boundary</div><h2>Latest cricket stories.</h2></div><span class="text-link">Editorial archive</span></div><div class="story-grid"><article class="story" style="background-image:url('https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=82')"><small>Analysis</small><h3>The evolution of IPL batting</h3></article><article class="story" style="background-image:url('https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?auto=format&fit=crop&w=700&q=82')"><small>Franchises</small><h3>How rivalries became the soul of the league</h3></article><article class="story" style="background-image:url('https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=700&q=82')"><small>Bowling</small><h3>The changing nature of T20 bowling</h3></article></div></div></section>`;
}

function footer(){
  return `<footer class="footer"><div class="shell"><div class="footer-grid"><div><div class="brand"><span class="brand-mark" style="border-color:white"></span><span>BOUNDARY</span></div><p style="max-width:310px;color:rgba(255,255,255,.65);line-height:1.7">A digital universe for the people, places and moments that define the Indian Premier League.</p></div><div><h4>Explore</h4><a href="#teams">Franchises</a><a href="#players">Players</a><a href="#matches">Matches</a></div><div><h4>Discover</h4><a href="#rivalries">Rivalries</a><a href="#records">Records</a><a href="#lab">Cricket lab</a></div><div><h4>Archive</h4><a href="#legends">Legends</a><a href="#venues">Venues</a><a href="#discover">Seasons</a></div></div><div class="footer-bottom"><span>© 2026 BOUNDARY</span><span>Historical demonstration data · Sources: IPL / ESPNcricinfo / Cricbuzz</span></div></div></footer>`;
}

function searchOverlay(){
  return `<div class="search-overlay" id="searchOverlay"><button class="search-close" id="searchClose" aria-label="Close search">×</button><div class="shell"><div class="eyebrow">Global search</div><div class="search-box"><input id="globalSearch" placeholder="Search the IPL universe…" autocomplete="off"></div><div class="search-results" id="searchResults"></div></div></div>`;
}

document.querySelector('#app').innerHTML = shell()+hero()+`<section class="section section-sand"><div class="shell"><div class="section-head"><div><div class="eyebrow">The IPL in numbers</div><h2>An expanding universe.</h2></div></div><div class="stats-line"><div class="stat stat-feature"><span class="label">Seasons</span><span class="value">18</span></div><div class="stat"><span class="label">Franchises</span><span class="value">10</span></div><div class="stat"><span class="label">Matches</span><span class="value">1,100+</span></div><div class="stat"><span class="label">Runs</span><span class="value">—</span></div><div class="stat"><span class="label">Wickets</span><span class="value">—</span></div><div class="stat"><span class="label">Highest score</span><span class="value">287</span></div></div></div></section>`+franchiseFeature()+legendsAndStories().split('<section class="section" id="legends">')[0]+playersSection()+rivalrySection()+matchesSection()+`<section class="section" id="seasons"><div class="shell"><div class="section-head"><div><div class="eyebrow">Season journey · 2025</div><h2>A season in motion.</h2></div></div><div class="table-wrap"><table><thead><tr><th>Position</th><th>Team</th><th>Played</th><th>Won</th><th>NRR</th><th>Points</th></tr></thead><tbody>${[['1','PBKS',14,9,'+0.372',19],['2','RCB',14,9,'+0.301',19],['3','GT',14,9,'+0.254',18],['4','MI',14,8,'+1.142',16],['5','DC',14,7,'+0.011',15],['6','SRH',14,6,'-0.241',13]].map(r=>`<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</tbody></table></div></div></section>`+legendsAndStories().slice(legendsAndStories().indexOf('<section class="section" id="legends">'))+recordsSection()+labAndVenues()+footer()+searchOverlay();

function bind(){
  document.querySelector('#menuBtn')?.addEventListener('click',()=>document.querySelector('#mobileNav').classList.toggle('open'));
  document.querySelector('#searchBtn')?.addEventListener('click',()=>{document.querySelector('#searchOverlay').classList.add('open');document.querySelector('#globalSearch').focus();});
  document.querySelector('#searchClose')?.addEventListener('click',()=>document.querySelector('#searchOverlay').classList.remove('open'));
  document.querySelector('#prevTeam')?.addEventListener('click',()=>{teamIndex=(teamIndex-1+teams.length)%teams.length;document.querySelector('#teams').outerHTML=franchiseFeature();bind();});
  document.querySelector('#nextTeam')?.addEventListener('click',()=>{teamIndex=(teamIndex+1)%teams.length;document.querySelector('#teams').outerHTML=franchiseFeature();bind();});
  document.querySelector('#playerSearch')?.addEventListener('input',filterPlayers);
  document.querySelector('#roleFilter')?.addEventListener('change',filterPlayers);
  document.querySelector('#teamFilter')?.addEventListener('change',filterPlayers);
  document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');const s=b.dataset.status;document.querySelector('#matchGrid').innerHTML=matchCards(s==='All'?matches:matches.filter(m=>m.status===s));}));
  document.querySelector('#matchStatus')?.addEventListener('change',e=>{const s=e.target.value;document.querySelector('#matchGrid').innerHTML=matchCards(s==='All matches'?matches:matches.filter(m=>m.status===s));});
  document.querySelector('#recordCategory')?.addEventListener('change',e=>document.querySelector('#recordList').innerHTML=recordItems(e.target.value));
  document.querySelector('#globalSearch')?.addEventListener('input',globalSearch);
}
function filterPlayers(){
  const q=(document.querySelector('#playerSearch')?.value||'').toLowerCase();
  const role=document.querySelector('#roleFilter')?.value||'All';
  const team=document.querySelector('#teamFilter')?.value||'All';
  const list=players.filter(p=>p.name.toLowerCase().includes(q)&&(role==='All'||p.role===role)&&(team==='All'||p.team===team));
  document.querySelector('#playerGrid').innerHTML=playerCards(list)||'<p>No players found.</p>';
}
function globalSearch(e){
  const q=e.target.value.trim().toLower();
  const items=[...teams.map(t=>({title:t.name,kind:'Franchise',target:'#teams'})),...players.map(p=>({title:p.name,kind:'Player',target:'#players'})),...matches.map(m=>({title:`${m.a} vs ${m.b}`,kind:'Match',target:'#matches'})),...['IPL 2025','IPL 2024','Wankhede Stadium','Mumbai Indians vs Chennai Super Kings'].map((title,i)=>({title,kind:i<2?'Season':i===2?'Venue':'Rivalry',target:i<2?'#seasons':i===2?'#venues':'#rivalries'}))];
  const found=q?items.filter(i=>i.title.toLowerCase().includes(q)).slice(0,8):items.slice(0,4);
  document.querySelector('#searchResults').innerHTML=found.length?found.map(i=>`<a class="search-result" href="${i.target}"><small>${i.kind}</small><h3>${i.title}</h3></a>`).join(''):'<p>No results. Try a team or player name.</p>';
}
bind();
