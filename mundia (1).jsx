import { useState, useEffect, useRef, memo, useMemo, useCallback } from "react";

/* ═══ FLAGS ═══ */
const F_DATA={"México":[["#006847",0,0,10,21],["#fff",10,0,10,21],["#ce1126",20,0,10,21]],"Corea del Sur":[["#fff",0,0,30,21],["#c60c30",10,10.5,8,6,"e"]],"Sudáfrica":[["#007749",0,0,30,7],["#fff",0,7,30,7],["#FFB81C",0,14,30,7],["#002395",0,0,8,21,"t"]],"Dinamarca":[["#c8102e",0,0,30,21],["#fff",9,0,4,21],["#fff",0,8,30,5]],"Canadá":[["#f00",0,0,8,21],["#fff",8,0,14,21],["#f00",22,0,8,21]],"Suiza":[["#f00",0,0,30,21],["#fff",12,4,6,13],["#fff",9,7,12,6]],"Qatar":[["#8a1538",0,0,30,21],["#fff",0,0,10,21]],"Italia":[["#009246",0,0,10,21],["#fff",10,0,10,21],["#ce2b37",20,0,10,21]],"Brasil":[["#009c3b",0,0,30,21],["#ffdf00",15,2,0,0,"d"],["#002776",15,6,8,8,"e"]],"Marruecos":[["#c1272d",0,0,30,21],["#006233",12,7,6,7,"s"]],"Escocia":[["#005EB8",0,0,30,21],["#fff",0,9,30,3],["#fff",13,0,4,21]],"Haití":[["#00209f",0,0,30,11],["#d21034",0,11,30,10]],"EE.UU.":[["#bf0a30",0,0,30,21],["#fff",0,3,30,2],["#bf0a30",0,6,30,2],["#fff",0,9,30,2],["#bf0a30",0,12,30,2],["#fff",0,15,30,2],["#bf0a30",0,18,30,2],["#3c3b6e",0,0,13,11]],"Australia":[["#002868",0,0,30,21],["#fff",3,5,3,3,"s"]],"Paraguay":[["#d52b1e",0,0,30,7],["#fff",0,7,30,7],["#0038a8",0,14,30,7]],"Turquía":[["#e30a17",0,0,30,21],["#fff",13,10.5,5,5,"c"]],"Alemania":[["#000",0,0,30,7],["#dd0000",0,7,30,7],["#ffcc00",0,14,30,7]],"Ecuador":[["#ffe100",0,0,30,10],["#0033a0",0,10,30,6],["#ce1126",0,16,30,5]],"Costa de Marfil":[["#f77f00",0,0,10,21],["#fff",10,0,10,21],["#009e60",20,0,10,21]],"Curaçao":[["#002b7f",0,0,30,21],["#f9e814",0,15,30,3],["#f9e814",0,19,30,2]],"Países Bajos":[["#ae1c28",0,0,30,7],["#fff",0,7,30,7],["#21468b",0,14,30,7]],"Japón":[["#fff",0,0,30,21],["#bc002d",15,10.5,5,5,"c"]],"Túnez":[["#e70013",0,0,30,21],["#fff",12,7,5,5,"c"]],"Polonia":[["#fff",0,0,30,11],["#dc143c",0,11,30,10]],"Bélgica":[["#000",0,0,10,21],["#ffd100",10,0,10,21],["#f31830",20,0,10,21]],"Irán":[["#239f40",0,0,30,7],["#fff",0,7,30,7],["#da0000",0,14,30,7]],"Egipto":[["#ce1126",0,0,30,7],["#fff",0,7,30,7],["#000",0,14,30,7]],"Nueva Zelanda":[["#00247d",0,0,30,21],["#cc142b",22,5,3,3,"s"],["#cc142b",24,10,2,2,"s"]],"España":[["#c60b1e",0,0,30,5],["#ffc400",0,5,30,11],["#c60b1e",0,16,30,5]],"Uruguay":[["#fff",0,0,30,21],["#0038a8",0,3,30,2],["#0038a8",0,7,30,2],["#0038a8",0,11,30,2],["#0038a8",0,15,30,2],["#0038a8",0,19,30,2],["#fcd116",5,4,3,3,"s"]],"Arabia Saudita":[["#006c35",0,0,30,21]],"Cabo Verde":[["#003893",0,0,30,13],["#fff",0,13,30,2],["#cf2027",0,15,30,2],["#003893",0,19,30,2]],"Francia":[["#002395",0,0,10,21],["#fff",10,0,10,21],["#ed2939",20,0,10,21]],"Senegal":[["#00853f",0,0,10,21],["#fdef42",10,0,10,21],["#e31b23",20,0,10,21]],"Noruega":[["#ef2b2d",0,0,30,21],["#fff",9,0,5,21],["#002868",10,0,3,21],["#fff",0,8,30,5],["#002868",0,9,30,3]],"Iraq":[["#ce1126",0,0,30,7],["#fff",0,7,30,7],["#000",0,14,30,7],["#007a3d",10,8,10,5]],"Argentina":[["#74acdf",0,0,30,7],["#fff",0,7,30,7],["#74acdf",0,14,30,7],["#f6b40e",14,8,3,3,"s"]],"Argelia":[["#006233",0,0,15,21],["#fff",15,0,15,21],["#d21034",13,7,4,4,"e"]],"Austria":[["#ed2939",0,0,30,7],["#fff",0,7,30,7],["#ed2939",0,14,30,7]],"Jordania":[["#000",0,0,30,7],["#fff",0,7,30,7],["#007a3d",0,14,30,7],["#ce1126",0,0,14,21,"t"]],"Portugal":[["#006600",0,0,12,21],["#ff0000",12,0,18,21],["#ffcc00",11,7,5,5,"c"]],"Colombia":[["#fcd116",0,0,30,11],["#003893",0,11,30,5],["#ce1126",0,16,30,5]],"Uzbekistán":[["#0099b5",0,0,30,7],["#ce1126",0,7,30,1],["#fff",0,8,30,6],["#1eb53a",0,15,30,6]],"R.D. Congo":[["#007fff",0,0,30,21],["#f7d618",0,0,8,8,"t"]],"Inglaterra":[["#fff",0,0,30,21],["#ce1124",13,0,4,21],["#ce1124",0,9,30,3]],"Croacia":[["#ff0000",0,0,30,7],["#fff",0,7,30,7],["#171796",0,14,30,7]],"Ghana":[["#ce1126",0,0,30,7],["#fcd116",0,7,30,7],["#006b3f",0,14,30,7]],"Panamá":[["#fff",0,0,15,11],["#ce1126",15,0,15,11],["#002868",0,11,15,10],["#fff",15,11,15,10]]};
const Fg=memo(({t,s=20})=>{const d=F_DATA[t];if(!d)return <span style={{display:"inline-block",width:s,height:s*.7,background:"#444",borderRadius:2,verticalAlign:"middle"}}/>;return (<svg width={s} height={s*.7} viewBox="0 0 30 21" style={{borderRadius:2,verticalAlign:"middle",flexShrink:0,border:"1px solid #ffffff18"}}>{d.map(([f,x,y,w,h,sh],i)=>{if(sh==="c") return <circle key={i} cx={x} cy={y} r={w} fill={f}/>;if(sh==="e") return <ellipse key={i} cx={x} cy={y} rx={w} ry={h} fill={f}/>;if(sh==="s") return <polygon key={i} points={`${x},${y-h} ${x+w},${y+h} ${x-w},${y+h}`} fill={f}/>;if(sh==="d") return <polygon key={i} points={`${x},${y} ${x+8},10.5 ${x},19 ${x-8},10.5`} fill={f}/>;if(sh==="t") return <polygon key={i} points={`0,0 ${w},${h/2} 0,${h}`} fill={f}/>;return <rect key={i} x={x} y={y} width={w} height={h} fill={f}/>;})}</svg>);});

