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
