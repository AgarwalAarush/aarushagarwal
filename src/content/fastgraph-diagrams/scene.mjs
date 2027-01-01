// Source-grounded, deterministic teaching scenes. Coordinates are illustrative.
export const scene = {
  version: 2,
  sourceRevision: 'ad4392eee16734a1001e82764a13144379d931e9',
  sources: {
    pca: 'fastgraphcompute/extensions/binned_select_knn.py#L13-L39',
    shells: 'fastgraphcompute/extensions/binstepper.h#L43-L104',
    stop: 'fastgraphcompute/extensions/binned_select_knn_cuda_kernel.cu#L210-L283',
  },
  pca: {
    claim: 'An orthonormal PCA projection creates an index; full-space distances still rank candidates.',
    objects: ['original-points', 'query', 'candidate', 'principal-axis', 'projected-points', 'bins', 'full-distance', 'projected-distance'],
    beats: ['Original features', 'Find the PCA axis', 'Project into bins'],
    scope: 'Illustrative 2D to 1D projection for readability. The library uses at least two binning dimensions; the page benchmark uses 8D to 3D.',
    omissions: ['Subsampling', 'FP32 tolerances', 'CUDA execution'],
    invariant: 'Every projected pairwise distance is at most its full-space distance.',
  },
  binstepper: {
    claim: 'Visit each new shell boundary once; stop only after filling K and passing the conservative distance bound.',
    objects: ['query-bin', 'shell-0', 'shell-1', 'shell-2', 'unvisited-bins', 'top-k', 'radius', 'lower-bound'],
    beats: ['Query bin', 'First shell', 'Second shell · stop'],
    scope: 'One query in a 7 by 7 grid, bin width 1, K=4 including self. The animation follows one query; timing is illustrative, not GPU performance.',
    omissions: ['Direction constraints', 'Ragged graph offsets', 'Concurrent GPU queries'],
    invariant: 'At stop, all unvisited points are farther than the farthest retained neighbor.',
  },
};

export const pcaPoints = [
  [-2.6,0],[-2.2,.24],[-2,-.264],[-1.6,.6],[-1.1,-.96/1.1],[-.75,.18],[-.4,-.3375],
  [0,0],[.4,.3375],[.75,-.18],[1.1,.96/1.1],[1.6,-.6],[2,.264],[2.2,-.24],[2.6,0],
].map(([u,v],i) => ({id:`point-${i}`,u,v,x:.8*u-.6*v,y:.6*u+.8*v}));

export const query = {id:'q',x:3.5,y:3.5};
export const binPoints = [query,
  {id:'a',x:3.75,y:3.65},{id:'b',x:4.3,y:3.65},{id:'c',x:3.6,y:4.6},{id:'d',x:2.3,y:3.8},
  {id:'e',x:4.65,y:2.25},{id:'f',x:2.15,y:2.4},{id:'g',x:5.2,y:3.9},{id:'h',x:1.6,y:4.1},
  {id:'i',x:2.8,y:5.3},{id:'j',x:4.4,y:1.35},{id:'k',x:5.5,y:5.7},{id:'l',x:.6,y:3.2},
  {id:'m',x:6.4,y:4.1},{id:'n',x:2.4,y:.5},{id:'o',x:4.3,y:6.4},{id:'p',x:.7,y:.8},
  {id:'r',x:6.2,y:6.3},{id:'s',x:.8,y:5.2},{id:'t',x:5.9,y:.6},
];
export const distance = pt => Math.hypot(pt.x-query.x,pt.y-query.y);
export const shell = pt => Math.max(Math.abs(Math.floor(pt.x)-3),Math.abs(Math.floor(pt.y)-3));
export function binState(step) {
  const visited=binPoints.filter(pt=>shell(pt)<=step);
  const best=[...visited].sort((a,b)=>distance(a)-distance(b)).slice(0,4);
  const filled=best.length===4;
  const radius=filled?distance(best[3]):null;
  return {visited,best,filled,radius,bound:step,stop:filled && step>radius,newBins:step===0?1:8*step,visitedBins:(2*step+1)**2};
}