/* ═══ DATA ═══ */
const GR={A:["México","Corea del Sur","Sudáfrica","Dinamarca"],B:["Canadá","Suiza","Qatar","Italia"],C:["Brasil","Marruecos","Escocia","Haití"],D:["EE.UU.","Australia","Paraguay","Turquía"],E:["Alemania","Ecuador","Costa de Marfil","Curaçao"],F:["Países Bajos","Japón","Túnez","Polonia"],G:["Bélgica","Irán","Egipto","Nueva Zelanda"],H:["España","Uruguay","Arabia Saudita","Cabo Verde"],I:["Francia","Senegal","Noruega","Iraq"],J:["Argentina","Argelia","Austria","Jordania"],K:["Portugal","Colombia","Uzbekistán","R.D. Congo"],L:["Inglaterra","Croacia","Ghana","Panamá"]};
const PL={"México":["H. Lozano","R. Jiménez","S. Giménez","A. Vega","O. Pineda","D. Lainez"],"Corea del Sur":["Son Heung-min","Lee Kang-in","Hwang Hee-chan","Cho Gue-sung","Na Sang-ho"],"Sudáfrica":["P. Tau","L. Foster","E. Makgopa","T. Mokoena","T. Zwane"],"Dinamarca":["R. Højlund","C. Eriksen","J. Wind","M. Damsgaard","Y. Poulsen"],"Canadá":["J. David","A. Davies","C. Larin","T. Buchanan","I. Koné"],"Suiza":["B. Embolo","X. Shaqiri","N. Okafor","R. Vargas","G. Xhaka"],"Qatar":["A. Afif","A. Ali","M. Muntari","H. Al-Haydos"],"Italia":["F. Chiesa","M. Retegui","G. Scamacca","N. Barella","D. Frattesi"],"Brasil":["Vinícius Jr.","Raphinha","Rodrygo","Endrick","Richarlison","Neymar"],"Marruecos":["H. Ziyech","Y. En-Nesyri","A. Hakimi","B. Díaz","A. Ounahi"],"Escocia":["S. McTominay","J. McGinn","C. Adams","L. Dykes","B. Doak"],"Haití":["F. Pierrot","D. Nazon","D. Etienne Jr.","L. Pierre"],"EE.UU.":["C. Pulisic","G. Reyna","T. Weah","F. Balogun","W. McKennie","R. Pepi"],"Australia":["M. Duke","J. Maclaren","C. Goodwin","A. Mabil","G. Kuol"],"Paraguay":["M. Almirón","Á. Romero","J. Enciso","A. Sanabria","A. Bareiro"],"Turquía":["H. Çalhanoğlu","A. Güler","K. Aktürkoğlu","Ç. Ünder","B. Yılmaz"],"Alemania":["J. Musiala","F. Wirtz","K. Havertz","N. Füllkrug","L. Sané"],"Ecuador":["E. Valencia","M. Caicedo","G. Plata","K. Páez","M. Estrada"],"Costa de Marfil":["S. Haller","N. Pépé","W. Zaha","S. Adingra","J. Boga"],"Curaçao":["L. Bacuna","J. Bacuna","R. Janga","K. Gorré","E. Hooi"],"Países Bajos":["C. Gakpo","M. Depay","X. Simons","D. Malen","B. Brobbey"],"Japón":["T. Kubo","K. Mitoma","D. Kamada","J. Ito","R. Doan"],"Túnez":["Y. Msakni","W. Khazri","S. Jaziri","H. Mejbri"],"Polonia":["R. Lewandowski","P. Zieliński","A. Milik","K. Piątek","S. Szymański"],"Bélgica":["K. De Bruyne","R. Lukaku","L. Openda","J. Doku","L. Trossard"],"Irán":["M. Taremi","S. Azmoun","A. Jahanbakhsh","A. Gholizadeh"],"Egipto":["M. Salah","O. Marmoush","M. Mohamed","I. Adel"],"Nueva Zelanda":["C. Wood","B. Waine","S. Singh","A. Greive"],"España":["L. Yamal","N. Williams","Pedri","Á. Morata","D. Olmo","Gavi"],"Uruguay":["D. Núñez","F. Valverde","L. Suárez","N. de la Cruz"],"Arabia Saudita":["S. Al-Dawsari","F. Al-Buraikan","S. Al-Shehri"],"Cabo Verde":["G. Rodrigues","R. Mendes","J. Tavares","J. Cabral"],"Francia":["K. Mbappé","A. Griezmann","O. Dembélé","M. Thuram","R. Kolo Muani"],"Senegal":["S. Mané","I. Sarr","N. Jackson","B. Dia"],"Noruega":["E. Haaland","M. Ødegaard","A. Sørloth","A. Nusa"],"Iraq":["M. Ali","A. Hussein","A. Attwan","A. Faez"],"Argentina":["L. Messi","J. Álvarez","L. Martínez","Á. Di María","E. Fernández"],"Argelia":["R. Mahrez","S. Benrahma","A. Gouiri","I. Bennacer"],"Austria":["M. Sabitzer","M. Arnautović","C. Baumgartner","M. Gregoritsch"],"Jordania":["M. Al-Tamari","Y. Al-Naimat","H. Al-Dardour","O. Dabbagh"],"Portugal":["C. Ronaldo","B. Fernandes","R. Leão","B. Silva","D. Jota"],"Colombia":["L. Díaz","James Rodríguez","J. Durán","R. Santos Borré","J. Arias"],"Uzbekistán":["E. Shomurodov","A. Fayzullaev","J. Masharipov","O. Urunov"],"R.D. Congo":["Y. Wissa","C. Bakambu","T. Bongonda","G. Kakuta"],"Inglaterra":["H. Kane","J. Bellingham","B. Saka","P. Foden","C. Palmer"],"Croacia":["L. Modrić","A. Kramarić","L. Majer","B. Petković"],"Ghana":["M. Kudus","T. Partey","I. Williams","A. Semenyo"],"Panamá":["J. Fajardo","I. Díaz","C. Waterman","É. Bárcenas"]};
const VEN={A:["Estadio Azteca","Estadio Akron"],B:["BMO Field","BC Place"],C:["Gillette Stadium","Lincoln Financial"],D:["SoFi Stadium","Levi's Stadium"],E:["MetLife Stadium","BMO Field"],F:["Lumen Field","Estadio BBVA"],G:["NRG Stadium","AT&T Stadium"],H:["Hard Rock Stadium","Estadio Azteca"],I:["MetLife Stadium","Gillette Stadium"],J:["Arrowhead Stadium","Levi's Stadium"],K:["NRG Stadium","Lincoln Financial"],L:["AT&T Stadium","BMO Field"]};
const rp=a=>a[~~(Math.random()*a.length)];
const getMDs=g=>[[[g[0],g[2]],[g[1],g[3]]],[[g[0],g[1]],[g[2],g[3]]],[[g[0],g[3]],[g[1],g[2]]]];
function genEv(t1,t2){const ev=[],a1=PL[t1]||["?"],a2=PL[t2]||["?"];for(let i=~~(Math.random()*4);i>0;i--)ev.push({tm:t1,pl:rp(a1),mn:~~(Math.random()*89)+1});for(let i=~~(Math.random()*4);i>0;i--)ev.push({tm:t2,pl:rp(a2),mn:~~(Math.random()*89)+1});return ev.sort((a,b)=>a.mn-b.mn);}
function genPens(t1,t2){const r=[],p1=PL[t1]||["?"],p2=PL[t2]||["?"];for(let i=0;i<5;i++){r.push({tm:t1,pl:p1[i%p1.length],goal:Math.random()<.75});r.push({tm:t2,pl:p2[i%p2.length],goal:Math.random()<.75});}const s1=r.filter(x=>x.tm===t1&&x.goal).length,s2=r.filter(x=>x.tm===t2&&x.goal).length;if(s1===s2){r.push({tm:t1,pl:rp(p1),goal:true});r.push({tm:t2,pl:rp(p2),goal:false});}return r;}
function calcSt(gt,mds){const s={};gt.forEach(t=>s[t]={team:t,pts:0,gf:0,ga:0,gd:0,pj:0});for(const md of mds)for(const m of md){const g1=m.ev.filter(e=>e.tm===m.t1).length,g2=m.ev.filter(e=>e.tm===m.t2).length;s[m.t1].pj++;s[m.t2].pj++;s[m.t1].gf+=g1;s[m.t1].ga+=g2;s[m.t2].gf+=g2;s[m.t2].ga+=g1;if(g1>g2)s[m.t1].pts+=3;else if(g2>g1)s[m.t2].pts+=3;else{s[m.t1].pts++;s[m.t2].pts++;}}Object.values(s).forEach(x=>x.gd=x.gf-x.ga);return Object.values(s).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf);}

