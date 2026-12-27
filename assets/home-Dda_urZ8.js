import"./modulepreload-polyfill-B5Qt9EMX.js";import{c as Kt}from"./collection-CxWvkY7y.js";const zt="M2 200 56 4Q57 0 61 0H122Q126 0 127 4L181 200H129L119 160H64L54 200ZM74 119H109L91.5 45Z",Xt=[184,172,184,151,200,207,176],Yt=[10,11,-13,1,9,10,0],Nt=[zt,"M5 200V0H54L119 114V0H166V200H117L52 87V200Z",zt,"M0 0H151V43H101V200H50V43H0Z","M100 -3A99 103 0 1 1 99.99 -3ZM100 27A72 73 0 1 0 100.01 27Z","M6 200V0H67L103.5 113L140 0H201V200H155V72L120 183H87L52 72V200Z","M0 0H55L88 77L121 0H176L113 123V200H63V123Z"],Ot=[[[91,18],[29,182]],[[28,18],[143,182]],[[154,182]],[[18,21],[133,21]],[],[[29,182],[178,18]],[[88,182]]],Qt=`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
  <linearGradient id="lacquer" x2=".1" y2="1"><stop stop-color="#294bd2"/><stop offset=".42" stop-color="#0e2eac"/><stop offset=".78" stop-color="#0a2186"/><stop offset="1" stop-color="#071764"/></linearGradient>
  <linearGradient id="filet" x1=".2" y1="0" x2=".65" y2=".84"><stop stop-color="#9fbaff"/><stop offset=".25" stop-color="#4166e1"/><stop offset=".81" stop-color="#1130a2"/><stop offset="1" stop-color="#030f50"/></linearGradient>
  <linearGradient id="steel" x2=".55" y2="1"><stop stop-color="#716453"/><stop offset=".28" stop-color="#fffdf6"/><stop offset=".48" stop-color="#9c9388"/><stop offset=".69" stop-color="#dcd5c8"/><stop offset="1" stop-color="#7d7167"/></linearGradient>
  <radialGradient id="chrome" cx=".3" cy=".23" r=".8"><stop stop-color="#fff"/><stop offset=".18" stop-color="#f5ece0"/><stop offset=".38" stop-color="#a89f94"/><stop offset=".55" stop-color="#483e37"/><stop offset=".79" stop-color="#272321"/><stop offset="1" stop-color="#c6b7a3"/></radialGradient>
  <linearGradient id="wire" x2="1" y2="0"><stop stop-color="#ad2103"/><stop offset=".08" stop-color="#ef3706"/><stop offset=".19" stop-color="#ff6d22"/><stop offset=".51" stop-color="#fe3d04"/><stop offset=".85" stop-color="#ea2b02"/><stop offset="1" stop-color="#851600"/></linearGradient>
  <g id="bolt"><circle r="7.4" fill="#001368" stroke="#3659d3"/><circle r="5.65" fill="url(#steel)" stroke="#040e35"/><path d="M-5 0H5" stroke="#392d28" stroke-width="1.65"/><path d="M-5 1H5" stroke="white" stroke-width=".6"/></g>
</defs></svg>`;function qt(e){const o=e?"M132 26C132 51 18 57 18 85M132 85C132 110 18 116 18 144M132 144C132 157 109 164 79 174":"M18 26C18 -2 132 0 132 26M18 85C18 111 132 58 132 85M18 144C18 170 132 117 132 144";return`<g class="coil" fill="none" stroke-linecap="round">
  <path d="${o}" stroke="#7c1000" stroke-width="17" transform="translate(0 2)"/>
  <path d="${o}" stroke="${e?"url(#wire)":"#bc2403"}" stroke-width="16"/>
  <path d="${o}" transform="translate(0 -3)" stroke="#ff9463" stroke-width="3.8" opacity=".82"/>
  <path d="${o}" transform="translate(0 -3.8)" stroke="#fff7cd" stroke-width="1.35" opacity=".86"/></g>`}function Ut(){return`<g transform="translate(100 100)">
  <circle r="77" fill="#151515" stroke="url(#steel)" stroke-width="6"/>
  <circle r="69" fill="none" stroke="#9d8050" stroke-width="2"/>
  <g class="race">${Array.from({length:13},(e,o)=>`<g transform="rotate(${o*360/13})"><circle cy="-59" r="13.9" fill="url(#steel)"/><circle cy="-59" r="12" fill="url(#chrome)" transform="rotate(${-o*360/13} 0 -59)"/></g>`).join("")}</g>
  <circle r="43" stroke="url(#steel)" stroke-width="8"/>
  <circle r="35" stroke="#7e746c" fill="url(#steel)" stroke-width="2"/>
  <circle r="30" fill="#262320"/><circle r="27" fill="url(#steel)"/>
  <path d="M-23 0H23" stroke="#301e17" stroke-width="5" transform="rotate(-36)"/>
  </g>`}function _t(e){const o=Nt[e];return`<button class="piece" aria-label="Move letter ${"ANATOMY"[e]}" title="Pull to release" style="--n:${e}" data-i="${e}"><svg viewBox="0 0 ${Xt[e]} 200" preserveAspectRatio="none" fill-rule="evenodd" aria-hidden="true">
  ${e===3?qt(!1):""}
  <path d="${o}" transform="translate(1 6)" stroke-linejoin="round" stroke="#02104a" fill="#051459" stroke-width="1.8"/>
  <path d="${o}" transform="translate(.6 3.4)" stroke-linejoin="round" stroke="#04196f" stroke-width="2" fill="#061971"/>
  <path d="${o}" stroke-linejoin="round" stroke="url(#filet)" stroke-width="3.25" fill="url(#lacquer)"/>
  ${Ot[e].map(([l,s],y)=>`<use href="#bolt" transform="translate(${l} ${s}) rotate(${y*95+e*47-28})"/>`).join("")}
  ${e===3?qt(!0):e===4?Ut():""}</svg></button>`}function Jt(e){return`<svg viewBox="0 0 200 200" class="pinion" aria-hidden="true">
    <polygon points="${Array.from({length:e},(l,s)=>[[0,92],[.22,99],[.57,99],[.78,92]].map(([y,k])=>{const c=(s+y)*Math.PI*2/e;return[(100+k*Math.cos(c)).toFixed(2),(100+k*Math.sin(c)).toFixed(2)].join(",")}).join(" ")).join(" ")}" fill="url(#steel)" stroke="#f5efe1" stroke-width=".8"/>
    <circle cx="100" cy="100" r="82" fill="#38302a" stroke="#877055" stroke-width="4"/>
    ${Array.from({length:6},(l,s)=>`<path d="M92 14h16l-2 73H94Z" fill="url(#steel)" transform="rotate(${60*s} 100 100)"/>`).join("")}
    <circle cx="100" cy="100" r="31" fill="url(#steel)" stroke="#c8b495" stroke-width="4"/>
    <use href="#bolt" transform="translate(100 100) scale(2.6) rotate(35)"/></svg>`}function Zt(e,o,l){const s=-o/2;return Array.from({length:e+ +(o<360)},(y,k)=>{const c=k%5===0;return`<path transform="rotate(${s+k*o/e} 150 150)" d="M150 ${150-l}v${c?11:5}" stroke-width="${c?1.7:.84}"/>`}).join("")}const ut=(e,o)=>Array.from({length:e},(l,s)=>o(s)).join(""),Ht=2*Math.PI;function Mt(e,o,l){const s=e*2.4,y=(w,h)=>[w*Math.cos(h),w*Math.sin(h)].map(L=>L.toFixed(2)).join(" "),k=ut(e,w=>[[0,s-2.9],[.17,s-2.4],[.3,s+2.45],[.55,s+2.45],[.69,s-2.4],[.83,s-2.9]].map(([h,L])=>y(L,(w+h)*Ht/e)).join(" ")+" "),c=ut(o,w=>{const h=Ht*w/o,L=Ht*(w+1)/o;return`M${y(s*.31,h+.23)} L${y(s*.82,h+.075)} A${s*.82} ${s*.82} 0 0 1 ${y(s*.82,L-.075)} L${y(s*.31,L-.23)} A${s*.31} ${s*.31} 0 0 0 ${y(s*.31,h+.23)}Z`}),B="M"+k+"Z"+c;return`<g class="turning" style="animation-duration:${e*.76}s;animation-direction:${l?"reverse":"normal"}">
    <path d="${B}" fill-rule="evenodd" fill="#2c1b0c" transform="translate(1 3)" stroke="#11101b" stroke-width="2"/>
    <path d="${B}" fill-rule="evenodd" fill="url(#${l?"ormolu":"nickel"})" stroke="#ffefce" stroke-width="1.4" stroke-linejoin="round"/>
    <circle r="${s*.86}" fill="none" stroke="#604421" stroke-width=".85"/>
    <circle r="${s*.89}" fill="none" stroke="#fff1ce" stroke-width=".7"/>
    ${ut(o,w=>`<circle transform="rotate(${w*360/o})" cx="${s*.65}" r="${s*.034}" fill="#1e2130" stroke="#e6cc97"/>`)}
    <circle r="${s*.28}" fill="url(#ormolu)" stroke="#ffe6a5"/>
    <circle r="${s*.23}" fill="url(#nickel)" stroke="#5f3717"/>
    <circle r="${s*.14}" fill="#24190f" stroke="#fff9df"/>
    <circle r="${s*.115}" fill="url(#ruby)"/>
  </g>`}const te=`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
  ${[["nickel","#564a42","#fef5e3","#b3a292","#fffdfa","#665c53","#e5d7c7"],["ormolu","#77481b","#ffedac","#c68a41","#ffe2a7","#804919","#d39954"]].map(([e,...o])=>`<linearGradient id="${e}" x2=".74" y2=".84">${o.map((l,s)=>`<stop offset="${s/(o.length-1)}" stop-color="${l}"/>`).join("")}</linearGradient>`).join("")}
  <radialGradient id="ruby" cx=".34" cy=".26" r=".78"><stop stop-color="white"/><stop offset=".17" stop-color="#ff7a34"/><stop offset=".53" stop-color="#ad260a"/><stop offset="1" stop-color="#4b0b04"/></radialGradient>
  <radialGradient id="depth" cx=".61" cy=".63"><stop stop-color="#413830"/><stop offset=".63" stop-color="#141620"/><stop offset="1" stop-color="#050916"/></radialGradient>
  <clipPath id="well"><circle r="214"/></clipPath>
  </defs></svg>`;function Gt(e){return`<div class="regulator ${e}" aria-hidden="true">
    <svg viewBox="0 0 250 250">
      <circle r="235" fill="url(#nickel)" stroke="#aa7d48" stroke-width="1.2"/>
      <circle r="229" fill="none" stroke="#fff4dd" stroke-width="2"/>
      <circle r="224" fill="url(#ormolu)" stroke="#64442b" stroke-width="2"/>
      <circle r="218" fill="url(#depth)" stroke="#ffe9b0" stroke-width="1.4"/>
      <g clip-path="url(#well)">
        <g class="winder">
          <g transform="translate(46 43)">${Mt(46,7,!1)}</g>
          <g transform="translate(196 106) rotate(18)">${Mt(22,5,!0)}</g>
          <g transform="translate(51 216) rotate(12)">${Mt(26,5,!0)}</g>
          <g transform="translate(104 -108)">${Mt(21,5,!0)}</g>
        </g>
        <path d="M-24 4Q8 17 28 33C53 50 46 87 80 106Q98 117 81 139L2 226H-45Z" fill="url(#nickel)" stroke="#45372f" stroke-width="2" transform="translate(-32 0)"/>
        <g transform="translate(24 120) scale(1.85) rotate(-24)"><use href="#bolt"/></g>
        <circle r="208" fill="none" stroke="#0006" stroke-width="10"/>
      </g>
    </svg></div>`}const Tt='<path d="M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10Z"/>',Pt=`<svg viewBox="-22 -22 44 44" class="sol" aria-hidden="true"><circle r="8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle r="4" fill="currentColor"/>${ut(24,e=>`<path transform="rotate(${e*15})" d="M0 -11V${e%2?-15:-20}" stroke="currentColor" stroke-width="1.16"/>`)}</svg>`,ee=te,oe=e=>e===0?Gt("west"):e===6?Gt("east"):"",se=`<span class="meridian" aria-hidden="true">
  <div class="heliograph"></div>
  <div class="arc north"><div class="moonstep"><i class="moon"></i></div></div>
  <div class="arc south"><div class="moonstep"><i class="moon"></i></div></div>
  <div class="daymark">${Pt}<span>XXIV</span><i></i><span>XXV</span><b>☾</b></div>

  <div class="dust">${ut(16,e=>`<svg viewBox="-12 -12 24 24" style="left:${[79,89,92,76,97,8,16,5,18,31,72,62,37,24,85,95][e]}%;top:${[5,20,9,13,31,73,84,62,92,15,71,83,79,66,56,48][e]}%;width:${e%3+.55}vmin;animation-delay:-${e*1.67}s">${Tt}</svg>`)}</div>
</span>`,re=["XXV","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI","XXII","XXIII","XXIV"],ne=`<div class="chapter" aria-hidden="true">
  <div class="totality"></div>
  <div class="ephemeris">
    <div class="corona"></div>
    <div class="hour-script">
      <div class="sunburst">${Pt}</div>
      <span>The 25<sup>th</sup> Hour</span>
      <i></i>
    </div>
  </div>
  <div class="dates">
    <svg viewBox="0 0 300 300">
      <circle cx="150" cy="150" r="149" fill="none" stroke="#f5cc89" stroke-width=".3"/>
      <circle cx="150" cy="150" r="147" fill="none" stroke="#f5cc89" stroke-width=".3"/>
      <g stroke="#ffdb99" opacity=".86">${Zt(125,360,144)}</g>
      ${re.map((e,o)=>`<text text-anchor="middle" transform="rotate(${o*14.4} 150 150)" x="150" y="30" font-size="7.3" font-family="Georgia,serif" fill="${o?"#f7e2bf":"#ff9e61"}">${e}</text>`).join("")}
      <circle cx="150" cy="150" r="114" stroke="#d4b479" stroke-width=".3" fill="none"/>
    </svg>
  </div>