export const duration=12600;
export const posterTime=10800;
export const palettes={
  light:{bg:'#faf9f6',ink:'#242924',muted:'#70766e',line:'#d9ddd5',grid:'#e5e8e1',dot:'#7f897b',accent:'#b75430',tint:'#f2dfd3',teal:'#286c59',wash:'#e8eee7'},
  dark:{bg:'#20231f',ink:'#f0f2e9',muted:'#aeb7a7',line:'#475043',grid:'#363e32',dot:'#a5b19d',accent:'#e9a481',tint:'#4b3529',teal:'#9bc7ac',wash:'#2e4032'},
};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const round=x=>Number(x.toFixed(3));
// cubic-bezier(.77, 0, .175, 1), shared explanation-motion easing.
export function ease(x) {
  x=clamp(x); let lo=0,hi=1,t=x;
  const cubic=(t,a,b)=>3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*b+t*t*t;
  for(let i=0;i<16;i++){t=(lo+hi)/2;if(cubic(t,.77,.175)<x)lo=t;else hi=t;}
  return cubic(t,0,1);
}
const progress=(t,start,end)=>ease((t-start)/(end-start));
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function layout(kind,width=720) {
  const w=Math.max(260,Math.min(920,width)),narrow=w<465;
  if(kind==='pca') {
    const panelWidth=narrow?w:w/2;
    const scale=Math.min(narrow?32:49,(panelWidth-36)/6.1);
    const top=30, plotHeight=scale*3.65;
    const indexTop=narrow?top+plotHeight+51:top;
    const a={x:panelWidth/2,y:top+plotHeight/2};
    const b={x:narrow?w/2:w*.75,y:indexTop+72};
    const bottom=Math.max(top+plotHeight+33,b.y+109);
    return {w,h:Math.ceil(bottom),narrow,a,b,scale,top,plotHeight,indexTop,panelWidth};
  }
  const size=Math.min(narrow?w-32:w*.53-20,322),x=16,y=32;
  return {w,h:Math.ceil(narrow?size+255:Math.max(284,size+76)),narrow,size,x,y,cx:x+size/2,cy:y+size/2,s:size/7,rx:narrow?16:w*.56,ry:narrow?size+88:19};
}
export const cells=Array.from({length:3},(_,d)=>{
  const row=[];
  for(let x=0;x<7;x++)for(let y=0;y<7;y++)if(Math.max(Math.abs(x-3),Math.abs(y-3))===d)row.push({x,y,d,id:`cell-${x}-${y}`});
  return row;
}).flat();
// A bin is committed after its inspection interval. The highlighted bin is current.
export function searchState(time) {
  const completed=time<650?0:time<1050?1:time<3850?1+Math.floor((time-1050)/350):time<4550?9:time<8390?9+Math.floor((time-4550)/240):25;
  const visited=cells.slice(0,completed);
  const seen=binPoints.filter(pt=>pt.id==='q'||visited.some(c=>c.x===Math.floor(pt.x)&&c.y===Math.floor(pt.y)));
  const best=[...seen].sort((a,b)=>distance(a)-distance(b)).slice(0,4);
  const radius=best.length===4?distance(best[3]):null;
  const bound=completed>=25?2:completed>=9?1:0;
  return {completed,visited,best,radius,bound,stop:completed===25&&bound>radius,active:completed<25&&(time<3850||time>=4550)?cells[completed]:null};
}
export function stateAt(kind,time) {
  if(kind==='pca') return {axis:progress(time,250,1300),project:progress(time,1750,3500),transfer:progress(time,4150,6300),bins:progress(time,5450,6400),compare:progress(time,7100,7800)};
  return searchState(time);
}
export function caption(kind,time) {
  if(kind==='pca') {
    if(time<1550)return 'Find the axis along which the points vary most.';
    if(time<4025)return 'Drop a copy of each point onto that axis. The original points stay in place.';
    if(time<7050)return 'Read the projected coordinates along PC1 and assign them to bins.';
    return 'The projected distance bounds the search. The original distance ranks the neighbors.';
  }
  const s=searchState(time);
  if(s.stop)return 'The bound exceeds the neighbor radius. Skip the remaining 24 bins.';
  if(s.completed>=9)return 'The first shell’s bound is too small. Check the next boundary.';
  if(time>=1050)return 'Visit the first shell and keep the four closest points seen so far.';
  return 'Inspect the query bin first. The query itself takes one of the four neighbor slots.';
}

