/* Motore registrato (motori.js) o sintetico. Folla, gomme, erba, urti, semaforo e arrivo sono sempre sintetizzati. */
function creaAudio(){
  const PIC={8:[.55,.6,.42],10:[.7,.34,.22],12:[.8,.16,.1],4:[.5,.7,.5],6:[.6,.5,.3]},GIRI={8:11500,10:13200,12:13400,4:11500,6:12000};
  let fis=null,X=null,M=null,vol=.7,on=true,me=null,riv=[],rec=true,NN=null,BUF=null,eco=null,set={},marcia=0,scop=0,folla,stri,erba,ultimo=0;
  /* marcia e giri dalla velocità */
  const FINE=[0,27,41,55,69,83,102];
  function giri(v,cyl){const mx=GIRI[cyl]||12500;let g=1;while(g<6&&v>FINE[g])g++;const lo=FINE[g-1],hi=FINE[g],k=Math.min(1,(v-lo)/(hi-lo));return{g,rpm:g==1?4200+(mx-4200)*k:mx*(.66+.34*k)}}
  function rumore(c){const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);let s=12345;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=s/1073741823-1}const n=c.createBufferSource();n.buffer=b;n.loop=true;n.start();return n}
  function forma(c,k){const w=c.createWaveShaper(),a=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;a[i]=Math.tanh(x*k)/Math.tanh(k)}w.curve=a;return w}
  /* una voce di motore: scoppi, mezzo ordine, giro dell'albero, soffio */
  function voce(c,out,N){const g=[0,1,2].map(()=>c.createGain()),o=['sawtooth','sawtooth','square'].map((t,i)=>{const q=c.createOscillator();q.type=t;q.frequency.value=100;q.connect(g[i]);q.start();return q}),mix=c.createGain(),sh=forma(c,2.6),lp=c.createBiquadFilter(),v=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():c.createGain(),bp=c.createBiquadFilter(),ng=c.createGain();
    g.forEach(x=>x.connect(mix));bp.type='bandpass';bp.Q.value=1.2;ng.gain.value=.16;N.connect(bp);bp.connect(ng);ng.connect(mix);mix.gain.value=.62;lp.type='lowpass';lp.Q.value=.8;v.gain.value=0;mix.connect(sh);sh.connect(lp);lp.connect(v);v.connect(p);p.connect(out);
    return{set(t,rpm,cyl,load,gain,pan,dop){const f=rpm/60*cyl/2*(dop||1),P=PIC[cyl]||PIC[10],r=.03;o[0].frequency.setTargetAtTime(f,t,r);o[1].frequency.setTargetAtTime(f*.5,t,r);o[2].frequency.setTargetAtTime(rpm/60*(dop||1),t,r);P.forEach((x,i)=>g[i].gain.setTargetAtTime(x*(i==1?1.25-load*.4:1),t,.05));bp.frequency.setTargetAtTime(Math.min(7000,f*2.4),t,.05);lp.frequency.setTargetAtTime(700+load*3600+rpm*.12,t,.04);v.gain.setTargetAtTime(gain,t,.05);if(p.pan)p.pan.setTargetAtTime(pan||0,t,.05)},zitto(t){v.gain.setTargetAtTime(0,t,.05)}}}
  /* voce registrata: spezzoni ripetuti alla frequenza di scoppio giusta, dissolvenza tra i due più vicini;
     per V10 e V12 si aggiunge un timbro calcolato con gli ordini di quei motori */
  function spezzoni(c){return MOTORI.map(([,f,n,p,b])=>{const s=atob(b),B=c.createBuffer(1,n,22050),d=B.getChannelData(0);for(let i=0;i<n;i++){let x=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8;if(x>32767)x-=65536;d[i]=x/32000*p}return{B,f}})}
  const ORD={10:[[5,.55],[4,.2],[2,.22],[10,.35],[15,.3],[20,.16]],12:[[6,.7],[12,.5],[3,.16],[18,.24],[24,.2],[2,.14]]},TONO={8:7000,10:6200,12:5600},CORPO={10:.34,12:.42};
  function voceR(c,out,da){const S=BUF.slice(da).map(q=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=q.B;s.loop=true;g.gain.value=0;s.connect(g);s.start(0,Math.random()*.3);return{s,g,f:q.f,l:Math.log(q.f)}}),
    mix=c.createGain(),o=c.createOscillator(),of=forma(c,1.6),og=c.createGain(),sh=forma(c,1.15),e1=c.createBiquadFilter(),e2=c.createBiquadFilter(),lp=c.createBiquadFilter(),cut=c.createGain(),v=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():c.createGain(),W={};let C=0;
    S.forEach(x=>x.g.connect(mix));og.gain.value=0;const pre=c.createGain();pre.gain.value=.5;o.connect(pre);pre.connect(of);of.connect(og);og.connect(sh);const mg=c.createGain();mg.gain.value=.5;mix.connect(mg);mg.connect(sh);
    e1.type=e2.type='peaking';e1.frequency.value=420;e1.Q.value=1.2;e1.gain.value=3.8;e2.frequency.value=1150;e2.Q.value=1.6;e2.gain.value=3.2;lp.type='lowpass';lp.Q.value=.6;v.gain.value=0;
    sh.connect(e1);e1.connect(e2);e2.connect(lp);lp.connect(cut);cut.connect(v);v.connect(p);p.connect(out);o.start();
    return{cut,set(t,rpm,cyl,load,gain,pan,dop){const f=rpm/60*cyl/2*(dop||1)*(1+(Math.random()-.5)*.006),l=Math.log(f),n=S.length;
      if(cyl!=C){C=cyl;const D=ORD[cyl];if(D){if(!W[cyl]){const im=new Float32Array(26),re=new Float32Array(26);D.forEach(([k,a])=>im[k]=a);W[cyl]=c.createPeriodicWave(re,im,{disableNormalization:true})}o.setPeriodicWave(W[cyl])}og.gain.setTargetAtTime(CORPO[cyl]||0,t,.05)}
      if(ORD[cyl])o.frequency.setTargetAtTime(f/cyl,t,.03);
      S.forEach((q,i)=>{let w=1;if(l<q.l)w=i?Math.max(0,1-(q.l-l)/(q.l-S[i-1].l)):1;else w=i<n-1?Math.max(0,1-(l-q.l)/(S[i+1].l-q.l)):1;q.g.gain.setTargetAtTime(Math.sqrt(w),t,.04);if(w>0)q.s.playbackRate.setTargetAtTime(f/q.f,t,.03)});
      lp.frequency.setTargetAtTime(1600+load*((TONO[cyl]||6500)-1600),t,.04);v.gain.setTargetAtTime(gain*(.75+.25*load)*(.55+.45*Math.min(1,rpm/(GIRI[cyl]||12500)))*KR,t,.05);if(p.pan)p.pan.setTargetAtTime(pan||0,t,.05)},zitto(t){v.gain.setTargetAtTime(0,t,.05)}}}
  const KR=.8;
  /* crea le voci solo quando servono */
  function voci(){const k=rec?'r':'s';if(!set[k]){if(rec&&!BUF)BUF=spezzoni(X);if(rec&&!eco){eco=X.createConvolver();const n=X.sampleRate*.3|0,B=X.createBuffer(1,n,X.sampleRate),d=B.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(X.sampleRate*.07));eco.buffer=B;const g=X.createGain();g.gain.value=.22;eco.connect(g);g.connect(M)}
      if(rec){const b=X.createGain();b.connect(M);b.connect(eco);set.r=[voceR(X,b,0),voceR(X,M,2),voceR(X,M,2)]}else set.s=[voce(X,M,NN),voce(X,M,NN),voce(X,M,NN)]}
    const t=X.currentTime;for(const j in set)if(j!=k)set[j].forEach(o=>o.zitto(t));me=set[k][0];riv=set[k].slice(1)}
  function scoppio(t){const s=X.createBufferSource(),g=X.createGain(),b=X.createBiquadFilter();s.buffer=NN.buffer;b.type='bandpass';b.frequency.value=900+Math.random()*1200;b.Q.value=.7;g.gain.setValueAtTime(.1+Math.random()*.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.035);s.connect(b);b.connect(g);g.connect(M);if(eco)g.connect(eco);s.start(t,Math.random(),.04)}
  function filtro(c,N,tipo,f,q,out){const b=c.createBiquadFilter(),g=c.createGain();b.type=tipo;b.frequency.value=f;b.Q.value=q;g.gain.value=0;N.connect(b);b.connect(g);g.connect(out);return{b,g}}
  function monta(c){X=c;const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;M=c.createGain();M.gain.value=on?vol*1.9:0;M.connect(k);k.connect(c.destination);const N=rumore(c);
    NN=N;set={};BUF=eco=null;voci();folla=filtro(c,N,'bandpass',900,.6,M);fis={o:c.createOscillator(),g:c.createGain()};fis.o.type='sine';fis.g.gain.value=0;fis.o.connect(fis.g);fis.g.connect(M);fis.o.start();const l=c.createOscillator(),lg=c.createGain();l.frequency.value=.6;lg.gain.value=260;l.connect(lg);lg.connect(folla.b.frequency);l.start();stri=filtro(c,N,'bandpass',1500,7,M);erba=filtro(c,N,'lowpass',260,.7,M)}
  function sveglia(){if(!on)return;try{if(!X)monta(new(window.AudioContext||window.webkitAudioContext)());if(X.state!='running')X.resume()}catch{}}
  function nota(f,t,d,g,tipo){const o=X.createOscillator(),e=X.createGain();o.type=tipo||'square';o.frequency.value=f;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.008);e.gain.setValueAtTime(g,t+d*.7);e.gain.linearRampToValueAtTime(0,t+d);o.connect(e);e.connect(M);o.start(t);o.stop(t+d+.02)}
  function colpo(t,g){const s=X.createBufferSource(),b=X.createBiquadFilter(),e=X.createGain(),L=X.sampleRate*.25|0,B=X.createBuffer(1,L,X.sampleRate),d=B.getChannelData(0);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**2;s.buffer=B;b.type='lowpass';b.frequency.value=900;e.gain.value=g;s.connect(b);b.connect(e);e.connect(M);s.start(t);nota(70,t,.14,g*.6,'triangle')}
  const FX={rosso:t=>nota(440,t,.16,.16),via:t=>nota(880,t,.5,.18),urto:t=>colpo(t,.7),
    arrivo:t=>[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,t+i*.12,i==5?.5:.11,.14)),vittoria:t=>[523,523,659,784,659,784,1047,1319].forEach((f,i)=>nota(f,t+i*.13,i==7?.7:.12,.15)),
    esulta(t){folla.g.gain.cancelScheduledValues(t);folla.g.gain.setTargetAtTime(.5,t,.15);folla.g.gain.setTargetAtTime(.02,t+2,.7)}};
  const A={giri,monta,/* giri massimi per epoca: stima */epoca(y){GIRI[10]=y<1995?13200:y<2000?15800:18200;GIRI[8]=y<1983?10800:y<1996?11500:18000;GIRI[12]=y<1983?12000:13400;GIRI[6]=y<1989?11500:11800;GIRI[4]=11000},tipo(r){rec=!!r&&typeof MOTORI!='undefined';marcia=0;if(X)voci()},vivo:()=>!!X&&on&&X.state=='running',sveglia,
    volume(v,s){vol=v;on=s;if(M)M.gain.setTargetAtTime(on?vol*1.9:0,X.currentTime,.03);if(!on&&X)X.suspend()},
    fx(n){if(!X||!on)return;const t=X.currentTime;if(n=='urto'){if(t-ultimo<.25)return;ultimo=t}FX[n](t+.01)},
    /* chiamata a ogni fotogramma: velocità, carico, cilindri, slittamento, fuori pista, pubblico, rivali vicini */
    quadro(s,t){if(!X)return;t=t??X.currentTime;const r=giri(s.v,s.cyl),rpm=s.fermo?s.gas:r.rpm;me.set(t,rpm,s.cyl,s.load,.2+.06*s.load,0,1);
      if(rec){if(!s.fermo&&marcia&&r.g!=marcia){const G=me.cut.gain;G.setTargetAtTime(.2,t,.006);G.setTargetAtTime(1,t+(r.g>marcia?.045:.03),.01)}marcia=s.fermo?0:r.g;if(s.load<.3&&rpm>6000&&!s.fermo&&t>scop){scoppio(t+.01);scop=t+.08+Math.random()*.4}}
      riv.forEach((o,i)=>{const q=s.riv[i];if(!q)return o.zitto(t);const d=Math.hypot(q.z,q.x*1.6),k=giri(q.v,q.cyl);o.set(t,k.rpm,q.cyl,.8,Math.min(.17,1.1/(d+4)),Math.max(-.9,Math.min(.9,q.x/6)),1+Math.max(-.12,Math.min(.12,(s.v-q.v)*Math.sign(q.z||1)/340)))});
      /* turbina: fischio calcolato che sale col gas */fis.g.gain.setTargetAtTime(s.tur&&!s.fermo?.012+.03*s.load:0,t,s.load>.5?.5:.06);fis.o.frequency.setTargetAtTime(2600+rpm*.42*(.55+.45*s.load),t,s.load>.5?.45:.12);
      folla.g.gain.setTargetAtTime(s.folla*.17,t,.25);stri.g.gain.setTargetAtTime(Math.min(.3,Math.max(0,s.slip-1.02)*.9),t,.04);stri.b.frequency.setTargetAtTime(1250+s.v*6,t,.05);erba.g.gain.setTargetAtTime(s.erba?Math.min(.8,s.v/45):0,t,.05)},
    zitto(){if(!X)return;const t=X.currentTime;me.zitto(t);riv.forEach(o=>o.zitto(t));for(const f of[folla,stri,erba,fis])f.g.gain.setTargetAtTime(0,t,.08)},
    pausa(){if(X&&X.state=='running')X.suspend()}};
  return A}
