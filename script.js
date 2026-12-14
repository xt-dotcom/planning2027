'use strict';
const snapshot=[["1","V","Suisse","1","L","Peyrus","1","L","Etables","1","J","Peyrus","1","S","Peyrus","1","M","Pologne","1","J","Etables","1","D","Etables","1","M","Etables","1","V","Peyrus","1","L","Peyrus","1","M","Seychelles"],["2","S","Suisse","2","M","Peyrus","2","M","Etables","2","V","Peyrus","2","D","Peyrus","2","M","Pologne","2","V","Etables","2","L","Etables","2","J","Etables","2","S","Peyrus","2","M","Peyrus","2","J","Seychelles"],["3","D","Suisse","3","M","Peyrus","3","M","Etables","3","S","Peyrus","3","L","Peyrus","3","J","Peyrus","3","S","Etables","3","M","Etables","3","V","Etables","3","D","Peyrus","3","M","Peyrus","3","V","Seychelles"],["4","L","Peyrus","4","J","Peyrus","4","J","Etables","4","D","Peyrus","4","M","Peyrus","4","V","Peyrus","4","D","Etables","4","M","Etables","4","S","Etables","4","L","Peyrus","4","J","Peyrus","4","S","Seychelles"],["5","M","Peyrus","5","V","Peyrus","5","V","Etables","5","L","Etables","5","M","Etables","5","S","Peyrus","5","L","Etables","5","J","Etables","5","D","Etables","5","M","Peyrus","5","V","Peyrus","5","D","Peyrus"],["6","M","Peyrus","6","S","Garde vacances","6","S","Peyrus","6","M","Etables","6","J","Etables","6","D","Peyrus","6","M","Etables","6","V","Etables","6","L","Etables","6","M","Peyrus","6","S","Peyrus","6","L","Peyrus"],["7","J","Peyrus","7","D","Garde vacances","7","D","Peyrus","7","M","Etables","7","V","Etables","7","L","Peyrus","7","M","Etables","7","S","Etables","7","M","Etables","7","J","Peyrus","7","D","Peyrus","7","M","Peyrus"],["8","V","Peyrus","8","L","Garde vacances","8","L","Carvin","8","J","Etables","8","S","Etables","8","M","Peyrus","8","J","Etables","8","D","Etables","8","M","Etables","8","V","Peyrus","8","L","Peyrus","8","M","Peyrus"],["9","S","Peyrus","9","M","Garde vacances","9","M","Carvin","9","V","Etables","9","D","Etables","9","M","Peyrus","9","V","Etables","9","L","Etables","9","J","Etables","9","S","Peyrus","9","M","Peyrus","9","J","Peyrus"],["10","D","Peyrus","10","M","Garde vacances","10","M","Carvin","10","S","Etables","10","L","Etables","10","J","Peyrus","10","S","Etables","10","M","Etables","10","V","Etables","10","D","Peyrus","10","M","Peyrus","10","V","Peyrus"],["11","L","Carvin","11","J","Garde vacances","11","J","Carvin","11","D","Etables","11","M","Etables","11","V","Peyrus","11","D","Etables","11","M","Etables","11","S","Peyrus","11","L","Etables","11","J","Peyrus","11","S","Peyrus"],["12","M","Carvin","12","V","Garde vacances","12","V","Carvin","12","L","Etables","12","M","Etables","12","S","Croatie","12","L","Peyrus","12","J","Etables","12","D","Peyrus","12","M","Etables","12","V","Peyrus","12","D","Peyrus"],["13","M","Carvin","13","S","Garde vacances","13","S","Peyrus","13","M","Etables","13","J","Etables","13","D","Croatie","13","M","Peyrus","13","V","Etables","13","L","Peyrus","13","M","Etables","13","S","Peyrus","13","L","Etables"],["14","J","Carvin","14","D","Garde vacances","14","D","Peyrus","14","M","Etables","14","V","Etables","14","L","Croatie","14","M","Peyrus","14","S","Etables","14","M","Peyrus","14","J","Etables","14","D","Peyrus","14","M","Etables"],["15","V","Carvin","15","L","Etables","15","L","Peyrus","15","J","Etables","15","S","Etables","15","M","Croatie","15","J","Peyrus","15","D","Etables","15","M","Peyrus","15","V","Etables","15","L","Etables","15","M","Etables"],["16","S","Peyrus","16","M","Etables","16","M","Peyrus","16","V","Etables","16","D","Etables","16","M","Croatie","16","V","Peyrus","16","L","Etables","16","J","Peyrus","16","S","Peyrus","16","M","Etables","16","J","Etables"],["17","D","Peyrus","17","M","Etables","17","M","Peyrus","17","S","Peyrus","17","L","Etables","17","J","Croatie","17","S","Peyrus","17","M","Etables","17","V","Peyrus","17","D","Peyrus","17","M","Etables","17","V","Etables"],["18","L","Peyrus","18","J","Etables","18","J","Peyrus","18","D","Peyrus","18","M","Etables","18","V","Croatie","18","D","Peyrus","18","M","Etables","18","S","Peyrus","18","L","Peyrus","18","J","Etables","18","S","Peyrus"],["19","M","Peyrus","19","V","Etables","19","V","Peyrus","19","L","Peyrus","19","M","Etables","19","S","Peyrus","19","L","Peyrus","19","J","Etables","19","D","Peyrus","19","M","Peyrus","19","V","Etables","19","D","Peyrus"],["20","M","Peyrus","20","S","Peyrus","20","S","Garde vacances","20","M","Peyrus","20","J","Etables","20","D","Peyrus","20","M","Peyrus","20","V","Etables","20","L","Etables","20","M","Peyrus","20","S","Peyrus","20","L","Peyrus"],["21","J","Peyrus","21","D","Peyrus","21","D","Garde vacances","21","M","Peyrus","21","V","Etables","21","L","Peyrus","21","M","Peyrus","21","S","Etables","21","M","Etables","21","J","Peyrus","21","D","Peyrus","21","M","Peyrus"],["22","V","Peyrus","22","L","Peyrus","22","L","Garde vacances","22","J","Peyrus","22","S","Peyrus","22","M","Peyrus","22","J","Peyrus","22","D","Etables","22","M","Etables","22","V","Peyrus","22","L","Peyrus","22","M","Peyrus"],["23","S","Peyrus","23","M","Peyrus","23","M","Garde vacances","23","V","Peyrus","23","D","Peyrus","23","M","Peyrus","23","V","Peyrus","23","L","Etables","23","J","Etables","23","S","Peyrus","23","M","Peyrus","23","J","Peyrus"],["24","D","CM Val Thorens","24","M","Peyrus","24","M","Garde vacances","24","S","Sicile","24","L","Peyrus","24","J","Peyrus","24","S","Etables","24","M","Etables","24","V","Etables","24","D","Peyrus","24","M","Peyrus","24","V","Peyrus"],["25","L","CM Val Thorens","25","J","Peyrus","25","J","Garde vacances","25","D","Sicile","25","M","Peyrus","25","V","Peyrus","25","D","Etables","25","M","Etables","25","S","Etables","25","L","Etables","25","J","Seychelles","25","S","Peyrus"],["26","M","CM Val Thorens","26","V","Peyrus","26","V","Garde vacances","26","L","Sicile","26","M","Peyrus","26","S","Etables","26","L","Etables","26","J","Etables","26","D","Etables","26","M","Etables","26","V","Seychelles","26","D","Peyrus"],["27","M","CM Val Thorens","27","S","Peyrus","27","S","Peyrus","27","M","Sicile","27","J","Pologne","27","D","Etables","27","M","Etables","27","V","Etables","27","L","Etables","27","M","Etables","27","S","Seychelles","27","L","Peyrus"],["28","J","CM Val Thorens","28","D","Peyrus","28","D","Peyrus","28","M","Sicile","28","V","Pologne","28","L","Etables","28","M","Etables","28","S","Etables","28","M","Etables","28","J","Etables","28","D","Seychelles","28","M","Peyrus"],["29","V","CM Val Thorens",null,null,null,"29","L","Peyrus","29","J","Sicile","29","S","Pologne","29","M","Etables","29","J","Etables","29","D","Etables","29","M","Etables","29","V","Etables","29","L","Seychelles","29","M","Peyrus"],["30","S","CM Val Thorens",null,null,null,"30","M","Peyrus","30","V","Sicile","30","D","Pologne","30","M","Etables","30","V","Etables","30","L","Etables","30","J","Etables","30","S","Peyrus","30","M","Seychelles","30","J","Peyrus"],["31","D","Peyrus",null,null,null,"31","M","Peyrus",null,null,null,"31","L","Pologne",null,null,null,"31","S","Etables","31","M","Etables",null,null,null,"31","D","Peyrus",null,null,null,"31","V","Peyrus"]];

