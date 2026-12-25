/* VW('name',[seed,'type'],[fractions]) : a high look along the line and a low look from the side at each place */
window.VW=async(name,list,o={})=>{const L=[];for(const f of list){L.push({l:o.l??0,at:f,e:o.e||[-60,-46,34],t:o.t||[90,10,0],f:58,h:o.h,s:o.s,w:o.w});if(o.two!==false)L.push({at:f,e:[70,22,2.6],t:[-4,0,3],f:50,h:o.h,s:o.s,w:o.w});}return near(name,o.cols||2,L);};