// Every animated property belongs to a stable SVG object. The browser updates
// transforms, opacity and semantic text in place; it never rebuilds the diagram per frame.
export function frame(kind,time,width=720,theme='light') {
  const p=palettes[theme],l=layout(kind,width),out={};
  const set=(id,attrs)=>{out[id]=attrs;};
  if(kind==='pca') {
    const s=stateAt(kind,time),a=l.a,b=l.b,k=l.scale;
    set('principal-axis',{opacity:round(s.axis)});
    set('axis-label',{opacity:round(s.axis*(1-s.transfer))});
    set('x-axis-label',{opacity:round(1-progress(time,4150,4500)+progress(time,6100,6450))});
    set('query-bin',{opacity:round(s.bins)});
    set('index-point-labels',{opacity:round(progress(time,6150,6500))});
    set('original-distance',{opacity:round(s.compare)});
    set('distance-note',{opacity:round(s.compare)});
    set('index-distance',{opacity:round(s.compare)});
    set('index-status',{text:time<4150?'Bins along PC1':time<6450?'Assigning projected points':'Points indexed',fill:time<6450?p.muted:p.teal});
    set('distance-comparison',{opacity:round(s.compare)});
    set('distance-preview',{opacity:round(1-s.compare)});
    set('projection-lines',{opacity:round(s.project*(1-s.transfer))});
    for(const pt of pcaPoints) {
      const sx=a.x+pt.x*k,sy=a.y-pt.y*k;
      const px=a.x+.8*pt.u*k,py=a.y-.6*pt.u*k;
      const tx=b.x+pt.u*k,ty=b.y;
      const x=lerp(lerp(sx,px,s.project),tx,s.transfer),y=lerp(lerp(sy,py,s.project),ty,s.transfer);
      set(`moving-${pt.id}`,{transform:`translate(${round(x)} ${round(y)})`,opacity:round(progress(time,1750,2100))});
    }
  } else {
    const s=searchState(time),visited=new Set(s.visited.map(c=>c.id)),k=l.s;
    for(let x=0;x<7;x++)for(let y=0;y<7;y++) {
      const id=`cell-${x}-${y}`,active=s.active?.id===id;
      set(id,{fill:visited.has(id)?(s.stop?p.wash:p.tint):p.bg,stroke:active?p.accent:p.grid,'stroke-width':active?2:1});
    }
    for(const pt of binPoints) {
      const best=s.best.some(b=>b.id===pt.id),seen=s.visited.some(c=>c.x===Math.floor(pt.x)&&c.y===Math.floor(pt.y));
      set(`point-${pt.id}`,{fill:pt.id==='q'?p.accent:best?p.teal:seen?p.dot:p.line});
      if(pt.id!=='q')set(`neighbor-${pt.id}`,{opacity:best?1:0});
    }
    set('radius',{opacity:s.radius===null?0:1,transform:`translate(${round(l.cx)} ${round(l.cy)}) scale(${round((s.radius||1)*k)})`});
    set('bound',{opacity:round(progress(time,8390,8920)),transform:`translate(${round(l.cx)} ${round(l.cy)}) scale(${round(s.bound*k)})`});
    set('stop-equation',{text:`${s.bound.toFixed(2)} ${s.radius===null?'·':s.stop?'>':'≤'} ${s.radius===null?'—':s.radius.toFixed(2)}`,fill:s.stop?p.teal:p.ink});
    set('stop-detail',{text:s.stop?'Safe to stop':s.radius===null?'Collecting four neighbors':'Expand the search',fill:s.stop?p.teal:p.muted});
    set('bins-count',{'text':s.stop?`${s.completed} / 49 bins inspected · 24 skipped`:`${s.completed} / 49 bins inspected`});
    for(let i=0;i<4;i++) {
      const pt=s.best[i];
      set(`slot-id-${i}`,{text:pt?pt.id:'—',fill:pt?p.ink:p.muted});
      set(`slot-distance-${i}`,{text:pt?distance(pt).toFixed(2):'—',fill:pt?p.ink:p.muted});
    }
  }
  return out;
}
function diagram(kind,width,theme,time) {
  const p=palettes[theme],l=layout(kind,width),updates=frame(kind,time,width,theme);
  const tag=(name,id,attrs={},text='')=>{
    const props={...attrs,...(updates[id]||{})};const copy=props.text??text;delete props.text;
    return `<${name}${id?` id="${id}"`:''}${Object.entries(props).map(([key,value])=>` ${key}="${escapeText(value)}"`).join('')}>${copy?escapeText(copy):''}</${name}>`;
  };
  const text=(id,x,y,value,attrs={})=>tag('text',id,{x:round(x),y:round(y),fill:p.ink,'font-size':14,'font-family':'Helvetica Neue, Helvetica, Arial, sans-serif',...attrs},value);
  const line=(id,x1,y1,x2,y2,attrs={})=>tag('line',id,{x1:round(x1),y1:round(y1),x2:round(x2),y2:round(y2),stroke:p.line,...attrs});
  const dot=(id,x,y,fill,r=4,attrs={})=>tag('circle',id,{cx:round(x),cy:round(y),r,fill,...attrs});
  const group=(id,children,attrs={})=>`<g id="${id}" ${Object.entries({...attrs,...updates[id]}).map(([k,v])=>`${k}="${escapeText(v)}"`).join(' ')}>${children}</g>`;
  const label=(id,x,y,value,attrs={})=>text(id,x,y,value,{'font-family':'JetBrains Mono, monospace','font-size':10.5,'letter-spacing':1.2,fill:p.muted,...attrs});
  let body='';
  if(kind==='pca') {
    const {a,b,scale:k,top,plotHeight,indexTop,panelWidth}=l;
    const indexX=l.narrow?16:panelWidth+16;
    body+=label('features-label',16,19,'ORIGINAL FEATURES');
    body+=label('index-label',indexX,indexTop-11,'PCA SEARCH INDEX');
    body+=l.narrow?line('',16,indexTop-29,l.w-16,indexTop-29):line('',panelWidth,8,panelWidth,l.h-14);
    body+=line('',a.x-k*2.9,a.y,a.x+k*2.9,a.y)+line('',a.x,top,a.x,top+plotHeight);
    body+=text('x-axis-label',a.x+k*2.65,a.y+17,'x₁',{'font-size':12,fill:p.muted});
    body+=text('',a.x+8,top+10,'x₂',{'font-size':12,fill:p.muted});
    body+=line('principal-axis',a.x-k*2.8*.8,a.y+k*2.8*.6,a.x+k*2.8*.8,a.y-k*2.8*.6,{stroke:p.teal,'stroke-width':1.5});
    body+=label('axis-label',a.x+k*2.25+4,a.y-k*1.68+2,'PC1',{fill:p.teal,'letter-spacing':0});
    let guides='';
    for(const pt of pcaPoints)guides+=line('',a.x+pt.x*k,a.y-pt.y*k,a.x+.8*pt.u*k,a.y-.6*pt.u*k,{stroke:p.teal,'stroke-dasharray':'2 4',opacity:.65});
    body+=group('projection-lines',guides);
    const binTop=b.y-20, binHeight=43;
    body+=tag('rect','query-bin',{x:round(b.x),y:binTop,width:round(k),height:binHeight,fill:p.wash});
    for(let i=0;i<=6;i++){
      body+=line('',b.x+(i-3)*k,binTop,b.x+(i-3)*k,binTop+binHeight);
      if(i<6)body+=label('',b.x+(i-2.5)*k,b.y+37,String(i),{'text-anchor':'middle','letter-spacing':0});
    }
    body+=line('',b.x-3*k,binTop,b.x+3*k,binTop)+line('',b.x-3*k,binTop+binHeight,b.x+3*k,binTop+binHeight)+line('',b.x-3*k,b.y,b.x+3*k,b.y,{stroke:p.line,'stroke-dasharray':'3 3'});
    body+=text('index-status',indexX,indexTop+13,'',{'font-size':12,fill:p.muted});
    const candidate=pcaPoints[11];
    body+=line('original-distance',a.x,a.y,a.x+candidate.x*k,a.y-candidate.y*k,{stroke:p.accent,'stroke-width':2});
    for(const pt of pcaPoints) body+=dot(`original-${pt.id}`,a.x+pt.x*k,a.y-pt.y*k,pt.id===candidate.id?p.accent:pt.id==='point-7'?p.ink:p.dot,pt.id===candidate.id?5:3.5);
    body+=text('',a.x+6,a.y+17,'q',{'font-size':13,'font-weight':600});
    body+=text('',a.x+candidate.x*k+8,a.y-candidate.y*k+11,'p',{'font-size':13,'font-weight':600,fill:p.accent});
    for(const pt of pcaPoints)body+=dot(`moving-${pt.id}`,0,0,pt.id===candidate.id?p.accent:pt.id==='point-7'?p.ink:p.teal,pt.id===candidate.id?4.8:3.7,{stroke:p.bg,'stroke-width':.85});
    body+=group('index-distance',line('',b.x,b.y-27,b.x+1.6*k,b.y-27,{stroke:p.teal,'stroke-width':1.5})+line('',b.x,b.y-31,b.x,b.y-23,{stroke:p.teal})+line('',b.x+1.6*k,b.y-31,b.x+1.6*k,b.y-23,{stroke:p.teal}));
    body+=group('index-point-labels',text('',b.x,b.y+16,'q',{'font-size':12,'font-weight':600,'text-anchor':'middle'})+text('',b.x+1.6*k,b.y+16,'p',{'font-size':12,'font-weight':600,'text-anchor':'middle',fill:p.accent}));
    body+=text('distance-note',a.x,top+plotHeight+14,'Original distance  1.71',{'text-anchor':'middle',fill:p.accent,'font-size':13});
    body+=line('',indexX,b.y+51,l.w-16,b.y+51);
    body+=text('distance-preview',indexX,b.y+79,'Distance from q to p',{'font-size':13,fill:p.muted});
    body+=group('distance-comparison',text('',indexX,b.y+79,'1.60 ≤ 1.71',{'font-family':'JetBrains Mono, monospace','font-size':24,'letter-spacing':-.8,fill:p.teal})+
      text('',indexX,b.y+99,'Projected ≤ original distance',{'font-size':12,fill:p.muted}));
  } else {
    const {s:k,x:ox,y:oy,size,rx,ry}=l;const X=x=>ox+x*k,Y=y=>oy+(7-y)*k;
    body+=label('',ox,17,'BIN SPACE');
    for(let x=0;x<7;x++)for(let y=0;y<7;y++) body+=tag('rect',`cell-${x}-${y}`,{x:round(X(x)),y:round(Y(y+1)),width:round(k),height:round(k),fill:p.bg,stroke:p.grid});
    for(const pt of binPoints)if(pt.id!=='q')body+=line(`neighbor-${pt.id}`,l.cx,l.cy,X(pt.x),Y(pt.y),{stroke:p.teal,'stroke-width':1.6});
    body+=tag('circle','radius',{cx:0,cy:0,r:1,fill:'none',stroke:p.teal,'stroke-width':1.5,'vector-effect':'non-scaling-stroke'});
    body+=tag('circle','bound',{cx:0,cy:0,r:1,fill:'none',stroke:p.accent,'stroke-dasharray':'4 4','stroke-width':1.3,'vector-effect':'non-scaling-stroke'});
    for(const pt of binPoints)body+=dot(`point-${pt.id}`,X(pt.x),Y(pt.y),p.dot,pt.id==='q'?5.5:3.8);
    body+=text('',l.cx-15,l.cy+20,'q',{'font-family':'Helvetica Neue, Helvetica, Arial, sans-serif','font-weight':500});
    body+=label('bins-count',ox,oy+size+28,'',{'letter-spacing':0});
    body+=label('',rx,ry,'NEAREST SO FAR · K = 4');
    const slotsWidth=l.narrow?l.w-36:l.w-rx-16,slot=slotsWidth/4;
    for(let i=0;i<4;i++){
      body+=line('',rx+i*slot,ry+14,rx+i*slot+slot-8,ry+14);
      body+=text(`slot-id-${i}`,rx+i*slot+4,ry+43,'',{'font-family':'Helvetica Neue, Helvetica, Arial, sans-serif','font-weight':500,'font-size':20});
      body+=text(`slot-distance-${i}`,rx+i*slot+4,ry+67,'',{'font-family':'JetBrains Mono, monospace','font-size':12,fill:p.muted});
    }
    body+=line('',rx,ry+87,l.w-16,ry+87);
    body+=text('stop-equation',rx,ry+119,'',{'font-family':'JetBrains Mono, monospace','font-size':24,'letter-spacing':-.8});
    body+=text('',rx,ry+138,'Shell bound',{'font-size':12,fill:p.accent});
    body+=text('',rx+95,ry+138,'Neighbor radius',{'font-size':12,fill:p.teal});
    body+=label('stop-detail',rx,ry+158,'',{'letter-spacing':.5});
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${l.w}" height="${l.h}" viewBox="0 0 ${l.w} ${l.h}" role="img" aria-labelledby="diagram-title"><title id="diagram-title">${escapeText(kind==='pca'?scene.pca.claim:scene.binstepper.claim)}</title><rect width="${l.w}" height="${l.h}" fill="${p.bg}"/>${body}</svg>`;
}
export function renderDiagram(kind,time=posterTime,theme='light',width=720) {return diagram(kind,width,theme,time);}
export function render({time=posterTime,theme='light',poster=false}={}) {return renderDiagram('pca',poster?posterTime:time,theme,720);}
export const sampleTimes=[0,250,650,1050,1300,1550,1750,2100,2650,3500,3850,4025,4150,4550,5300,5450,6100,6300,6500,7050,7400,7800,8390,8660,8920,10800,12599];
export const reviewFiles=['scene.mjs','frame.html','review.md','../../../scripts/build-fastgraph-diagrams.mjs'];

export function createPlayback(reduced=false) {
  return {
    time:reduced?posterTime:0,paused:reduced,poster:reduced,visible:false,hidden:false,
    get playing(){return !this.paused&&this.visible&&!this.hidden;},
    advance(delta){if(this.playing)this.time=(this.time+Math.max(0,delta))%duration;return this.time;},
    toggle(){if(this.poster){this.poster=false;this.time=0;this.paused=false;}else this.paused=!this.paused;},
    reduce(value){if(value){this.time=posterTime;this.paused=true;this.poster=true;}},
  };
}