const PH={S:0,PK:1,PR:2,LV:3,TB:4,KP:5,KL:6,PEN:7,CH:8};
const KN={r32:"RONDA DE 32",r16:"OCTAVOS DE FINAL",qf:"CUARTOS DE FINAL",sf:"SEMIFINALES",final:"GRAN FINAL"};
const KNX={r32:"r16",r16:"qf",qf:"sf",sf:"final",final:null};

/* ═══ CANVAS PITCH — 60fps with requestAnimationFrame ═══ */
function CanvasPitch({events,matchMinute,t1,t2,finished}){
  const canvasRef=useRef(null);
  const stateRef=useRef({bx:200,by:120,tx:200,ty:120,players:[],goalFlash:0,goalSide:null});

  // Generate stable player positions (seeded from team names)
  const playersRef=useRef(null);
  if(!playersRef.current){
    const ps=[];
    // Team1 (left side, blue): GK + 4 def + 3 mid + 3 fwd
    const t1x=[20, 60,60,60,60, 130,130,130, 190,190,190];
    const t1y=[120, 50,90,150,200, 60,120,180, 70,120,170];
    t1x.forEach((x,i)=>ps.push({x,y:t1y[i],team:1,baseX:x,baseY:t1y[i]}));
    // Team2 (right side, red): mirror
    t1x.forEach((x,i)=>ps.push({x:400-x,y:t1y[i],team:2,baseX:400-x,baseY:t1y[i]}));
    playersRef.current=ps;
  }

  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const ctx=canvas.getContext("2d");
    const W=400,H=240;
    let raf;
    const st=stateRef.current;

    // Determine ball target based on match events
    function updateTarget(){
      if(finished){st.tx=200;st.ty=120;return;}
      const m=matchMinute;
      const nextGoal=events.find(e=>e.mn>m&&e.mn<=m+4);
      const nowGoal=events.find(e=>e.mn===m);
      if(nowGoal){
        // Ball at goal!
        st.tx=nowGoal.tm===t1?385:15;st.ty=100+((m*17)%40);
        st.goalFlash=30;st.goalSide=nowGoal.tm===t1?"R":"L";
      }else if(nextGoal){
        const dist=nextGoal.mn-m;
        if(nextGoal.tm===t1){st.tx=200+((4-dist)*50);st.ty=80+((m*13)%80);}
        else{st.tx=200-((4-dist)*50);st.ty=80+((m*13)%80);}
      }else{
        // Midfield play
        st.tx=120+Math.sin(m*0.4)*80+Math.cos(m*0.7)*40;
        st.ty=70+Math.sin(m*0.6)*50+Math.cos(m*0.3)*30;
      }
      st.tx=Math.max(10,Math.min(390,st.tx));
      st.ty=Math.max(15,Math.min(225,st.ty));
    }

    function draw(){
      updateTarget();
      // Smooth ball movement
      st.bx+=(st.tx-st.bx)*0.08;
      st.by+=(st.ty-st.by)*0.08;
      if(st.goalFlash>0)st.goalFlash--;

      // Move players toward ball area
      const ps=playersRef.current;
      ps.forEach(p=>{
        const pullX=p.baseX+(st.bx-200)*0.15*(p.team===1?1:1);
        const pullY=p.baseY+(st.by-120)*0.1;
        p.x+=(pullX-p.x)*0.04+Math.sin(Date.now()*0.003+p.baseX)*0.5;
        p.y+=(pullY-p.y)*0.04+Math.cos(Date.now()*0.004+p.baseY)*0.4;
        p.x=Math.max(5,Math.min(395,p.x));
        p.y=Math.max(5,Math.min(235,p.y));
      });

      // Clear
      ctx.fillStyle="#1a6b1a";ctx.fillRect(0,0,W,H);
      // Field lines
      ctx.strokeStyle="#2a8a2a";ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(200,0);ctx.lineTo(200,H);ctx.stroke();
      ctx.beginPath();ctx.arc(200,120,35,0,Math.PI*2);ctx.stroke();
      ctx.fillStyle="#2a8a2a";ctx.beginPath();ctx.arc(200,120,3,0,Math.PI*2);ctx.fill();
      // Penalty areas
      ctx.strokeRect(0,55,55,130);ctx.strokeRect(345,55,55,130);
      ctx.strokeRect(0,80,22,80);ctx.strokeRect(378,80,22,80);
      // Goals
      ctx.fillStyle="rgba(255,255,255,0.5)";ctx.fillRect(0,100,3,40);ctx.fillRect(397,100,3,40);

      // Goal flash
      if(st.goalFlash>0){
        const gx=st.goalSide==="L"?20:380;
        ctx.fillStyle=`rgba(255,215,0,${st.goalFlash/30*0.4})`;
        ctx.beginPath();ctx.arc(gx,120,50,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#ffd700";ctx.font="bold 18px sans-serif";ctx.textAlign="center";
        ctx.globalAlpha=st.goalFlash/30;
        ctx.fillText("¡GOOOL!",200,125);
        ctx.globalAlpha=1;
      }

      // Players
      ps.forEach(p=>{
        ctx.fillStyle=p.team===1?"#4488ff":"#ff4455";
        ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.fill();
        ctx.fillStyle=p.team===1?"#2266dd":"#cc2233";
        ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.fill();
        // Shirt outline
        ctx.strokeStyle=p.team===1?"#6699ff":"#ff6677";ctx.lineWidth=1;
        ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.stroke();
      });

      // Find nearest player to ball - draw "pass line"
      let nearest=null,minD=Infinity;
      ps.forEach(p=>{const d=Math.hypot(p.x-st.bx,p.y-st.by);if(d<minD){minD=d;nearest=p;}});
      if(nearest&&minD<60){
        ctx.strokeStyle="rgba(255,255,255,0.15)";ctx.lineWidth=1;ctx.setLineDash([3,3]);
        ctx.beginPath();ctx.moveTo(nearest.x,nearest.y);ctx.lineTo(st.bx,st.by);ctx.stroke();
        ctx.setLineDash([]);
      }

      // Ball shadow
      ctx.fillStyle="rgba(0,0,0,0.2)";ctx.beginPath();ctx.ellipse(st.bx+1,st.by+2,5,3,0,0,Math.PI*2);ctx.fill();
      // Ball
      ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(st.bx,st.by,4.5,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle="#555";ctx.lineWidth=0.8;ctx.beginPath();ctx.arc(st.bx,st.by,4.5,0,Math.PI*2);ctx.stroke();

      // Team labels
      ctx.fillStyle="rgba(255,255,255,0.25)";ctx.font="bold 9px sans-serif";
      ctx.textAlign="center";ctx.fillText(t1,70,14);ctx.fillText(t2,330,14);
      ctx.fillStyle="rgba(255,255,255,0.12)";ctx.font="7px sans-serif";
      ctx.fillText("→ ataca",70,228);ctx.fillText("ataca ←",330,228);

      raf=requestAnimationFrame(draw);
    }
    raf=requestAnimationFrame(draw);
    return()=>cancelAnimationFrame(raf);
  },[matchMinute,finished]);

  return <canvas ref={canvasRef} width={400} height={240} style={{width:"100%",borderRadius:8,border:"1px solid #ffffff0a",display:"block"}}/>;
}

