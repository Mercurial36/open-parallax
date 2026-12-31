const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync('index.html','utf8');
const {model,slice,rotate}=Function(html.split('<script>')[1].split('</script>')[0]+';return {model,slice,rotate}')();
for(const [n,V,E,F] of [[5,5,10,10],[8,16,32,24],[16,8,24,32],[24,24,96,96],[120,600,1200,720],[600,120,720,1200]]){
 const {v,edges,faces,adj}=model(n);
 console.log(n,v.length,edges.length,faces.length);
 assert.deepEqual([v.length,edges.length,faces.length],[V,E,F]);
 assert(v.every(p=>Math.abs(Math.hypot(...p)-1)<1e-9));
 assert(adj.every(s=>s.size===2*E/V));
 const rotated=v.map(p=>{p=p.slice();[.41,.68,.21].forEach((a,i)=>rotate(p,i,3,a));return p});
 const section=slice(rotated,faces,.03);
 assert(section.v.every(p=>Math.abs(p[3]-.03)<1e-8));
 assert(section.v.length>3);
}
function counts(n,h){let m=model(n),s=slice(m.v,m.faces,h);return [s.v.length,s.edges.length]}
for(let h of [0,.5,-.5])assert.deepEqual(counts(8,h),[8,12]);
assert.deepEqual(counts(8,.51),[0,0]);
assert.deepEqual(counts(16,1),[1,0]);
assert.deepEqual(counts(16,0),[6,12]);
const {regular,project}=Function(html.split('<script>')[1].split('</script>')[0]+';return {regular,project}')();
for(let n=5;n<=32;n++)for(const f of n<=10?['8','5','16']:['5','16']){
 const m=regular(n,f);
 const expected=f==='8'?[2**n,n*2**(n-1),n*(n-1)*2**(n-3)]:f==='5'?[n+1,n*(n+1)/2,(n+1)*n*(n-1)/6]:[2*n,2*n*(n-1),8*n*(n-1)*(n-2)/6];
 assert.deepEqual([m.v.length,m.edges.length,m.faces.length],expected);
 const len=f==='8'?2/Math.sqrt(n):f==='5'?Math.sqrt(2+2/n):Math.SQRT2;
 for(const [i,j] of m.edges)assert(Math.abs(Math.hypot(...m.v[i].map((x,k)=>x-m.v[j][k]))-len)<1e-9);
 const r=m.v.map(v=>{const p=v.slice();rotate(p,0,n-1,.68);rotate(p,3,n-1,.23);return p});
 assert(r.every(p=>Math.abs(Math.hypot(...p)-1)<1e-9&&project(p,true).every(Number.isFinite)));
 if(f!=='5'){
 const section=slice(m.v,m.faces,0,n-1);
 assert.deepEqual([section.v.length,section.edges.length],f==='8'?[2**(n-1),(n-1)*2**(n-2)]:[2*(n-1),2*(n-1)*(n-2)]);
 }
}
console.log('Geometry passed');

// Exercise the same geometry functions as the offline Lab.
const lab=html.slice(html.indexOf('function knot('),html.indexOf('function renderLab('));
const {knot,prison,transport,shell,variable}=Function(`
 const {sin,cos,PI,min,max,abs}=Math,T=2*PI;
 const lerp=(a,b,t)=>a+(b-a)*t,clamp=x=>min(1,max(0,x));
 ${lab}
 return {knot,prison,transport,shell,variable};
`)();
const near=(a,b)=>assert(Math.abs(a-b)<1e-9);
const length=v=>Math.hypot(...v);
const distance=(a,b)=>length(a.map((x,i)=>x-b[i]));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
for(let i=0;i<=300;i++){
 const t=i/300,[point,arrow]=transport(t);
 near(length(point),1);near(length(arrow),1);near(dot(point,arrow),0);
 const [x,,,w]=prison(t,1);
 if(Math.abs(x-1)<.02)near(w,1);
 near(length(knot(2*Math.PI*t,1)),1);
 near(knot(2*Math.PI*t,1)[3],0);
}
near(dot(transport(0)[1],transport(1)[1]),0);
near(distance(transport(0)[0],transport(1)[0]),0);
for(let i=0;i<=40;i++){
 const p=i/40;
 near(distance(knot(0,p),knot(2*Math.PI,p)),0);
 const curve=Array.from({length:100},(_,j)=>knot(2*Math.PI*j/100,p));
 // Sampled regression check for collisions between separated strands.
 for(let j=0;j<100;j++)for(let k=j+4;k<Math.min(100,j+97);k++)assert(distance(curve[j],curve[k])>.001);
}
near(shell(3,.01),.029701);near(shell(1000,.01),1-.99**1000);
near(variable(Math.PI/4,.4),0);assert(variable(0,.4)>0&&variable(Math.PI/2,.4)<0);
console.log('Lab checks passed');
