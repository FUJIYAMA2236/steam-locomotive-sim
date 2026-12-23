window.rough=(x,t0,t1)=>{const h=88,M=((t1-t0)*SR/h)|0;let a=0,b=0,r=0,l1=0;for(let i=0;i<M;i++){let s=0;for(let k=0;k<h;k++){const v=x[(t0*SR|0)+i*h+k]||0;l1+=(v-l1)*.02;const q=v-l1;s+=q*q;}const e=10*Math.log10(s/h+1e-9);if(!i)a=b=e;a+=(e-a)*.58;b+=(e-b)*.14;if(i>50)r+=(a-b)**2;}return +Math.sqrt(r/M).toFixed(2);};
window.T2=async()=>{const O=window.__T={};const pick=r=>({hz:r.hz,pk:r.peak,lo:r['150-400'],hi:r['1000-2500'],th:r.third,ro:r.rough_dB,err:r.err[0]});
 O.fast=pick(await ref(0,14,.6,{sec:8}));O.big=pick(await ref(5,6,.7,{sec:8}));O.shay=pick(await ref(3,2.5,.8,{sec:8}));O.erie=pick(await ref(9,3,.8,{sec:9}));O.cab=pick(await ref(0,5,.7,{sec:8,m:1}));
 let r=await scene({l:0,sec:9,dt:.0167,f:t=>{__dbg.thr=t>.5?.45:0;}});window.xs=__x;O.start=[r.peak,r.db];O.startSteam=[rough(__x,2,5),bandsOf(__x,2*SR,3*SR).join(' ')];
 r=await scene({l:0,sec:16,win:1,f:t=>{}});window.xv=__x;O.valve=[r.peak,r.db,rough(__x,11,14),bandsOf(__x,11*SR,3*SR).join(' ')];
 r=await scene({l:0,sec:5,f:t=>{if(t>.5&&!window.__k){window.__k=1;key('h',1);}if(t>2.8&&window.__k==1){window.__k=2;key('h',0);}}});window.xw=__x;O.wh=[r.peak,r.db];
 await sgram('Z5',[[xs,0,9,'start'],[xv,8,16,'safety valve'],[xw,0,5,'whistle D60']],{H:190,N:1024});O.done=1;};
