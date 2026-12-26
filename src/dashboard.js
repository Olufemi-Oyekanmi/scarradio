export const page = String.raw`<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Audience | The Scar Radio</title><link rel="icon" href="/imagestemplate/scar-icon.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Khand:wght@500;600&family=Open+Sans:wght@400;600&display=swap">
<style>
:root{color-scheme:dark;--bg:#030303;--card:#141010;--ink:#f7f2f1;--soft:#b3a5a3;--line:#302424;--brand:#890901;--bar:#d9382a;--glow:#fc8811}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 'Open Sans',system-ui,sans-serif}
.wrap{max-width:1160px;margin:auto;padding:0 20px}
header{border-bottom:4px solid var(--brand)}header .wrap{display:flex;align-items:center;gap:16px;padding-top:12px;padding-bottom:12px}
header img{width:72px;height:72px}h1,h2,.fig b{font-family:Khand,'Open Sans',sans-serif;font-weight:600}h1{font-size:32px;line-height:1;margin:0}
header a{margin-left:auto;color:var(--ink);text-underline-offset:4px}
.bar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:20px 0}
.seg{display:flex;border:1px solid var(--line);border-radius:6px;overflow:hidden}button{font:inherit;color:var(--soft);background:var(--card);border:0;padding:9px 16px;cursor:pointer}
.seg button+button{border-left:1px solid var(--line)}button:hover{color:var(--ink)}.seg button[aria-pressed=true]{background:var(--brand);color:#fff;font-weight:600}
:focus-visible{outline:2px solid var(--glow);outline-offset:-2px}.soft{color:var(--soft);font-size:13px}#refresh{border:1px solid var(--line);border-radius:6px;margin-left:12px}
.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:20px;margin-bottom:16px;min-width:0}h2{font-size:21px;line-height:1.2;margin:0 0 14px}
.figs{display:grid;grid-template-columns:1.3fr 1fr 1fr 1.4fr;padding:0}.fig{padding:18px 20px;min-width:0}.fig+.fig{border-left:1px solid var(--line)}
.fig b{display:block;font-size:44px;line-height:1.1;overflow-wrap:anywhere}.fig b.word{font-size:30px;line-height:1.6}
.lists{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px;margin-bottom:16px}.lists .card{margin:0;grid-column:span 2}.lists .card:nth-child(-n+2){grid-column:span 3}
#chart{position:relative}svg{display:block;width:100%;height:240px}svg text{fill:var(--soft);font-size:12px}
#tip{position:absolute;pointer-events:none;background:#fff;color:#191919;border-radius:6px;padding:6px 10px;font-size:13px;white-space:nowrap;transform:translateX(-50%);top:0}
.row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;margin-bottom:12px}.row span:first-child{overflow-wrap:anywhere}.row span+span{font-variant-numeric:tabular-nums}
.row i{grid-column:1/-1;height:6px;border-radius:0 4px 4px 0;background:var(--bar);min-width:2px}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;padding:10px 20px 10px 0;border-top:1px solid var(--line);white-space:nowrap}th{color:var(--soft);font-weight:400;border:0}
details{margin-top:14px}summary{cursor:pointer;color:var(--soft)}footer{padding:4px 0 40px;max-width:75ch}
@media(max-width:820px){.figs{grid-template-columns:1fr 1fr}.fig:nth-child(3){border-left:0}.fig:nth-child(n+3){border-top:1px solid var(--line)}.lists .card:nth-child(n){grid-column:1/-1}}
@media(max-width:480px){.wrap{padding-left:14px;padding-right:14px}header img{width:56px;height:56px}h1{font-size:26px}.fig b{font-size:36px}.fig b.word{font-size:24px}.seg{width:100%}.seg button{flex:1;padding:9px 4px}#refresh{margin-left:8px}}
</style></head><body>
<header><div class="wrap"><img src="/imagestemplate/scar-icon.png" alt=""><h1>The Scar Radio audience</h1><a href="/">View site</a></div></header>
<main class="wrap">
<div class="bar"><div class="seg" id="days" role="group" aria-label="Period"><button data-d="7" aria-pressed="false">7 days</button><button data-d="30" aria-pressed="true">30 days</button><button data-d="90" aria-pressed="false">90 days</button><button data-d="365" aria-pressed="false">12 months</button></div><div><span id="msg" role="status" class="soft">Loading…</span><button id="refresh">Refresh</button></div></div>
<div id="out" hidden>
<section class="card figs" aria-label="Summary"><div class="fig"><span class="soft">Page views</span><b id="views"></b></div><div class="fig"><span class="soft">Daily visitors, added up</span><b id="visitors"></b></div><div class="fig"><span class="soft">Page views today</span><b id="today"></b></div><div class="fig"><span class="soft">Top country</span><b id="topc" class="word"></b></div></section>
<section class="card"><h2>Page views per day</h2><div id="chart"></div><details><summary>Show as a table</summary><div class="scroll" id="daily"></div></details></section>
<div class="lists" id="lists"></div>
<section class="card"><h2>Latest visits</h2><div class="scroll" id="recent"></div></section>
<footer class="soft">Someone who visits on two days counts as two daily visitors. Days run on UTC. City is an estimate and can be wrong for mobile and VPN users.</footer>
</div></main>
<script>
const $=id=>document.getElementById(id),n=v=>v.toLocaleString('en-GB');
const names=new Intl.DisplayNames(['en-GB'],{type:'region'});
const country=c=>{if(!c||c==='XX')return'Unknown';if(c==='T1')return'Tor network';try{return names.of(c)}catch{return c}};
const place=r=>[r.city,r.region!==r.city&&r.region,country(r.country)].filter(Boolean).join(', ');
const day=d=>new Date(d+'T00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
const el=(t,text,cls)=>{const e=document.createElement(t);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const sv=(t,a,text)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);if(text!=null)e.textContent=text;return e};
function table(heads,rows){const t=el('table'),h=el('tr');heads.forEach(x=>h.append(el('th',x)));t.append(h);rows.forEach(r=>{const tr=el('tr');r.forEach(c=>tr.append(el('td',c)));t.append(tr)});return t}
function list(title,rows,label){const c=el('section',null,'card');c.append(el('h2',title));if(!rows.length)c.append(el('p','Nothing yet','soft'));const max=Math.max(...rows.map(r=>r.views));
rows.forEach(r=>{const d=el('div',null,'row'),b=el('i');b.style.width=r.views/max*100+'%';d.append(el('span',label(r)),el('span',n(r.views)),b);c.append(d)});return c}
let last,period=30,turn=0;
function draw(s){const box=$('chart');box.replaceChildren();const W=box.clientWidth,H=240,L=44,B=24,T=12,w=(W-L)/s.length;
const top=Math.max(4,...s.map(d=>d.views)),raw=top/4,p=10**Math.floor(Math.log10(raw)),step=Math.max(1,[1,2,5,10].find(m=>m*p>=raw)*p),max=Math.ceil(top/step)*step;
const y=v=>T+(H-T-B)*(1-v/max),g=sv('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Page views per day'});
for(let v=0;v<=max;v+=step){g.append(sv('line',{x1:L,x2:W,y1:y(v),y2:y(v),stroke:'var(--line)'}),sv('text',{x:L-8,y:y(v)+4,'text-anchor':'end'},n(v)))}
const every=Math.ceil(s.length/Math.max(2,Math.floor((W-L)/80))),tip=el('div');tip.id='tip';tip.hidden=true;
s.forEach((d,i)=>{const bw=Math.min(24,Math.max(1,w-(w>4?2:0))),x=L+i*w+(w-bw)/2,h=y(0)-y(d.views),r=Math.min(4,bw/2,h);
if(h>0)g.append(sv('path',{fill:'var(--bar)',d:'M'+x+' '+y(0)+'v'+(-(h-r))+'q0 '+-r+' '+r+' '+-r+'h'+(bw-2*r)+'q'+r+' 0 '+r+' '+r+'v'+(h-r)+'z'}));
if(i%every===0)g.append(sv('text',{x:L+i*w+w/2,y:H-6,'text-anchor':i?'middle':'start'},day(d.day)));
const hit=sv('rect',{x:L+i*w,y:0,width:w,height:H-B,fill:'transparent'});hit.onpointerenter=()=>{tip.textContent=day(d.day)+': '+n(d.views)+' views, '+n(d.visitors)+' visitors';tip.hidden=false;tip.style.left=Math.min(W-110,Math.max(110,L+i*w+w/2))+'px'};g.append(hit)});
g.onpointerleave=()=>tip.hidden=true;box.append(g,tip)}
async function load(){const me=++turn;$('msg').textContent='Loading…';try{const res=await fetch('/metrics/data?days='+period);if(!res.ok)throw 0;const d=await res.json();if(me!==turn)return;last=d;
$('out').hidden=false;$('msg').textContent='Updated '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});const sum=k=>d.series.reduce((a,b)=>a+b[k],0);$('views').textContent=n(sum('views'));$('visitors').textContent=n(sum('visitors'));
$('today').textContent=n(d.series[d.series.length-1].views);$('topc').textContent=d.countries.length?country(d.countries[0].country):'None yet';draw(d.series);$('daily').replaceChildren(table(['Day','Page views','Visitors'],[...d.series].reverse().map(r=>[day(r.day),n(r.views),n(r.visitors)])));
$('lists').replaceChildren(list('Countries',d.countries,r=>country(r.country)),list('Cities (estimated)',d.cities,place),list('Pages',d.pages,r=>r.path),list('Came from',d.referrers,r=>r.referrer||'Direct or unknown'),list('Devices',d.devices,r=>r.device));
$('recent').replaceChildren(table(['When','Where','Page','Came from','Device'],d.recent.map(r=>[new Date(r.ts).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),place(r),r.path,r.referrer||'Direct or unknown',r.device])))}
catch{if(me===turn)$('msg').textContent='Could not load the numbers. Refresh the page to log in again.'}}
$('days').onclick=e=>{const b=e.target.closest('button');if(!b)return;period=+b.dataset.d;for(const x of $('days').children)x.setAttribute('aria-pressed',x===b);load()};$('refresh').onclick=load;addEventListener('resize',()=>last&&draw(last.series));load();
</script></body></html>`;