const months=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const cats={peyrus:['Peyrus','PE'],bretagne:['Étables','ÉT'],carvin:['Carvin','CA'],garde:['Garde vacances','GV'],voyage:['Voyage','VO']};
const normalize=s=>String(s??'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const fmt=x=>x.d+' '+months[x.m];
function parse(rows){
 const days=[];
 for(let m=0;m<12;m++)for(let d=1;d<=new Date(Date.UTC(2027,m+1,0)).getUTCDate();d++){
  const r=rows[d-1]||[], raw=String(r[3*m+2]??'').trim();
  if(Number(r[3*m])!==d||!raw||raw.startsWith('#'))throw Error('Jour manquant ou invalide : '+d+' '+months[m]);
  const k=normalize(raw);
  const c=({peyrus:'peyrus',etables:'bretagne',carvin:'carvin','garde vacances':'garde'})[k]||'voyage';
  const name=c==='voyage'?({'cm val thorens':'Club Med Val Thorens','belle-ile':'Thalasso à Belle-Île','thalasso':'Thalasso à Belle-Île'})[k]||raw:cats[c][0];
  const code=c==='voyage'?({'suisse':'CH','club med val thorens':'CM','pologne':'PL','sicile':'SI','croatie':'CR','seychelles':'SE','thalasso a belle-ile':'BI'})[normalize(name)]||name.slice(0,2).toUpperCase():cats[c][1];
  days.push({m,d,c,name,code,date:new Date(Date.UTC(2027,m,d))});
 } if(days.length!==365)throw Error('Total incorrect');return days;
}
function periods(days){const result=[];for(const x of days){const p=result.at(-1);if(p&&p.start.c===x.c&&normalize(p.start.name)===normalize(x.name)){p.end=x;p.n++}else result.push({start:x,end:x,n:1});}return result;}
function span(p){return p.start.m===p.end.m?(p.start.d===p.end.d?fmt(p.start):p.start.d+'–'+p.end.d+' '+months[p.start.m]):fmt(p.start)+' – '+fmt(p.end);}
let active='all';
function applyFilter(){document.querySelectorAll('.filter').forEach(b=>{const on=b.dataset.filter===active;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});document.querySelectorAll('[data-cat]').forEach(e=>e.classList.toggle('dim',active!=='all'&&e.dataset.cat!==active));}
const style=document.createElement('style');style.textContent=':root{--carvin:#edaa91;--peyrus:#8cb5eb;--bretagne:#81c9ad;--garde:#f4d477;--voyage:#c4a4e7}.carvin{background:var(--carvin)}.stats{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:900px){.stats{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:590px){.stats{grid-template-columns:repeat(2,minmax(0,1fr))}}';document.head.append(style);
const status=document.createElement('p');status.className='fine';status.setAttribute('role','status');document.querySelector('.overview').append(status);
function render(days){
 const counts=Object.fromEntries(Object.keys(cats).map(k=>[k,0]));days.forEach(x=>counts[x.c]++);
 const trips=periods(days).filter(p=>p.start.c==='voyage');
 const tripIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4z"/></svg>';
 document.querySelector('#escapades .section-head>p').textContent=trips.length+' escapades au fil de l’année.';
 document.querySelector('.trips').innerHTML=trips.map((p,i)=>{const linked=normalize(p.start.name)==='pologne';return '<article class="trip '+(linked?'featured':'')+'"><div class="trip-top">'+tripIcon+'<span>'+pad(i+1)+' / '+pad(trips.length)+'</span></div><div class="trip-date">'+escapeHTML(span(p))+'</div><h3>'+escapeHTML(p.start.name)+'</h3><p>'+p.n+' jour'+(p.n>1?'s':'')+'</p>'+(linked?'<a class="trip-link" href="https://xt-dotcom.github.io/travelpoland/" target="_blank" rel="noopener noreferrer">Découvrir le carnet de voyage <span aria-hidden="true">↗</span></a>':'')+'</article>';}).join('');
 document.querySelector('.stats').innerHTML=Object.entries(cats).map(([k,[name]])=>'<div class="stat"><i class="swatch '+k+'"></i><div><span class="stat-name">'+name+'</span><strong>'+counts[k]+' <small>jours</small></strong><span class="stat-sub">'+(counts[k]/365*100).toLocaleString('fr-FR',{maximumFractionDigits:1})+' % de l’année</span></div></div>').join('');
 document.querySelector('.sharebar').innerHTML=Object.keys(cats).filter(k=>counts[k]).map(k=>'<div class="'+k+'" style="flex:'+counts[k]+'" title="'+cats[k][0]+' : '+counts[k]+' jours"></div>').join('');
 document.querySelector('.yearstrip').innerHTML=days.map(x=>'<span class="year-day '+x.c+'" data-cat="'+x.c+'" title="'+escapeHTML(fmt(x)+' · '+x.name)+'"></span>').join('');
 document.querySelector('.legend').innerHTML='<button class="filter" data-filter="all">Tout</button>'+Object.entries(cats).map(([k,[name]])=>'<button class="filter" data-filter="'+k+'"><i class="swatch '+k+'"></i>'+name+'</button>').join('');
 for(let m=0;m<12;m++){
 const a=days.filter(x=>x.m===m),month=document.getElementById('mois-'+(m+1)),offset=(a[0].date.getUTCDay()+6)%7;
 const empty='<span class="empty" aria-hidden="true"></span>';
 month.querySelector('.days').innerHTML=[...'LMMJVSD'].map(x=>'<span class="weekday">'+x+'</span>').join('')+empty.repeat(offset)+a.map(x=>{const label=escapeHTML(fmt(x)+' · '+x.name);return '<span class="day '+x.c+([0,6].includes(x.date.getUTCDay())?' weekend':'')+'" data-cat="'+x.c+'" title="'+label+'" aria-label="'+label+'"><b>'+x.d+'</b><small>'+escapeHTML(x.code)+'</small></span>';}).join('')+empty.repeat(42-offset-a.length);
 month.querySelector('.periods').innerHTML=periods(a).map(p=>'<li data-cat="'+p.start.c+'"><i class="swatch '+p.start.c+'"></i><span class="period-date">'+pad(p.start.d)+(p.start.d!==p.end.d?'–'+pad(p.end.d):'')+'</span><span>'+escapeHTML(p.start.name)+'</span></li>').join('');
 }
 document.querySelector('.overview .fine').textContent='365 jours calendaires · Chaque journée est comptée une seule fois.';
 applyFilter();
}
document.querySelector('.legend').addEventListener('click',e=>{const b=e.target.closest('.filter');if(b){active=b.dataset.filter;applyFilter();}});
const jump=document.getElementById('jump');jump.addEventListener('change',()=>{if(jump.value)document.getElementById('mois-'+jump.value).scrollIntoView({block:'start'});jump.value='';});
document.getElementById('print').addEventListener('click',()=>window.print());
document.querySelector('.brand').lastChild.textContent=' L’ANNÉE';
document.querySelector('.version').textContent='… à confirmer. Planning évolutif · synchronisation Google Sheets';
document.querySelector('.topline>span:last-child').textContent='PLANNING ÉVOLUTIF';
document.querySelector('footer>p').textContent='Projet de planning · Dates à confirmer';
let last= snapshot;
try{const cached=JSON.parse(localStorage.getItem('planning2027-last-valid')||'null');if(cached){parse(cached.rows);last=cached.rows;}}catch{}
render(parse(last));status.textContent='Copie de secours affichée · connexion à Google Sheets en cours…';
let pending=false,seq=0;
function refresh(){
 if(pending)return;pending=true;
 const callback='planningResponse'+(++seq),node=document.createElement('script');
 let timer;
 function finish(){clearTimeout(timer);node.remove();delete window[callback];pending=false;}
 function fail(){status.textContent='Google Sheets indisponible ou tableau incomplet · dernière version valide affichée.';finish();}
 window[callback]=data=>{try{
 if(data.status!=='ok'||!data.table||!Array.isArray(data.table.rows))throw Error('Flux indisponible');
 const rows=data.table.rows.map(r=>(r.c||[]).map(c=>c?c.v:null));
 const days=parse(rows);render(days);try{localStorage.setItem('planning2027-last-valid',JSON.stringify({rows}));}catch{}
 status.textContent='Synchronisé avec Google Sheets le '+new Date().toLocaleString('fr-FR');
 finish();
 }catch{fail();}};
 node.onerror=fail;timer=setTimeout(fail,15000);
 const url=new URL('https://docs.google.com/spreadsheets/d/1SX8gjZQ1Q1nuUvWPSx5PCV3snbAp0L31-Qxmmmu6xrE/gviz/tq');
 url.search=new URLSearchParams({gid:'730972411',range:'A3:AJ33',headers:'0',tqx:'out:json;responseHandler:'+callback,cacheBust:String(Date.now())}).toString();
 node.src=url.toString();document.head.append(node);
}
refresh();setInterval(refresh,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