</div>`,ae=`<div class="chart" aria-hidden="true">
   <i></i><i></i><i></i>
   ${ut(14,e=>`<svg viewBox="-12 -12 24 24" style="left:${[21,15,8,48,54,83,86,52,66,98,39,44,4,90][e]}%;top:${[12,22,73,19,73,6,86,16,9,52,81,13,42,17][e]}%;width:${e%3+.75}vmin;animation-delay:-${e*2.1}s">${Tt}</svg>`)}
</div>`,ie=`<div class="legend">
   ${Pt}<h2>The 25th Hour</h2>
   <p>A clockmaker once fitted a wheel with twenty-five teeth where there should have been twenty-four. The clock kept perfect time. It was the workshop that disappeared.</p>
   <p>You’ve found its missing hour. Inside, a key hangs above a spring. Two gold contacts are about to touch. You have an hour to explore what happens in a single keystroke.</p>
 </div>`,le=""+new URL("courier-W2nfP77V.webp",import.meta.url).href;function ce(){const e=document.querySelector(".courier"),o=e.getContext("2d"),l=new Image;let s=-1;function y(c){!o||s===c||(o.clearRect(0,0,320,260),o.drawImage(l,c%8*320,Math.floor(c/8)*260,320,260,0,0,320,260),s=c)}let k=!1;return l.src=le,l.decode().then(()=>{y(0),k=!0}).catch(()=>{}),(c,B,w,h,L,rt)=>{const Z=c/.47;if(!rt||Z<=0||Z>=1||!k){e.hidden=!0;return}y(Math.round(Z*55));const tt=Math.max(0,1-Z/.56),K=Math.max(0,(Z-.5)/.5),mt=Math.min(L,h*1.18)*(.16+.64*tt**2.48-.047*K),gt=B-h*.515*tt**1.35+h*.66*K**1.6,at=w+L*(.12*tt**9+.83*tt**1.72-.23*K**2+.03*Math.sin(Math.PI*K));e.style.transform="translate3d("+gt+"px,"+at+"px,0) scale("+mt/320+") translate(-50%,-50%)",e.hidden=!1}}const de=""+new URL("eclipse-CpJOzbWO.webp",import.meta.url).href,fe=""+new URL("vesper-jyilV6Wl.webp",import.meta.url).href,pe=e=>Math.min(1,Math.max(0,e)),g=(e,o,l)=>{const s=pe((e-o)/(l-o));return s*s*(3-2*s)},I=e=>document.querySelector(e),It=e=>Array.from(document.querySelectorAll(e)),ht=(e,o,l)=>e+(o-e)*l,st=(e,o)=>`translate3d(${e}px,${o}px,0)`,G=(e,o)=>{e.style.opacity=String(o)},Ct=(e,o,l,s=0)=>st(e,o)+` rotate(${s}deg) scale(${l}) translate(-50%,-50%)`;function he(){const e=I(".outer"),o=I(".inside"),l=It(".mount"),s=I(".chapter"),y=I(".totality"),k=I(".dates"),c=I(".ephemeris"),B=I(".hour-script"),w=I(".lens"),h=I(".bezel svg"),L=I(".exposure"),rt=I(".model"),Z=I(".description"),tt=I(".modes"),K=It(".description > *"),mt=I(".movement"),gt=I(".chart"),at=I(".meridian"),yt=I(".strap"),it=I(".daylight"),b=It(".regulator"),a=It(".turning"),S=ce();let T=0,W=0,A=0,V=0,P=0,j=0,H=0,N=0,z=0,F=0,lt=0,O=0,ct=0;const vt=()=>{for(const n of[de,fe]){const q=new Image;q.src=n,q.decode().catch(()=>{})}};"requestIdleCallback"in window?window.requestIdleCallback(vt,{timeout:800}):setTimeout(vt,240);let dt=[];const Y=l[4],kt=I(".umbra"),et=I(".limb");function ft(){A=innerWidth,V=innerHeight,T=A/2,W=V*.433,P=Y.parentElement.offsetLeft+Y.offsetLeft+Y.offsetWidth/2,j=Y.offsetTop,H=Y.offsetWidth,N=Y.offsetHeight,dt=l.map(q=>q.parentElement.offsetLeft+q.offsetLeft+q.offsetWidth/2),it.style.transformOrigin=P+"px "+j+"px",z=w.offsetWidth,lt=w.offsetLeft,O=w.offsetTop,ct=Math.hypot(A*.5,V*.57)+4,F=Math.min(A*.58,V*.454),et.style.width=z+"px",y.style.width=F*1672/439+"px",c.style.width=F+"px",k.style.width=F*1.47+"px"}function ot(n,q){const E=n===0,wt=n===1,pt=n<.425;e.hidden=!pt,o.style.visibility=E?"hidden":"visible",s.hidden=E||n>=.82;const Q=g(n,0,.305),bt=g(n,.01,.35),R=ht(P,T,bt),t=ht(j,W,bt);if(S(n,R,t,A,V,q),pt){G(kt,.93*g(n,.155,.34)),G(at,1-g(n,.015,.2)),G(yt,1-g(n,0,.14)),yt.style.transform=st(0,26*Q);const p=g(n,.045,.425),$=g(n,.028,.4),X=H*.15*g(n,.022,.15)+ct*$**3.15,U=H*(1+.29*p)+X*2.9,_=g(n,.025,.354);it.style.transform=st((R-P)*.5,(t-j)*.5)+" scale("+(1+_*.58)+")",b.forEach((C,nt)=>{const J=nt===0?-1:1;C.style.translate=J*A*.235*_+"px "+J*V*.25*_+"px",C.style.scale=String(1+_*.67)});for(let C=0;C<l.length;C++){const nt=l[C];if(E){nt.style.transform="";continue}if(C===4){const J=U/H,xt=ht(J,U/N,g(n,0,.13));nt.style.transform=st(R-P,t-j)+` rotate(${Q*64}deg) scale(${J},${xt})`}else{const J=dt[C]-P,xt=Math.min(6,1+.81*(U/H-1)),Dt=Math.sign(J)*(U-H)*.16,St=J*(xt-1),jt=_*3.5;nt.style.transform=st(R-P+Dt+St,t-j+(J+St)*Math.sin(jt*Math.PI/180))+` rotate(${jt}deg) scale(${xt})`}}a.forEach((C,nt)=>{C.style.rotate=Q*36*[1,-46/22,-46/26,-46/21][nt%4]+"deg"}),et.style.transform=Ct(R,t,X*2/z),G(et,g(n,.04,.2)*(1-g(n,.34,.41))),o.style.clipPath=E?"none":`circle(${X}px at ${R}px ${t}px)`}else o.style.clipPath="none";const r=g(n,.606,.798),i=g(n,.625,.97),u=ht(R,lt,i),x=ht(t,O,i),m=ht(F,z,i);if(!s.hidden){const p=g(n,.175,.47),$=(.22+.78*p)*m/F,X=(p-1)*5;y.style.transform=st(u,x)+` scale(${$}) rotate(${X}deg) translate(-49.8206%,-47.6089%)`,G(s,1-r),c.style.transform=Ct(u,x,$);const U=g(n,.337,.466)*(1-g(n,.555,.675));G(B,U),B.style.transform=st(0,(1-U)*12);const _=g(n,.28,.515),C=g(n,.555,.728);k.style.transform=Ct(u,x,$*(1+(1-_)*.44+C*.26),-63*(1-_)+C*38),G(k,_*(1-C)*.84)}const d=g(n,.586,.724),M=g(n,.603,.795),f=g(n,.632,.868);w.style.transform=st(u-lt,x-O)+` scale(${m/z})`,G(w,d),L.style.clipPath=M===1?"none":`circle(50% at ${100*M-50}% 50%)`,rt.style.transform=`scale(${.72+.28*f})`,h.style.transform=`rotate(${(1-i)*-48}deg)`,G(tt,g(n,.845,.99)),mt.style.transform=`scale(${1+.14*(1-i)})`,G(gt,g(n,.7,.96)),G(Z,n>.62?1:0),K.forEach((p,$)=>{const X=g(n,.71+.029*$,.91+.029*$);G(p,X),p.style.translate=wt?"":`0 ${(1-X)*24}px`})}return{fit:ft,draw:ot}}const v=e=>document.querySelector(e),Lt=e=>Array.from(document.querySelectorAll(e)),At=e=>Math.min(1,Math.max(0,e)),D=document.body,Bt=e=>{try{return localStorage.getItem("machine-"+e)}catch{return null}},ue=(e,o)=>{try{localStorage.setItem("machine-"+e,String(o))}catch{}};function me(e,o){const l=Lt(".blade"),s=Lt(".mount"),y=v(".outer"),k=v(".inside"),c=v(".dial"),B=v(".control"),w=v(".nav-link"),h=v("dialog"),L=v(".strap"),rt=v(".model"),Z=v(".open"),tt=v(".description"),K=v(".lens"),mt=v(".bezel svg"),gt=v(".modes"),at=v(".heliograph"),yt=he(),it=matchMedia("(prefers-reduced-motion: reduce)");let b=Bt("motion")!=="false"&&!it.matches,a=0,S=0,T=0,W=2,A=0,V=0,P=[],j=!0,H=!1,N=-1,z=()=>{},F=!1;const lt=Lt(".modes button"),O=(t,r=!0)=>{W=(t+o.length)%o.length,rt.dataset.mode=o[W],Z.href=e+"?view="+o[W],lt.forEach((i,u)=>i.setAttribute("aria-pressed",String(u===W))),r&&(history.replaceState({view:W},"",location.href),b&&mt.animate([{rotate:"-32deg"},{rotate:"0deg"}],{duration:540,easing:"cubic-bezier(.15,.86,.26,1)"}))};lt.forEach((t,r)=>t.onclick=()=>O(r)),rt.onclick=()=>O(W+1);const ct=()=>location.hash==="#collection"||location.hash==="#switch",vt=t=>{t!==Number(ct())&&history.pushState({view:W},"",t?"#collection":"#top")},dt=()=>{const t=a===1,r=a!==0&&!t;D.classList.toggle("travelling",r),D.classList.toggle("opened",t),v("header").inert=r,y.inert!==a>0&&(y.inert=a>0),k.inert!==!t&&(k.inert=!t),D.classList.toggle("paused-turn",r&&!H&&T===a),k.style.pointerEvents=t?"":"none",w.textContent=t?"Home":"Collection",w.setAttribute("aria-label",t?"Return home":"Explore collection"),v(".turn").textContent=t?"Return home":r?"Continue":"Explore collection",c.setAttribute("aria-label",t?"Return home":r?"Continue to collection":"Explore collection")};function Y(t,r=!1){const i=a;a=At(t),(i===0||i===1||a===0||a===1||r)&&dt(),yt.draw(a,b&&j),F!==a>.25&&(F=a>.25,D.classList.toggle("dark",F))}function kt(){A=innerWidth,V=innerHeight;const t=Math.min(A*.865,V*1.62),r=Math.max(A,Math.min(A*1.48,V*1.48));y.style.setProperty("--plate",r+"px");const i=t/Xt.reduce((m,d,M)=>m+d+Yt[M],0);let u=(A-t)/2;P=[0];const x=u;Xt.forEach((m,d)=>{u+=i*(m+Yt[d]),P.push(d===6?A:u);const M=l[d];M.style.left=P[d]+"px",M.style.width=P[d+1]-P[d]+.6+"px",s[d].style.left=(d===0?x:0)+"px",s[d].style.width=i*m+"px",s[d].style.height=i*200+"px"}),yt.fit(),Y(a,!0)}const et=v(".inspection");let ft=!1;const ot=[];function n(t){if(!(ft===t||t&&(a!==0||S||N!==-1))){ft=t,D.classList.toggle("inspecting",t);for(const r of ot)r.cancel();ot.length=0,s.forEach((r,i)=>{const u=Et(r,".piece"),x=Et(r,".socket"),m=[62,-66,67,-62,64,-69,63][i],d=[-12,-9,9,6,-4,10,15][i],M="translateY("+m+"%) rotate("+d+"deg) scale(.88)",f={duration:b?510:0,delay:b?Math.abs(3-i)*38:0,easing:"cubic-bezier(.17,.92,.24,1.1)",fill:"both",direction:t?"normal":"reverse"};ot.push(u.animate([{transform:"none"},{transform:M}],f)),ot.push(x.animate([{opacity:0},{opacity:1,offset:.43},{opacity:1}],f))}),t?L.style.visibility="hidden":(L.style.visibility="",ot[0].onfinish=()=>{ft||ot.splice(0).forEach(r=>r.cancel())})}}et.onpointerdown=t=>{t.button===0&&(et.setPointerCapture(t.pointerId),n(!0))},et.onlostpointercapture=()=>n(!1),window.addEventListener("keyup",t=>{t.code==="Space"&&n(!1)}),window.addEventListener("blur",()=>n(!1));function q(){cancelAnimationFrame(S),S=0}function E(t,r=!0,i=!1){q(),n(!1),z();const u=a;if(j=t>u||j&&u<.47,T=t,r&&vt(t),!b||i||t===a){Y(t,!0);return}D.classList.remove("paused-turn");const x=230+(t===1?2230:1320)*Math.abs(t-a);let m=performance.now(),d=0;const M=f=>{d+=Math.min(50,Math.max(0,f-m)),m=f;const p=At(d/x),$=t===1&&u<.47,X=$?.08+.48*At((p-.24)/.28):.56,U=p-X*Math.sin(4*Math.PI*p)/(4*Math.PI)-($?.057*Math.sin(Math.PI*p)**2:0);Y(p===1?t:u+(t-u)*U),S=p===1?0:requestAnimationFrame(M)};S=requestAnimationFrame(M)}function wt(){E(S?1-T:a===1?0:1)}function pt(){D.classList.toggle("still",!b),v(".motion").textContent=b?"Motion on":"Motion off",v(".motion").setAttribute("aria-pressed",String(b)),b||(at.style.translate="",s.forEach(t=>t.style.translate=""),E(S?T:Math.round(a),!0,!0),z())}v(".motion").onclick=()=>{b=!b,ue("motion",b),pt()},it.onchange=()=>{b=!it.matches&&Bt("motion")!=="false",pt()},w.onclick=wt,v(".brand").onclick=()=>E(0),v(".about").onclick=()=>h.showModal(),v(".close").onclick=()=>h.close(),h.onclick=t=>{t.target===h&&!h.matches(":hover")&&h.close()};let Q=!1;Z.onclick=t=>{if(!b||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||(t.preventDefault(),Q))return;Q=!0;const r=Z.href,i=K.getBoundingClientRect(),u=A/2-i.x-i.width/2,x=V/2-i.y-i.height/2,m={duration:430,easing:"cubic-bezier(.45,0,.34,1)",fill:"forwards"},d=[tt,B,v("header"),gt].map(p=>p.animate([{opacity:1},{opacity:0}],{...m,duration:190})),M=K.animate([{transform:"none"},{transform:"translate("+u+"px,"+x+"px) scale("+Math.hypot(A,V)*1.28/i.width+")"}],m),f=rt.animate([{opacity:1},{opacity:1,offset:.54},{opacity:0}],m);M.onfinish=()=>location.assign(r),window.addEventListener("pageshow",()=>{Q=!1,[M,f,...d].forEach(p=>p.cancel())},{once:!0})},c.onclick=t=>{t.detail===0&&wt()},c.onpointerdown=t=>{if(!t.isPrimary||t.button!==0)return;const r=S?1-T:null;q(),n(!1),H=!0;const i=a,u=t.clientX,x=t.clientY,m=Math.min(270,Math.max(165,A*.25));let d=!1;c.setPointerCapture(t.pointerId),c.onpointermove=f=>{if(f.pointerId!==t.pointerId)return;const p=f.clientX-u,$=f.clientY-x;!d&&Math.hypot(p,$)<4||(d||D.classList.remove("paused-turn"),d=!0,j=i<1,Y(i+(p-$*.66)/m))};const M=f=>{!H||f.pointerId!==t.pointerId||(H=!1,c.onpointermove=c.onpointerup=c.onpointercancel=c.onlostpointercapture=null,f.type==="pointercancel"?E(i,!1):!d&&r!==null?E(r):d?a<.075||a>.925?E(Math.round(a)):(T=a,dt()):wt())};c.onpointerup=c.onpointercancel=c.onlostpointercapture=M},window.addEventListener("wheel",t=>{if(Q||h.open||H||N>=0||t.ctrlKey||Math.abs(t.deltaY)<3||a===1&&t.deltaY>0||a===0&&t.deltaY<0)return;const r=t.deltaY>0?1:0;(!S||T!==r)&&E(r)},{passive:!0}),window.addEventListener("keydown",t=>{if(!(Q||h.open||t.altKey||t.ctrlKey||t.metaKey||H)){if(t.code==="Space"&&!a&&(t.target===D||t.target===et||t.target.closest(".piece")||!t.target.matches(":focus-visible"))){t.preventDefault(),n(!0);return}if(t.key==="Escape"||t.key==="Home"){E(0);return}if(t.key==="ArrowDown"||t.key==="PageDown"||t.key==="End"){E(1);return}if(t.key==="ArrowUp"||t.key==="PageUp"){E(0);return}if(t.key==="ArrowLeft"||t.key==="ArrowRight"){const r=t.key==="ArrowLeft"?-1:1;a===1&&document.activeElement!==c?O(W+r):(q(),n(!1),z(),j=!0,Y(Math.round((a+r*.1)*10)/10),T=a,dt(),(a===1||a===0)&&vt(a))}}});function bt(){O(history.state?.view??2,!1),E(Number(ct()),!1)}window.addEventListener("popstate",bt),window.addEventListener("resize",kt),document.addEventListener("visibilitychange",()=>D.classList.toggle("away",document.hidden));let R=0;window.addEventListener("pointermove",t=>{a!==0||ft||!b||H||N!==-1||t.pointerType!=="mouse"||R||h.open||(R=requestAnimationFrame(()=>{R=0;const r=t.clientX/A-.5,i=t.clientY/V-.5;at.style.translate=r*12+"% "+i*5+"%",s.forEach((u,x)=>{const m=[6,11,7,14,9,5,10][x];u.style.translate=r*m+"px calc(-50% + "+i*m+"px)"})}))},{passive:!0}),kt(),O(history.state?.view??2,!1),E(Number(ct()),!1,!0),pt(),Lt(".piece").forEach((t,r)=>{const i=Et(s[r],".socket"),u=Et(i,".pinion");let x,m=!1;const d=()=>{if(N!==r)return;N=-1,z=()=>{},t.onpointermove=t.onlostpointercapture=null;const f=t.style.transform;t.style.transform="",b?(x=t.animate([{transform:f},{transform:"translate3d(0,0,0) rotate(0deg)"}],{duration:500,easing:"cubic-bezier(.23,1.38,.32,1)"}),i.animate([{opacity:1},{opacity:1,offset:.35},{opacity:0}],{duration:410}),x.onfinish=()=>l[r].classList.remove("loose")):l[r].classList.remove("loose"),i.style.opacity="0"};function M(f,p){const $=At(Math.hypot(f,p)/80);t.style.transform="translate3d("+f+"px,"+p+"px,0) rotate("+f*.09+"deg) scale("+(1+$*.075)+")",i.style.opacity=String($),u.style.rotate=(f-p)*2+"deg"}t.onpointerdown=f=>{if(!f.isPrimary||f.button!==0||a!==0||S)return;x?.cancel(),z(),N=r,m=!1,l[r].classList.add("loose"),t.setPointerCapture(f.pointerId),z=d;const{clientX:p,clientY:$}=f;M(0,-7),t.onpointermove=X=>{Math.hypot(X.clientX-p,X.clientY-$)>5&&(m=!0),M(X.clientX-p,X.clientY-$-7)},t.onlostpointercapture=d},t.onclick=f=>{if(!b||m&&f.detail!==0)return;(r===3?t.querySelectorAll(".coil"):r===4?t.querySelectorAll(".race"):t.querySelectorAll("svg")).forEach($=>$.animate(r===3?[{transform:"scaleY(.65)"},{transform:"scaleY(1.05)"},{transform:"none"}]:r===4?[{transform:"rotate(0)"},{transform:"rotate(360deg)"}]:[{transform:"translateY(0)"},{transform:"translateY(-8%) rotate(-3deg)"},{transform:"none"}],{duration:650,easing:"cubic-bezier(.16,.85,.23,1)"}))},b&&!a&&t.animate([{transform:"translateY(-25%) rotate(-5deg)",opacity:0},{transform:"none",opacity:1}],{delay:60+Math.abs(r-3)*56,duration:640,fill:"backwards",easing:"cubic-bezier(.2,1.25,.32,1)"})})}function Et(e,o){return e.querySelector(o)}const $t=Kt[0],Wt=location.protocol==="file:",Rt=Wt?$t.offlinePage:$t.page,ge=Wt?"ANATOMY-Playground.html":"playground.html",Ft=["whole","section","exploded"],ye=[[369,563,.78],[468,334,.93],[528,309,.94],[329,389,.59],[329,296,.58],[331,501,.78],[328,200,.66],[329,71,.69]],ve=$t.layers.map(({src:e,width:o,height:l,left:s,top:y},k)=>{const[c,B,w]=ye[k],h=s+o/2,L=y+l/2;return`<span style="--i:${k};--x:${(c-h)/7}%;--y:${(B-L)/6}%;--s:${w};transform-origin:${h/7}% ${L/6}%"><img draggable="false" alt="" src="${e}" style="left:${s/7}%;top:${y/6}%;width:${o/7}%"></span>`}).join(""),Vt='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>',we='<svg viewBox="0 0 36 34" aria-hidden="true"><path d="M0 9 18 0l18 9-18 10zM0 17l5-2.5 13 7 13-7 5 2.5-18 10zM0 25l5-2.5 13 7 13-7 5 2.5-18 9z" fill="currentColor" stroke="none"/></svg>';document.querySelector("#app").innerHTML=`${Qt}${ee}
