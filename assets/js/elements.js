/* Six-line hexagrams and the changing elements, drawn as one continuous illustration. */
(() => {
  const canvas = document.getElementById('stageCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const label = document.getElementById('hexagramName');
  const subtitle = document.getElementById('stageState');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isEn = document.documentElement.lang.startsWith('en');
  const names = isEn
    ? ['Qian · Heaven (乾)', 'Kun · Earth (坤)', 'Zhen · Thunder (震)', 'Xun · Wind (巽)', 'Kan · Water (坎)', 'Li · Fire (离)', 'Gen · Mountain (艮)', 'Dui · Lake (兑)']
    : ['乾 · 为天','坤 · 为地','震 · 为雷','巽 · 为风','坎 · 为水','离 · 为火','艮 · 为山','兑 · 为泽'];
  const notes = isEn
    ? ['Heaven in motion · drifting clouds', 'Earth receptive · mountain ridges', 'Thunder stirs · sudden lightning', 'Wind sweeps · swirling currents', 'Water nourishes · falling rain', 'Flame leaps · shifting radiance', 'Mountain stills · quiet ground', 'Marsh mist rises · rippling light']
    : ['天行健 · 云气舒展','地势坤 · 山川凝聚','雷动九天 · 电光乍现','风行万里 · 气流回旋','水润万物 · 雨丝垂落','火焰跃动 · 光影流转','山形静立 · 大地生长','泽气蒸腾 · 波光盈盈'];
  const trigrams = [7,0,4,3,2,5,1,6];
  let w = 0, h = 0, dpr = 1;
  let start = performance.now();
  const particles = Array.from({length: 96}, (_, i) => ({
    seed: i * 2.39996, radius: .22 + (i % 19) / 28, speed: .3 + (i % 7) / 8
  }));

  function resize() {
    const box = canvas.getBoundingClientRect();
    w = box.width; h = box.height; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (still) draw(start);
  }
  function line(x1,y1,x2,y2,color,width=1) {
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineCap='round'; ctx.stroke();
  }
  function hexagram(x,y,bits,size,opacity=1) {
    ctx.save(); ctx.globalAlpha=opacity;
    for(let row=0;row<6;row++) {
      const yy=y+(row-2.5)*size*.19;
      const yang=(bits >> (5-row)) & 1;
      const c=row<3?'#2573d3':'#7b65c9';
      if(yang) line(x-size*.5,yy,x+size*.5,yy,c,Math.max(1.3,size*.065));
      else {
        line(x-size*.5,yy,x-size*.12,yy,c,Math.max(1.3,size*.065));
        line(x+size*.12,yy,x+size*.5,yy,c,Math.max(1.3,size*.065));
      }
    }
    ctx.restore();
  }
  function draw(now) {
    const t=still?0:(now-start)/1000;
    const mode=Math.floor(t/5.2)%8;
    const phase=(t%5.2)/5.2;
    const cx=w*.5, cy=h*.45, scale=Math.min(w/600,h/620);
    ctx.clearRect(0,0,w,h);
    const halo=ctx.createRadialGradient(cx,cy,15,cx,cy,260*scale);
    halo.addColorStop(0,'rgba(155,193,245,.20)');
    halo.addColorStop(.56,'rgba(192,214,246,.11)');
    halo.addColorStop(1,'rgba(192,214,246,0)');
    ctx.fillStyle=halo; ctx.fillRect(0,0,w,h);

    /* 64 unique combinations: upper and lower trigrams on one orbit. */
    for(let n=0;n<64;n++) {
      const ring=n<24?0:n<48?1:2;
      const count=ring===2?16:24;
      const k=ring===0?n:ring===1?n-24:n-48;
      const radius=(145+ring*57)*scale;
      const angle=k/count*Math.PI*2-Math.PI/2+t*(ring%2?-.025:.034);
      const x=cx+Math.cos(angle)*radius, y=cy+Math.sin(angle)*radius*.82;
      const brightness=.30+.22*(.5+.5*Math.sin(t*1.2+n*.6));
      hexagram(x,y,n,ring===0?17*scale:14*scale,brightness);
    }

    /* The six central lines morph one at a time through all 64 states. */
    const index=Math.floor(t/1.05)%64;
    const transition=(t/1.05)%1;
    hexagram(cx,cy,index,115*scale,1-transition*.82);
    hexagram(cx,cy,(index+1)%64,115*scale,Math.max(0,transition*.9-.08));
    ctx.beginPath(); ctx.arc(cx,cy,83*scale,0,Math.PI*2);
    ctx.strokeStyle='rgba(35,104,197,.15)'; ctx.lineWidth=1; ctx.stroke();

    particles.forEach((p,i)=>{
      const a=p.seed+t*p.speed*(mode===3?1.1:.35);
      const radius=(100+p.radius*180)*scale;
      let x=cx+Math.cos(a)*radius, y=cy+Math.sin(a)*radius*.78;
      let alpha=.16+.38*(.5+.5*Math.sin(t*2+p.seed));
      let color='rgba(58,119,205,'+alpha+')';
      if(mode===0 || mode===3) { // wind and lightning: arcs, occasional forks
        x+=Math.sin(t*2+p.seed)*25*scale;
        if(i%8===0) line(x-20*scale,y,x+17*scale,y-7*scale,'rgba(93,143,214,.28)',1);
        if(mode===3 && phase>.43 && phase<.48 && i%23===0) {
          line(x,y,x+12*scale,y+17*scale,'rgba(63,117,225,.8)',2);
          line(x+12*scale,y+17*scale,x+2*scale,y+26*scale,'rgba(63,117,225,.8)',2);
        }
      } else if(mode===2 || mode===4) { // rain and water
        y=((y+t*(mode===2?36:13)*p.speed)%h+h)%h;
        if(mode===2) line(x,y,x-3*scale,y+12*scale,'rgba(54,129,207,.3)',1);
        color='rgba(44,140,202,'+alpha+')';
      } else if(mode===5) { // flame
        y-=Math.abs(Math.sin(t+p.seed))*34*scale;
        color='rgba(243,120,66,'+alpha+')';
      } else if(mode===1 || mode===6) { // earth
        y+=18*scale;
        color='rgba(161,117,78,'+alpha+')';
      }
      ctx.beginPath();ctx.arc(x,y,(i%9===0?2.1:1.2)*scale,0,Math.PI*2);
      ctx.fillStyle=color;ctx.fill();
    });
    if(mode===6 || mode===1) {
      for(let j=0;j<4;j++) {
        const yy=cy+(115+j*24)*scale;
        line(cx-(210-j*22)*scale,yy,cx+(210-j*22)*scale,yy,'rgba(160,118,86,.13)',1);
      }
    }
    if(label) label.textContent=names[mode];
    if(subtitle) subtitle.textContent=notes[mode];
    if(!still) requestAnimationFrame(draw);
  }
  addEventListener('resize',resize,{passive:true});
  resize();
  if(!still) requestAnimationFrame(draw);
})();
