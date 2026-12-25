/* SWAY(v, places): runs the engine at a steady speed and measures how its nose swings to the side.
   yawAcc: rms of the change in turning rate (deg/s2); swing: rms of the heading against its own 3 s running mean, 0.5-2 s part, in cm at the nose of a 10 m engine */
window.SWAY=(v=11,at=[.2,.35,.5,.65,.8],n=900)=>{const o=[];const V=new THREE.Vector3();__dbg.setMode(0);for(const f of at){__dbg.go(f);__dbg.v=v;step(5,16.7);const Y=[];for(let i=0;i<n;i++){__dbg.v=v;__dbg.frame(__t+=16.7);const b=__dbg.train.focus.outer;b.updateMatrixWorld(true);const e=b.matrixWorld.elements;let y=Math.atan2(e[8],e[10]);if(Y.length){const p=Y[Y.length-1];y=p+Math.atan2(Math.sin(y-p),Math.cos(y-p));}Y.push(y);}
  const m=(a,w)=>{const c=[0];for(const q of a)c.push(c[c.length-1]+q);return a.map((_,i)=>{const k=Math.min(w,i,a.length-1-i);return(c[i+k+1]-c[i-k])/(2*k+1);});};
  const s=m(Y,6),r=[];for(let i=1;i<s.length;i++)r.push((s[i]-s[i-1])*60);let q=0,k=0;for(let i=40;i<r.length-40;i++){const d=(r[i+3]-r[i-3])*10;q+=d*d;k++;}
  const a=m(m(Y,8),8),b=m(m(Y,45),45);let w=0,c=0;for(let i=100;i<Y.length-100;i++){const d=a[i]-b[i];w+=d*d;c++;}
  // straight part of the slow bend is the same for both; take the wobble in the rate instead
  const rs=m(m(r,8),8),rl=m(m(r,40),40);let z=0,zc=0,pk=0;for(let i=100;i<r.length-100;i++){const d=(rs[i]-rl[i])*57.3;z+=d*d;zc++;pk=Math.max(pk,Math.abs(d));}
  o.push({f,yawAcc:+(Math.sqrt(q/k)*57.3).toFixed(2),rateWobble:+Math.sqrt(z/zc).toFixed(3),peak:+pk.toFixed(2)});}return o;};
