/* PLAN('name',[[seed,'type'],...]) draws the plan of several lines to one picture; KINK() measures corners in the track (mrad per 2 m step) */
window.PLAN=async(name,list)=>{const c=document.createElement('canvas');c.width=1500;c.height=250*list.length;const g=c.getContext('2d');g.fillStyle='#223';g.fillRect(0,0,c.width,c.height);const out=[];
 list.forEach(([sd,t],k)=>{let r;try{r=__dbg.gen(sd,t);}catch(e){out.push(t+sd+' ERR '+e.message+' '+(e.stack||'').split('\n').slice(1,4).join('|'));return;}
 const P=__dbg.pxz;let a=1e9,b=-1e9,u=1e9,v=-1e9;for(const p of P){a=Math.min(a,p[0]);b=Math.max(b,p[0]);u=Math.min(u,p[1]);v=Math.max(v,p[1]);}
 const k1=Math.min(1460/(b-a),220/(v-u)),X=x=>20+(x-a)*k1,Y=z=>250*k+15+(z-u)*k1,nx=300,nz=50;
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const h=__dbg.hbase(a+(i*5-20)/k1,u+(j*5-15)/k1);g.fillStyle=h<-2?'#36c':`hsl(${120-Math.min(90,h/6)} 35% ${18+Math.min(60,h/9)}%)`;g.fillRect(i*5,250*k+j*5,5,5);}
 g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();P.forEach((p,i)=>i%3?0:i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.stroke();
 g.fillStyle='#ff0';g.font='15px sans-serif';g.fillText(t+' '+sd+' '+((b-a)/1000).toFixed(1)+'x'+((v-u)/1000).toFixed(1)+'km',8,250*k+18);out.push(t+sd+' '+JSON.stringify({...r,...KINK()}));});
 const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));await fetch('/'+name+'.jpg',{method:'POST',body:bl});return out;};
window.KINK=()=>{const P=__dbg.pxz,h=[];for(let i=1;i<P.length;i++)h.push(Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0]));let mx=0,rms=0,n=0;const w=a=>Math.atan2(Math.sin(a),Math.cos(a));for(let i=1;i<h.length-1;i++){const q=Math.abs(w(h[i+1]-h[i])-w(h[i]-h[i-1]));mx=Math.max(mx,q);rms+=q*q;n++;}return{kmax:+(mx*1000).toFixed(2),krms:+(Math.sqrt(rms/n)*1000).toFixed(3)};};