<main>
<section class="inside" aria-label="Collection" inert>
  <div class="movement"></div>${ae}
  ${ne}
  <article>
    <div class="description">
      <div class="fig">Object 01 &nbsp; · &nbsp; ${$t.category}</div>
      <h2><span>Mechanical </span><br><em>switch</em></h2>
      <p>When does a press become a keystroke?</p>
      <a class="open" href="${Rt}?view=exploded">Open in 3D ${Vt}</a>
    </div>
    <div class="lens">
      <div class="bezel" aria-hidden="true"><svg viewBox="0 0 300 300"><g stroke="currentColor">${Zt(120,360,146)}</g></svg></div>
      <div class="exposure"><div class="glass"></div>
      <button class="model" aria-label="Next view of mechanical switch" data-mode="exploded">
        ${ve}<img class="slice" draggable="false" alt="" src="${$t.cutaway}">
      </button>
      </div><div class="modes" role="group" aria-label="Switch view">${["Whole","Cutaway","Exploded"].map((e,o)=>`<button data-mode="${Ft[o]}">${e}</button>`).join("")}</div>
    </div>
  </article>
</section>
<section class="outer" aria-label="Anatomy">
  <h1>Anatomy</h1>
  <div class="folds"><span class="daylight"></span>${se}<span class="rack" aria-hidden="true"></span>
  ${Xt.map((e,o)=>`<div class="blade">${oe(o)}
    <div class="mount"><div class="socket">${Jt(24)}</div>${_t(o)}</div>
  </div>`).join("")}
  </div>
  <div class="umbra" aria-hidden="true"></div>
  <div class="strap">Everyday objects, <em>taken apart.</em></div>