/* ═══ PENALTY SCREEN ═══ */
function PenScreen({m,pens,onDone}){
  const[step,sStep]=useState(0);const tmr=useRef(null);
  useEffect(()=>{tmr.current=setInterval(()=>{sStep(s=>{const n=s+1;if(n>pens.length){clearInterval(tmr.current);setTimeout(onDone,1200);return s;}return n;});},900);return()=>clearInterval(tmr.current);},[]);
  const s1=pens.slice(0,step).filter(p=>p.tm===m.t1&&p.goal).length,s2=pens.slice(0,step).filter(p=>p.tm===m.t2&&p.goal).length;
  return (<div style={{background:"#0b0f1e",borderRadius:12,border:"1.5px solid #ffd70055",overflow:"hidden",maxWidth:500,margin:"0 auto"}}>
    <div style={{background:"#ffd70012",padding:"8px",textAlign:"center",fontSize:12,fontWeight:800,color:"#ffd700",letterSpacing:2}}>⚡ PENALES ⚡</div>
    <div style={{display:"flex",alignItems:"center",padding:"10px 14px"}}>
      <div style={{flex:1,display:"flex",alignItems:"center",gap:6}}><Fg t={m.t1} s={22}/><b style={{fontSize:13}}>{m.t1}</b></div>
      <div style={{fontSize:30,fontWeight:900,color:"#ffd700",fontFamily:"monospace",minWidth:60,textAlign:"center"}}>{s1}:{s2}</div>
      <div style={{flex:1,display:"flex",alignItems:"center",gap:6,justifyContent:"flex-end"}}><b style={{fontSize:13}}>{m.t2}</b><Fg t={m.t2} s={22}/></div>
    </div>
    <div style={{padding:"4px 12px 10px",display:"flex",gap:4,flexWrap:"wrap",justifyContent:"center"}}>
      {pens.slice(0,step).map((p,i)=>(<div key={i} style={{fontSize:10,padding:"2px 6px",borderRadius:4,background:p.goal?"#ffd70015":"#ef444415",color:p.goal?"#ffd700":"#ef4444"}}>{p.goal?"✅":"❌"} {p.pl}</div>))}
    </div>
  </div>);
}

