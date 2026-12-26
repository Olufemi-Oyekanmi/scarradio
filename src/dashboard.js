export const page = String.raw`<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Scar Radio: visitors</title>
<style>
:root{color-scheme:light dark;--bg:#f6f6f6;--card:#fff;--ink:#191919;--soft:#666;--line:#e7e7e7;--bar:#257de0}
@media(prefers-color-scheme:dark){:root{--bg:#101010;--card:#191919;--ink:#efefef;--soft:#9c9c9c;--line:#303030;--bar:#338ced}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,sans-serif}
main{max-width:1080px;margin:auto;padding:24px 16px 48px}
header{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-bottom:16px}
h1{font-size:22px;margin:0}h2{font-size:15px;margin:0 0 12px}
select{font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:8px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.card{background:var(--card);border-radius:8px;padding:16px;margin-bottom:16px;min-width:0}
.grid .card{margin:0}.grid{margin-bottom:16px}.tile b{display:block;font-size:30px;line-height:1.2}.soft{color:var(--soft);font-size:13px}
#chart{position:relative}svg{display:block;width:100%;height:220px}svg text{fill:var(--soft);font-size:12px}
#tip{position:absolute;pointer-events:none;background:var(--ink);color:var(--card);border-radius:6px;padding:6px 10px;font-size:13px;white-space:nowrap;transform:translateX(-50%);top:0}
.row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;margin-bottom:10px}.row span:first-child{overflow-wrap:anywhere}
.row i{grid-column:1/-1;height:6px;border-radius:0 4px 4px 0;background:var(--bar);min-width:2px}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;padding:8px 12px 8px 0;border-top:1px solid var(--line);white-space:nowrap}th{color:var(--soft);font-weight:500;border:0}
details{margin-top:12px}summary{cursor:pointer;color:var(--soft)}
@media(max-width:640px){.lists{grid-template-columns:minmax(0,1fr)}}
</style></head><body><main>
<header><h1>The Scar Radio: visitors</h1><label class="soft">Period <select id="days"><option value="7">Last 7 days</option><option value="30" selected>Last 30 days</option><option value="90">Last 90 days</option><option value="365">Last 12 months</option></select></label></header>
<p id="msg" role="status" class="soft">Loading…</p>
<div id="out" hidden>
<div class="grid"><div class="card tile"><span class="soft">Page views</span><b id="views"></b></div><div class="card tile"><span class="soft">Daily visitors, added up</span><b id="visitors"></b></div></div>
<section class="card"><h2>Page views per day</h2><div id="chart"></div><details><summary>Show as a table</summary><div class="scroll" id="daily"></div></details></section>
<div class="grid lists" id="lists"></div>
<section class="card"><h2>Latest visits</h2><div class="scroll" id="recent"></div></section>
<p class="soft">Someone who visits on two days counts as two daily visitors. Days run on UTC. City is an estimate and can be wrong for mobile and VPN users.</p>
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
let last;
function draw(s){const box=$('chart');box.replaceChildren();const W=box.clientWidth,H=220,L=44,B=24,T=12,w=(W-L)/s.length;
const top=Math.max(4,...s.map(d=>d.views)),raw=top/4,p=10**Math.floor(Math.log10(raw)),step=Math.max(1,[1,2,5,10].find(m=>m*p>=raw)*p),max=Math.ceil(top/step)*step;
const y=v=>T+(H-T-B)*(1-v/max),g=sv('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Page views per day'});
for(let v=0;v<=max;v+=step){g.append(sv('line',{x1:L,x2:W,y1:y(v),y2:y(v),stroke:'var(--line)'}),sv('text',{x:L-8,y:y(v)+4,'text-anchor':'end'},n(v)))}
const every=Math.ceil(s.length/Math.max(2,Math.floor((W-L)/80))),tip=el('div');tip.id='tip';tip.hidden=true;
s.forEach((d,i)=>{const bw=Math.min(24,Math.max(1,w-(w>4?2:0))),x=L+i*w+(w-bw)/2,h=y(0)-y(d.views),r=Math.min(4,bw/2,h);
if(h>0)g.append(sv('path',{fill:'var(--bar)',d:'M'+x+' '+y(0)+'v'+(-(h-r))+'q0 '+-r+' '+r+' '+-r+'h'+(bw-2*r)+'q'+r+' 0 '+r+' '+r+'v'+(h-r)+'z'}));
if(i%every===0)g.append(sv('text',{x:L+i*w+w/2,y:H-6,'text-anchor':i?'middle':'start'},day(d.day)));
const hit=sv('rect',{x:L+i*w,y:0,width:w,height:H-B,fill:'transparent'});hit.onpointerenter=()=>{tip.textContent=day(d.day)+': '+n(d.views)+' views, '+n(d.visitors)+' visitors';tip.hidden=false;tip.style.left=Math.min(W-110,Math.max(110,L+i*w+w/2))+'px'};g.append(hit)});
g.onpointerleave=()=>tip.hidden=true;box.append(g,tip)}
async function load(){$('msg').hidden=false;$('msg').textContent='Loading…';try{const res=await fetch('/metrics/data?days='+$('days').value);if(!res.ok)throw 0;const d=last=await res.json();
$('out').hidden=false;$('msg').hidden=true;const sum=k=>d.series.reduce((a,b)=>a+b[k],0);$('views').textContent=n(sum('views'));$('visitors').textContent=n(sum('visitors'));
draw(d.series);$('daily').replaceChildren(table(['Day','Page views','Visitors'],[...d.series].reverse().map(r=>[day(r.day),n(r.views),n(r.visitors)])));
$('lists').replaceChildren(list('Countries',d.countries,r=>country(r.country)),list('Cities (estimated)',d.cities,place),list('Pages',d.pages,r=>r.path),list('Came from',d.referrers,r=>r.referrer||'Direct or unknown'),list('Devices',d.devices,r=>r.device));
$('recent').replaceChildren(table(['When','Where','Page','Came from','Device'],d.recent.map(r=>[new Date(r.ts).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),place(r),r.path,r.referrer||'Direct or unknown',r.device])))}
catch{$('msg').textContent='Could not load the numbers. Refresh the page to log in again.'}}
$('days').onchange=load;addEventListener('resize',()=>last&&draw(last.series));load();
</script></body></html>`;
