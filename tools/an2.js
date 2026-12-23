/* average beat: folded on detected onsets. hz = approximate beat rate */
window.fold=(x,t0,t1,hz)=>{const H=220,N=1024,n=((t1-t0)*SR/H)|0,bd=[[60,150],[150,400],[400,1000],[1000,2500],[2500,8000]],E=bd.map(()=>new Float64Array(n)),T=new Float64Array(n);
 for(let i=0;i<n;i++){const m=spec(x,(t0*SR+i*H)|0,N);bd.forEach(([a,b],j)=>{let e=0;for(let k=Math.max(1,a*N/SR|0);k<b*N/SR;k++)e+=m[k];E[j][i]=e;});T[i]=10*Math.log10(E[1][i]+E[2][i]+E[3][i]+1e-12);}
 const S=T.map((v,i)=>{let s=0,c=0;for(let j=-3;j<=3;j++)if(T[i+j]!==undefined){s+=T[i+j];c++;}return s/c;}),D=S.map((v,i)=>(S[i+8]||v)-(S[i-4]||v)),per=SR/H/hz,on=[];
 for(let i=5;i<n-per*1.05;i++){let ok=D[i]>3;const w=per*.55|0;for(let j=-w;j<=w&&ok;j++)if(D[i+j]>D[i]||(D[i+j]===D[i]&&j<0))ok=false;if(ok)on.push(i);}
 const P=16,out={beats:on.length,gap_ms:on.length>1?Math.round((on[on.length-1]-on[0])/(on.length-1)*H/SR*1000):0};let mx=-99;const F=bd.map((b,j)=>Array.from({length:P},(_,p)=>{let s=0,c=0;for(const o of on){const i=Math.round(o-per*.1+p/P*per);if(i>=0&&i<n){s+=E[j][i];c++;}}return 10*Math.log10(s/c+1e-12);}));F.forEach(f=>f.forEach(v=>mx=Math.max(mx,v)));
 F.forEach((f,j)=>out[bd[j].join('-')]=f.map(v=>Math.round(v-mx)).join(' '));
 /* roughness: envelope wobble 12-70 Hz inside the beat, 2 ms frames, broadband */
 const h=88,M=((t1-t0)*SR/h)|0,e=new Float64Array(M);let l1=0;for(let i=0;i<M;i++){let s=0;for(let k=0;k<h;k++){const v=x[(t0*SR|0)+i*h+k]||0;l1+=(v-l1)*.02;const q=v-l1;s+=q*q;}e[i]=10*Math.log10(s/h+1e-9);}
 let a=e[0],b=e[0],r=0;for(let i=0;i<M;i++){a+=(e[i]-a)*.58;b+=(e[i]-b)*.14;if(i>50)r+=(a-b)**2;}out.rough_dB=+Math.sqrt(r/M).toFixed(2);
 /* third octaves around the peak */
 const TO=[63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000],A=TO.map(()=>0),NN=4096;for(const o of on){const m=spec(x,(t0*SR+o*H+SR*.01)|0,NN);TO.forEach((f,j)=>{for(let k=Math.round(f*.891*NN/SR);k<=Math.max(Math.round(f*.891*NN/SR),Math.round(f*1.122*NN/SR)-1);k++)A[j]+=m[k];});}
 const am=Math.max(...A);out.third=A.map(v=>Math.round(10*Math.log10(v/am+1e-9))).join(' ');return out;};
window.beatsOf=async()=>({slowFar:fold(X2,273,290,2.2),slow:fold(X2,320,334,3.6),mid:fold(X2,340,356,5),midNear:fold(X2,885,899,4.7),fast:fold(X2,40,52,6.2),s1:fold(X1,7,13,6.6)});