/* ═══ MATCH CARD ═══ */
const MC=memo(({m,minute,gP,hasP,showPitch})=>{
  const g1=m.ev.filter(e=>e.tm===m.t1&&e.mn<=minute),g2=m.ev.filter(e=>e.tm===m.t2&&e.mn<=minute),ip=hasP(m.t1,m.t2),fin=minute>=90;
  return (<div style={{background:"#0b0f1e",borderRadius:12,border:`1.5px solid ${ip?"#c4122f44":"#ffffff08"}`,overflow:"hidden"}}>
    <div style={{display:"flex",justifyContent:"space-between",padding:"4px 10px",background:ip?"#c4122f08":"#ffffff02",fontSize:9,color:"#556"}}><span>{m.gk?"GRUPO "+m.gk:""}</span><span>{m.venue}</span></div>
    <div style={{display:"flex",alignItems:"center",padding:"8px 12px"}}>
      <div style={{flex:1,display:"flex",alignItems:"center",gap:6}}><Fg t={m.t1} s={22}/><div><div style={{fontWeight:800,fontSize:12}}>{m.t1}</div>{gP(m.t1)&&<div style={{background:"#c4122f",color:"#fff",padding:"0 5px",borderRadius:6,fontSize:7,fontWeight:800,display:"inline-block"}}>{gP(m.t1)}</div>}</div></div>
      <div style={{textAlign:"center",minWidth:60}}><div style={{fontSize:26,fontWeight:900,color:"#ffd700",fontFamily:"monospace",lineHeight:1}}>{g1.length}<span style={{color:"#333"}}>:</span>{g2.length}</div><div style={{fontSize:9,color:fin?"#4ade80":"#c4122f",fontWeight:700,marginTop:2}}>{fin?"FINAL":minute+"'"}</div></div>
      <div style={{flex:1,display:"flex",alignItems:"center",gap:6,justifyContent:"flex-end"}}><div style={{textAlign:"right"}}><div style={{fontWeight:800,fontSize:12}}>{m.t2}</div>{gP(m.t2)&&<div style={{background:"#c4122f",color:"#fff",padding:"0 5px",borderRadius:6,fontSize:7,fontWeight:800,display:"inline-block"}}>{gP(m.t2)}</div>}</div><Fg t={m.t2} s={22}/></div>
    </div>
    {showPitch&&<div style={{padding:"0 8px 6px"}}><CanvasPitch events={m.ev} matchMinute={minute} t1={m.t1} t2={m.t2} finished={fin}/></div>}
    <div style={{display:"flex",borderTop:"1px solid #ffffff06"}}>
      <div style={{flex:1,padding:"4px 8px",borderRight:"1px solid #ffffff04"}}>{g1.length===0?<div style={{fontSize:9,color:"#333",textAlign:"center"}}>—</div>:g1.map((e,i)=><div key={i} style={{fontSize:10,color:"#ffd700",padding:"1px 0"}}>⚽ <b>{e.pl}</b> <span style={{color:"#556"}}>{e.mn}'</span></div>)}</div>
      <div style={{flex:1,padding:"4px 8px"}}>{g2.length===0?<div style={{fontSize:9,color:"#333",textAlign:"center"}}>—</div>:g2.map((e,i)=><div key={i} style={{fontSize:10,color:"#ffd700",padding:"1px 0",textAlign:"right"}}><span style={{color:"#556"}}>{e.mn}'</span> <b>{e.pl}</b> ⚽</div>)}</div>
    </div>
  </div>);
});

/* ═══ MAIN ═══ */
export default function WC(){
  const[ph,sPh]=useState(PH.S);const[nP,sNP]=useState(2);const[pN,sPN]=useState({});const[pT,sPT]=useState({});const[pk,sPk]=useState(0);const[mD,sMD]=useState({});const[dMD,sDMD]=useState(0);const[mn,sMn]=useState(0);const[lv,sLv]=useState(false);const[kk,sKk]=useState("r32");const[kM,sKM]=useState({});const[ch,sCh]=useState(null);const[cMD,sCMD]=useState(0);const[penData,sPenData]=useState(null);const tmr=useRef(null);const tk=Object.values(pT);
  const gP=useMemo(()=>t=>{for(const[i,x]of Object.entries(pT))if(x===t)return pN[i]||`J${+i+1}`;return null;},[pT,pN]);
  const hasP=useMemo(()=>(a,b)=>tk.includes(a)||tk.includes(b),[tk]);
  const gSt=(gk,n)=>calcSt(GR[gk],(mD[gk]||[]).slice(0,n));
  function genAll(){const d={};Object.entries(GR).forEach(([gk,gt])=>{d[gk]=getMDs(gt).map(md=>md.map(([a,b],j)=>({t1:a,t2:b,venue:VEN[gk][j%2],ev:genEv(a,b)})));});sMD(d);}

  // 20 SEC match: tick minute every 222ms, canvas runs at 60fps independently
  useEffect(()=>{if((ph===PH.LV||ph===PH.KL)&&lv){let m=0;tmr.current=setInterval(()=>{m++;sMn(m);if(m>=90){clearInterval(tmr.current);sLv(false);}},222);return()=>clearInterval(tmr.current);};},[ph,lv]);

  const LH=({label,fin})=>(<div style={{background:"#0c0610",padding:"10px 14px",textAlign:"center",borderBottom:"2px solid #c4122f"}}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>{!fin&&<div style={{width:8,height:8,borderRadius:"50%",background:"#ef4444"}}/>}<h1 style={{fontSize:15,fontWeight:900,color:"#fff",margin:0,letterSpacing:2}}>{fin?"FINALIZADO":"EN VIVO"} — {label}</h1><div style={{background:"#c4122f22",color:"#ff6b7a",padding:"3px 10px",borderRadius:6,fontWeight:800,fontSize:13,fontFamily:"monospace"}}>{fin?"FT":mn+"'"}</div></div>
    <div style={{marginTop:5,height:4,background:"#ffffff0a",borderRadius:4,overflow:"hidden",maxWidth:400,margin:"5px auto 0"}}><div style={{width:`${(mn/90)*100}%`,height:"100%",background:"linear-gradient(90deg,#c4122f,#ffd700)",borderRadius:4}}/></div></div>);

  /* SETUP */
  if(ph===PH.S)return (<div style={Z.app}><div style={Z.hdr}><h1 style={{fontSize:26,fontWeight:900,color:"#ffd700",margin:0,letterSpacing:5}}>MUNDIA</h1><p style={{fontSize:10,color:"#c4122f",letterSpacing:6,margin:"2px 0",fontWeight:800}}>POR ADMIN</p></div><div style={Z.ctr}><div style={Z.card}>
    <div style={{fontSize:64,textAlign:"center"}}>🏆</div><h2 style={{color:"#ffd700",textAlign:"center",margin:"6px 0",fontSize:16,letterSpacing:3}}>FIFA WORLD CUP 2026</h2><p style={{color:"#667",textAlign:"center",margin:"0 0 18px",fontSize:11}}>48 selecciones · Simulación en vivo con cancha</p>
    <p style={{color:"#889",fontSize:9,textAlign:"center",letterSpacing:2,marginBottom:6}}>JUGADORES</p>
    <div style={{display:"flex",gap:5,justifyContent:"center",marginBottom:14}}>{[1,2,3,4,5,6].map(n=><button key={n} onClick={()=>sNP(n)} style={{padding:"6px 15px",borderRadius:6,border:"none",cursor:"pointer",fontSize:13,fontWeight:800,background:nP===n?"#c4122f":"#ffffff0a",color:nP===n?"#fff":"#999"}}>{n}</button>)}</div>
    {Array.from({length:nP}).map((_,i)=><input key={i} style={Z.inp} placeholder={`Jugador ${i+1}`} value={pN[i]||""} onChange={e=>sPN(p=>({...p,[i]:e.target.value}))}/>)}
    <button style={Z.btn1} onClick={()=>{sPk(0);sPh(PH.PK);}}>⚽ INICIAR</button></div></div></div>);

  /* PICK */
  if(ph===PH.PK){return (<div style={Z.app}><div style={Z.hdr}><h1 style={Z.ttl}>ELEGÍ TU SELECCIÓN</h1><p style={Z.sub}>{pN[pk]||`Jugador ${pk+1}`} — {pk+1}/{nP}</p></div>
    <div style={{maxWidth:1100,margin:"0 auto",padding:"10px 8px"}}><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:8}}>
      {Object.entries(GR).map(([gk,gt])=>(<div key={gk} style={Z.gCard}><div style={Z.gLbl}>GRUPO {gk}</div>{gt.map(t=>{const tkn=tk.includes(t);return (<div key={t} onClick={()=>{if(tkn)return;const nx={...pT,[pk]:t};sPT(nx);if(pk<nP-1)sPk(pk+1);else{sPT(nx);genAll();sPh(PH.PR);}}} style={{display:"flex",alignItems:"center",padding:"5px 6px",borderRadius:6,border:"1px solid #ffffff08",marginBottom:2,opacity:tkn?.2:1,cursor:tkn?"default":"pointer",background:pT[pk]===t?"#c4122f22":"transparent"}}><Fg t={t} s={18}/><span style={{fontWeight:600,fontSize:12,marginLeft:6}}>{t}</span></div>);})}</div>))}
    </div></div></div>);}

  /* PREVIEW / TABLE */
  if(ph===PH.PR||ph===PH.TB){const isTbl=ph===PH.TB;return (<div style={Z.app}><div style={Z.hdr}><h1 style={{fontSize:14,fontWeight:900,color:"#ffd700",margin:0,letterSpacing:3}}>MUNDIA <span style={{color:"#c4122f"}}>por Admin</span></h1><p style={Z.sub}>{isTbl?`POSICIONES — J${dMD}`:"FASE DE GRUPOS"}</p></div>
    <div style={{maxWidth:1100,margin:"0 auto",padding:"10px 8px"}}>
    <div style={{display:"flex",gap:4,flexWrap:"wrap",justifyContent:"center",marginBottom:10}}>{Object.entries(pT).map(([i,t])=><div key={i} style={Z.pChip}><Fg t={t} s={12}/><b style={{marginLeft:4,fontSize:10}}>{pN[i]||`J${+i+1}`}: {t}</b></div>)}</div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:8}}>
      {Object.entries(GR).map(([gk,gt])=>{const st=isTbl?gSt(gk,dMD):null;return (<div key={gk} style={Z.gCard}><div style={Z.gLbl}>GRUPO {gk}</div>
        {isTbl?(<><div style={{display:"grid",gridTemplateColumns:"18px 1fr 22px 22px 22px 28px",fontSize:9,color:"#556",padding:"1px 4px",fontWeight:700}}><div>#</div><div>SEL</div><div>PJ</div><div>DG</div><div>GF</div><div>Pts</div></div>
          {st.map((s,i)=>(<div key={s.team} style={{display:"grid",gridTemplateColumns:"18px 1fr 22px 22px 22px 28px",fontSize:10,padding:"3px 4px",borderRadius:4,background:tk.includes(s.team)?"#c4122f14":"transparent",alignItems:"center"}}>
            <div style={{color:i<2?"#4ade80":i===2?"#eab308":"#667",fontWeight:800}}>{i+1}</div>
            <div style={{display:"flex",alignItems:"center",gap:3,overflow:"hidden"}}><Fg t={s.team} s={12}/><span style={{fontWeight:600,fontSize:10,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{s.team}</span>{gP(s.team)&&<span style={Z.badge}>{gP(s.team)}</span>}</div>
            <div>{s.pj}</div><div style={{color:s.gd>0?"#4ade80":s.gd<0?"#f87171":"#667"}}>{s.gd>0?"+":""}{s.gd}</div><div>{s.gf}</div><div style={{fontWeight:800,color:"#ffd700"}}>{s.pts}</div>
          </div>))}</>):(gt.map(t=>(<div key={t} style={{display:"flex",alignItems:"center",padding:"4px 5px",borderRadius:5,border:"1px solid #ffffff06",marginBottom:2}}><Fg t={t} s={14}/><span style={{fontWeight:600,fontSize:11,marginLeft:5}}>{t}</span>{gP(t)&&<span style={Z.badge}>{gP(t)}</span>}</div>)))}
      </div>);})}
    </div>
    <div style={{textAlign:"center",marginTop:14}}>{dMD<3?<button style={Z.btn1} onClick={()=>{sCMD(dMD);sMn(0);sLv(true);sPh(PH.LV);}}>⚽ JUGAR JORNADA {dMD+1}</button>:<button style={Z.btnG} onClick={goKO}>🏆 ELIMINATORIAS</button>}</div>
  </div></div>);}

  /* LIVE */
  if(ph===PH.LV){const md=cMD,fin=mn>=90,pMs=[];Object.entries(mD).forEach(([gk,mds])=>{if(mds[md])mds[md].forEach(m=>{if(hasP(m.t1,m.t2))pMs.push({...m,gk});});});
    return (<div style={Z.app}><LH label={`JORNADA ${md+1}`} fin={fin}/><div style={{maxWidth:800,margin:"0 auto",padding:"10px 8px"}}>
      <div style={{display:"grid",gap:10,gridTemplateColumns:pMs.length>1?"1fr 1fr":"1fr"}}>{pMs.map(m=><MC key={m.t1+m.t2} m={m} minute={mn} gP={gP} hasP={hasP} showPitch={true}/>)}</div>
      {pMs.length===0&&<div style={{textAlign:"center",color:"#556",padding:30}}>No hay partidos de tus selecciones</div>}
      {fin&&<div style={{textAlign:"center",marginTop:14}}><button style={Z.btn1} onClick={()=>{sDMD(d=>d+1);sPh(PH.TB);}}>📊 POSICIONES</button></div>}</div></div>);}

  /* KO */
  function goKO(){const a={};Object.keys(GR).forEach(g=>{a[g]=gSt(g,3);});const w=Object.values(a).map(s=>s[0].team),r=Object.values(a).map(s=>s[1].team),t=Object.entries(a).map(([,s])=>s[2]).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf).slice(0,8).map(x=>x.team),al=[...w,...r,...t].sort(()=>Math.random()-.5),ms=[];for(let i=0;i<al.length;i+=2)if(i+1<al.length)ms.push({t1:al[i],t2:al[i+1],venue:Object.values(VEN).flat()[i%16],ev:genEv(al[i],al[i+1])});sKM({r32:ms});sKk("r32");sPh(PH.KP);}
  const showAll=kk==="qf"||kk==="sf"||kk==="final";

  if(ph===PH.KP){const ms=kM[kk]||[],vis=showAll?ms:ms.filter(m=>hasP(m.t1,m.t2)),oth=showAll?[]:ms.filter(m=>!hasP(m.t1,m.t2));
    return (<div style={Z.app}><div style={Z.hdr}><h1 style={{fontSize:14,fontWeight:900,color:"#ffd700",margin:0,letterSpacing:3}}>MUNDIA <span style={{color:"#c4122f"}}>por Admin</span></h1><p style={Z.sub}>🏆 {KN[kk]}</p></div>
    <div style={{maxWidth:850,margin:"0 auto",padding:"10px 8px"}}>
      <div style={{display:"flex",gap:4,flexWrap:"wrap",justifyContent:"center",marginBottom:10}}>{Object.entries(pT).map(([i,t])=><div key={i} style={Z.pChip}><Fg t={t} s={12}/><b style={{marginLeft:4,fontSize:10}}>{pN[i]||`J${+i+1}`}: {t}</b></div>)}</div>
      <div style={{display:"grid",gridTemplateColumns:vis.length>3?"1fr 1fr":"1fr",gap:8,maxWidth:vis.length<=2?500:"none",margin:"0 auto"}}>
        {vis.map((m,i)=>(<div key={i} style={{background:"#0b0f1e",borderRadius:10,border:"1.5px solid #ffd70033",padding:12}}>
          <div style={{display:"flex",alignItems:"center"}}><div style={{flex:1,display:"flex",alignItems:"center",gap:6}}><Fg t={m.t1} s={22}/><div><div style={{fontWeight:700,fontSize:12}}>{m.t1}</div>{gP(m.t1)&&<span style={Z.badge}>{gP(m.t1)}</span>}</div></div><div style={{fontSize:14,fontWeight:800,color:"#445"}}>VS</div><div style={{flex:1,display:"flex",alignItems:"center",gap:6,justifyContent:"flex-end"}}><div style={{textAlign:"right"}}><div style={{fontWeight:700,fontSize:12}}>{m.t2}</div>{gP(m.t2)&&<span style={Z.badge}>{gP(m.t2)}</span>}</div><Fg t={m.t2} s={22}/></div></div>
          <div style={{fontSize:8,color:"#445",textAlign:"center",marginTop:3}}>{m.venue}</div></div>))}
      </div>
      {oth.length>0&&<div style={{marginTop:10,background:"#ffffff03",borderRadius:8,padding:8}}><div style={{fontSize:9,color:"#556",letterSpacing:2,marginBottom:4}}>OTROS</div><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{oth.map((m,i)=><div key={i} style={{fontSize:9,color:"#778",background:"#ffffff05",padding:"2px 6px",borderRadius:4,display:"flex",alignItems:"center",gap:2}}><Fg t={m.t1} s={10}/> vs <Fg t={m.t2} s={10}/></div>)}</div></div>}
      <div style={{textAlign:"center",marginTop:14}}><button style={kk==="final"?Z.btnG:Z.btn1} onClick={()=>{sMn(0);sLv(true);sPh(PH.KL);}}>{kk==="final"?"🏆 GRAN FINAL":"⚽ SIMULAR "+KN[kk]}</button></div>
    </div></div>);}

  if(ph===PH.KL){const ms=kM[kk]||[],fin=mn>=90,vis=showAll?ms:ms.filter(m=>hasP(m.t1,m.t2));
    return (<div style={Z.app}><LH label={KN[kk]} fin={fin}/><div style={{maxWidth:850,margin:"0 auto",padding:"10px 8px"}}>
      <div style={{display:"grid",gap:10,gridTemplateColumns:vis.length>2?"1fr 1fr":"1fr",maxWidth:vis.length===1?500:"none",margin:"0 auto"}}>{vis.map(m=><MC key={m.t1+m.t2} m={m} minute={mn} gP={gP} hasP={hasP} showPitch={true}/>)}</div>
      {vis.length===0&&<div style={{textAlign:"center",color:"#556",padding:30}}>Tu selección fue eliminada</div>}
      {fin&&<div style={{textAlign:"center",marginTop:14}}><button style={Z.btnG} onClick={()=>{
        const humanTie=ms.find(m=>hasP(m.t1,m.t2)&&m.ev.filter(e=>e.tm===m.t1).length===m.ev.filter(e=>e.tm===m.t2).length);
        if(humanTie){sPenData({match:humanTie,pens:genPens(humanTie.t1,humanTie.t2),allMs:ms});sPh(PH.PEN);return;}
        advKO(ms);
      }}>▶ {KNX[kk]?KN[KNX[kk]]:"CAMPEÓN"}</button></div>}
    </div></div>);}

  if(ph===PH.PEN&&penData){return (<div style={Z.app}><div style={Z.hdr}><h1 style={{fontSize:14,fontWeight:900,color:"#ffd700",margin:0,letterSpacing:3}}>MUNDIA <span style={{color:"#c4122f"}}>por Admin</span></h1><p style={Z.sub}>⚡ PENALES</p></div>
    <div style={{maxWidth:520,margin:"0 auto",padding:"14px 10px"}}><PenScreen m={penData.match} pens={penData.pens} onDone={()=>{
      const p=penData.pens,m=penData.match,s1=p.filter(x=>x.tm===m.t1&&x.goal).length,s2=p.filter(x=>x.tm===m.t2&&x.goal).length;
      const w=s1>s2?m.t1:m.t2;const ms2=penData.allMs.map(x=>x===m?{...x,penWinner:w}:x);advKO(ms2);sPenData(null);
    }}/></div></div>);}

  function advKO(ms){const ws=ms.map(m=>{if(m.penWinner)return m.penWinner;const g1=m.ev.filter(e=>e.tm===m.t1).length,g2=m.ev.filter(e=>e.tm===m.t2).length;return g1>g2?m.t1:g2>g1?m.t2:Math.random()<.5?m.t1:m.t2;});const nk=KNX[kk];if(!nk||ws.length===1){sCh(ws[0]);sPh(PH.CH);return;}const nm=[];for(let i=0;i<ws.length;i+=2)if(i+1<ws.length)nm.push({t1:ws[i],t2:ws[i+1],venue:Object.values(VEN).flat()[i%16],ev:genEv(ws[i],ws[i+1])});sKM(p=>({...p,[nk]:nm}));sKk(nk);sPh(PH.KP);}

  if(ph===PH.CH){const cp=gP(ch);return (<div style={Z.app}><div style={{background:"linear-gradient(90deg,#5c4200,#ffd700,#5c4200)",padding:"14px",textAlign:"center"}}><h1 style={{fontSize:20,fontWeight:900,color:"#0a0e27",margin:0}}>🏆 CAMPEÓN DEL MUNDO 🏆</h1><p style={{fontSize:9,color:"#0a0e27",letterSpacing:4,margin:"3px 0 0",fontWeight:700}}>METLIFE STADIUM · 19 JUL 2026</p></div>
    <div style={Z.ctr}><div style={{background:"#ffd70008",borderRadius:16,padding:24,border:"2px solid #ffd700",textAlign:"center",maxWidth:400,width:"100%"}}>
      <div style={{margin:"12px 0"}}><Fg t={ch} s={80}/></div><h1 style={{color:"#ffd700",fontSize:28,margin:"8px 0",letterSpacing:3}}>{ch}</h1><div style={{fontSize:50}}>🏆</div>
      {cp&&<div style={{background:"#ffd70015",borderRadius:12,padding:12,marginTop:8}}><div style={{fontSize:18,fontWeight:900,color:"#ffd700"}}>🎉 ¡FELICIDADES {cp}! 🎉</div><p style={{color:"#aab",margin:"4px 0 0",fontSize:12}}>¡Campeón del mundo!</p></div>}
      {!cp&&<p style={{color:"#889",fontSize:11,marginTop:8}}>Ningún humano ganó esta vez</p>}
      <button style={{...Z.btn1,marginTop:16}} onClick={()=>{sPh(PH.S);sPT({});sPN({});sMD({});sKM({});sCh(null);sDMD(0);sCMD(0);sPenData(null);}}>🔄 JUGAR DE NUEVO</button>
    </div></div></div>);}
  return null;
}
const Z={app:{minHeight:"100vh",background:"linear-gradient(160deg,#050810,#0a1020,#0d1424)",color:"#dde",fontFamily:"'Segoe UI',sans-serif",overflowX:"hidden"},hdr:{background:"#0a0e1a",padding:"10px 14px 8px",textAlign:"center",borderBottom:"2px solid #c4122f"},ttl:{fontSize:16,fontWeight:900,color:"#fff",letterSpacing:2,margin:0,textTransform:"uppercase"},sub:{fontSize:9,color:"#c4122f",letterSpacing:4,margin:"2px 0 0",textTransform:"uppercase",fontWeight:700},ctr:{display:"flex",justifyContent:"center",padding:"20px 12px"},card:{background:"#ffffff05",borderRadius:14,padding:22,border:"1px solid #ffffff0a",maxWidth:400,width:"100%"},inp:{background:"#ffffff08",border:"1px solid #ffffff14",borderRadius:7,padding:"8px 12px",color:"#fff",fontSize:13,width:"100%",boxSizing:"border-box",outline:"none",marginBottom:6},btn1:{background:"linear-gradient(135deg,#c4122f,#dd1e3e)",color:"#fff",border:"none",borderRadius:8,padding:"10px 24px",fontSize:12,fontWeight:800,cursor:"pointer",letterSpacing:1.5,textTransform:"uppercase",display:"inline-block",marginTop:4},btnG:{background:"linear-gradient(135deg,#9a7000,#ffd700)",color:"#0a0e27",border:"none",borderRadius:8,padding:"10px 24px",fontSize:12,fontWeight:900,cursor:"pointer",letterSpacing:1.5,textTransform:"uppercase",display:"inline-block"},gCard:{background:"#ffffff03",borderRadius:10,padding:8,border:"1px solid #ffffff06"},gLbl:{fontSize:9,color:"#c4122f",letterSpacing:3,fontWeight:800,marginBottom:4},badge:{background:"#c4122f",color:"#fff",padding:"0 5px",borderRadius:6,fontSize:7,fontWeight:800,marginLeft:3,whiteSpace:"nowrap"},pChip:{background:"#ffd70009",border:"1px solid #ffd70022",borderRadius:14,padding:"3px 10px",display:"flex",alignItems:"center"}};