</section>
<div class="limb" aria-hidden="true"></div>
<canvas class="courier" width="320" height="260" hidden aria-hidden="true"></canvas>
<div class="control">
  <button class="dial caption" aria-label="Explore collection" aria-describedby="help">
    <span class="turn">Explore collection</span>
    <svg class="aeroplane" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20.8 2.7c-.9-.7-2.6.1-3.6 1.1l-4.6 4.7-9.3-2-1.8 1.8 8 3.9-4.1 5-3.1-.4-1.3 1.3 3.7 1.6 1.6 3.6 1.3-1.3-.4-3.2 5-4.1 3.9 8 1.8-1.8-2-9.3 4.6-4.7c1.2-1.2 1.3-3.3.3-4.2Z"/>
    </svg>
    ${Vt}
  </button>
  <div id="help" class="sr">Click or scroll to travel. Drag right to preview the flight and left to rewind. Use the arrow keys to step through it or Escape to return.</div>
</div>
<button class="inspection" aria-label="Hold to lift letters">Hold <span>Space</span> to lift</button>
</main>
<header>
  <button class="nav-link" aria-label="Explore collection">Collection</button>
  <button class="brand" aria-label="Anatomy home">${we}</button>
  <button class="about">The story</button>
</header>
<dialog aria-label="The 25th Hour">
  <button class="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
  ${ie}
  <h3 id="title">How to explore Anatomy</h3>
  <p>Drag a letter or hold Space to stop the clock and lift the whole word. Select Explore collection to follow the little plane through the O. Drag the button to the right or use the arrow keys to move at your own pace. Press Esc to return.</p>
  <button class="motion" aria-pressed="true">Motion on</button>
  <a href="${ge}">Visit the Playground ${Vt}</a>
</dialog>`;me(Rt,Ft);
