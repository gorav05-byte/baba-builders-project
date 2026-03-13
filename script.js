// ═══════════════════════════════════
// YOUR WHATSAPP NUMBER — CHANGE THIS
// Format: 91 + 10 digit number
// Example: 919876543210
// ═══════════════════════════════════
var WA_NUMBER = "917027102222";
// ═══════════════════════════════════

// ── LOADER ──
var loaderPct = document.getElementById('loaderPct');
var pct = 0;
var loaderInt = setInterval(function(){
  pct = Math.min(pct + Math.random()*12, 100);
  loaderPct.textContent = Math.floor(pct) + '%';
  if(pct >= 100){
    clearInterval(loaderInt);
    loaderPct.textContent = '100%';
    setTimeout(function(){
      document.getElementById('loader').classList.add('hidden');
      startParticles();
      startHeroCanvas();
      startHeroCounters();
    }, 400);
  }
}, 60);

// ── CUSTOM CURSOR ──
var cur = document.getElementById('cursor');
var ring = document.getElementById('cursor-ring');
document.addEventListener('mousemove', function(e){
  cur.style.left = e.clientX + 'px';
  cur.style.top = e.clientY + 'px';
  setTimeout(function(){ ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px'; }, 80);
});
document.querySelectorAll('a,button,.srv,.proj-card,.feat,.veh-card').forEach(function(el){
  el.addEventListener('mouseenter', function(){ document.body.classList.add('cursor-grow'); });
  el.addEventListener('mouseleave', function(){ document.body.classList.remove('cursor-grow'); });
});

// ── READ PROGRESS ──
window.addEventListener('scroll', function(){
  var s = document.documentElement.scrollTop;
  var h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById('readProgress').style.width = (s/h*100) + '%';
  document.getElementById('navbar').classList.toggle('scrolled', s > 50);
  document.getElementById('scrollTop').classList.toggle('show', s > 500);
});

// ── MOBILE MENU ──
function toggleMenu(){
  var m = document.getElementById('mobileMenu');
  var h = document.getElementById('ham');
  m.classList.toggle('open');
  h.classList.toggle('open');
}
function closeMenu(){
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('ham').classList.remove('open');
}

// ── SERVICE CARD RADIAL GLOW ──
document.querySelectorAll('.srv').forEach(function(el){
  el.addEventListener('mousemove', function(e){
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
    el.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
  });
});

// ── PARTICLES CANVAS ──
function startParticles(){
  var canvas = document.getElementById('particles');
  var ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener('resize', function(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
  var pts = [];
  for(var i=0;i<55;i++){
    pts.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      r: Math.random()*1.5+.3,
      vx: (Math.random()-.5)*.3,
      vy: (Math.random()-.5)*.3,
      a: Math.random()*.4+.1
    });
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pts.forEach(function(p){
      p.x += p.vx; p.y += p.vy;
      if(p.x<0||p.x>canvas.width) p.vx*=-1;
      if(p.y<0||p.y>canvas.height) p.vy*=-1;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = 'rgba(212,148,10,'+p.a+')';
      ctx.fill();
    });
    // draw connecting lines
    for(var i=0;i<pts.length;i++){
      for(var j=i+1;j<pts.length;j++){
        var dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
        var dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<120){
          ctx.beginPath();
          ctx.moveTo(pts[i].x,pts[i].y);
          ctx.lineTo(pts[j].x,pts[j].y);
          ctx.strokeStyle='rgba(212,148,10,'+(0.06*(1-dist/120))+')';
          ctx.lineWidth=.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ── HERO CANVAS — Animated Construction Scene ──
function startHeroCanvas(){
  var canvas = document.getElementById('heroCanvas');
  var ctx = canvas.getContext('2d');
  function resize(){
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  var t = 0;
  // crane hook position
  var hookY = 100;
  var hookDir = 1;

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    var w = canvas.width, h = canvas.height;
    t += 0.012;

    // ─ Background gradient ─
    var bg = ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#08060300');
    bg.addColorStop(1,'#141005');
    ctx.fillStyle = bg;
    ctx.fillRect(0,0,w,h);

    // ─ Animated grid ─
    ctx.strokeStyle = 'rgba(212,148,10,0.04)';
    ctx.lineWidth = .5;
    var gs = 60;
    for(var x=0;x<w;x+=gs){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,h); ctx.stroke(); }
    for(var y=0;y<h;y+=gs){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }

    // ─ Building 1 (tall, animated construction) ─
    var b1x = w*0.08, b1y = h*0.12, b1w = w*0.28, b1h = h*0.75;
    var buildProgress = Math.min(1, (Math.sin(t*0.3)+1)/2 * 0.3 + 0.7); // mostly built
    var b1drawn = b1h * buildProgress;

    // building body
    var bgrad = ctx.createLinearGradient(b1x,b1y,b1x+b1w,b1y+b1drawn);
    bgrad.addColorStop(0,'#2e2e2e');
    bgrad.addColorStop(1,'#181818');
    ctx.fillStyle = bgrad;
    ctx.fillRect(b1x, b1y + b1h - b1drawn, b1w, b1drawn);

    // gold edge lines
    ctx.strokeStyle = 'rgba(212,148,10,0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(b1x, b1y+b1h-b1drawn); ctx.lineTo(b1x, b1y+b1h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(b1x+b1w, b1y+b1h-b1drawn); ctx.lineTo(b1x+b1w, b1y+b1h); ctx.stroke();

    // windows
    var wCols = 3, wRows = 8, wPad = b1w*0.12;
    var wW = (b1w - wPad*2 - (wCols-1)*6) / wCols;
    var wH = 14;
    var wStartY = b1y + b1h - b1drawn + 16;
    for(var row=0;row<wRows;row++){
      for(var col=0;col<wCols;col++){
        var wx = b1x + wPad + col*(wW+6);
        var wy = wStartY + row*28;
        if(wy + wH > b1y + b1h) continue;
        var lit = (row*3+col+Math.floor(t*0.4)) % 7 < 2;
        ctx.fillStyle = lit ? 'rgba(212,148,10,0.9)' : 'rgba(212,148,10,0.12)';
        ctx.fillRect(wx, wy, wW, wH);
      }
    }

    // ─ Building 2 (medium) ─
    var b2x=w*0.42, b2y=h*0.32, b2w=w*0.18, b2h=h*0.56;
    ctx.fillStyle='#1e1e1e';
    ctx.fillRect(b2x, b2y, b2w, b2h);
    ctx.strokeStyle='rgba(212,148,10,0.3)'; ctx.lineWidth=1;
    ctx.strokeRect(b2x, b2y, b2w, b2h);
    // windows
    for(var row=0;row<6;row++){
      for(var col=0;col<2;col++){
        var bwx = b2x + 10 + col*((b2w-20)/2+3);
        var bwy = b2y + 14 + row*22;
        var lit2 = (row+col*2+Math.floor(t*0.5))%5 < 1;
        ctx.fillStyle = lit2 ? 'rgba(212,148,10,.85)' : 'rgba(212,148,10,.1)';
        ctx.fillRect(bwx, bwy, (b2w-24)/2, 12);
      }
    }

    // ─ CRANE ─
    var craneX = w*0.62;
    // vertical tower
    ctx.strokeStyle='rgba(212,148,10,0.7)'; ctx.lineWidth=4;
    ctx.beginPath(); ctx.moveTo(craneX, h*0.06); ctx.lineTo(craneX, h*0.82); ctx.stroke();
    // horizontal boom
    ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(craneX-w*0.12, h*0.12); ctx.lineTo(craneX+w*0.18, h*0.12); ctx.stroke();
    // back stay
    ctx.lineWidth=1.5;
    ctx.strokeStyle='rgba(212,148,10,0.4)';
    ctx.beginPath(); ctx.moveTo(craneX, h*0.06); ctx.lineTo(craneX-w*0.12, h*0.12); ctx.stroke();
    // counterweight
    ctx.fillStyle='#555';
    ctx.fillRect(craneX-w*0.12, h*0.1, w*0.05, h*0.05);
    // hook rope — animated
    hookY += hookDir * 0.5;
    if(hookY > h*0.55 || hookY < h*0.2) hookDir *= -1;
    ctx.strokeStyle='rgba(150,130,90,0.5)'; ctx.lineWidth=1;
    ctx.setLineDash([3,3]);
    ctx.beginPath(); ctx.moveTo(craneX+w*0.14, h*0.12); ctx.lineTo(craneX+w*0.14, hookY); ctx.stroke();
    ctx.setLineDash([]);
    // hook
    ctx.strokeStyle='rgba(212,148,10,0.8)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(craneX+w*0.14, hookY+8, 8, 0, Math.PI); ctx.stroke();

    // ─ Scaffolding (right) ─
    var sfX = w*0.76, sfY = h*0.35, sfW = w*0.2, sfH = h*0.5;
    ctx.fillStyle='#181818'; ctx.strokeStyle='#222'; ctx.lineWidth=1;
    ctx.fillRect(sfX, sfY, sfW, sfH); ctx.strokeRect(sfX, sfY, sfW, sfH);
    ctx.strokeStyle='rgba(212,148,10,0.2)'; ctx.lineWidth=.8;
    for(var si=0;si<5;si++){
      var sx = sfX + si*(sfW/4);
      ctx.beginPath(); ctx.moveTo(sx,sfY); ctx.lineTo(sx,sfY+sfH); ctx.stroke();
    }
    for(var sj=0;sj<5;sj++){
      var sy = sfY + sj*(sfH/4);
      ctx.beginPath(); ctx.moveTo(sfX,sy); ctx.lineTo(sfX+sfW,sy); ctx.stroke();
      // planks
      ctx.fillStyle='rgba(100,70,20,0.4)';
      ctx.fillRect(sfX, sy-2, sfW, 4);
    }

    // ─ Railway tracks at bottom ─
    var trackY = h*0.88;
    ctx.strokeStyle='rgba(80,70,55,0.7)'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(0,trackY); ctx.lineTo(w,trackY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0,trackY+12); ctx.lineTo(w,trackY+12); ctx.stroke();
    ctx.strokeStyle='rgba(50,45,35,0.6)'; ctx.lineWidth=2;
    for(var ti=0;ti<w;ti+=30){
      ctx.beginPath(); ctx.moveTo(ti,trackY-5); ctx.lineTo(ti,trackY+17); ctx.stroke();
    }

    // ─ Gold accent line ─
    var gline = ctx.createLinearGradient(0,0,w,0);
    gline.addColorStop(0,'transparent');
    gline.addColorStop(0.3,'rgba(212,148,10,0.5)');
    gline.addColorStop(0.7,'rgba(242,180,32,0.4)');
    gline.addColorStop(1,'transparent');
    ctx.fillStyle = gline;
    ctx.fillRect(0, h*0.86, w, 2);

    // ─ Floating particles in scene ─
    for(var pi=0;pi<8;pi++){
      var px = (pi*137+t*20)%w;
      var py = h*0.5 + Math.sin(t+pi)*h*0.2;
      ctx.beginPath();
      ctx.arc(px, py, 1.2, 0, Math.PI*2);
      ctx.fillStyle='rgba(212,148,10,0.3)';
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }
  draw();
}

// ── HERO COUNTERS ──
function startHeroCounters(){
  document.querySelectorAll('.h-num[data-target]').forEach(function(el){
    var target = parseInt(el.getAttribute('data-target'));
    var cur = 0;
    var step = Math.ceil(target/50);
    var t = setInterval(function(){
      cur = Math.min(cur+step, target);
      el.textContent = cur + '+';
      if(cur>=target) clearInterval(t);
    }, 30);
  });
}

// ── SCROLL REVEAL ──
var ro = new IntersectionObserver(function(entries){
  entries.forEach(function(e,i){
    if(e.isIntersecting){
      setTimeout(function(){ e.target.classList.add('visible'); }, i*90);
      ro.unobserve(e.target);
    }
  });
},{threshold:0.07});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(function(el){ ro.observe(el); });

// ── STAT COUNTERS ──
var co = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){
      var target = parseInt(e.target.getAttribute('data-target'));
      var cur = 0;
      var step = Math.ceil(target/60);
      var interval = setInterval(function(){
        cur = Math.min(cur+step,target);
        e.target.textContent = cur + '+';
        if(cur>=target) clearInterval(interval);
      }, 22);
      co.unobserve(e.target);
    }
  });
},{threshold:0.5});
document.querySelectorAll('.stat-num[data-target]').forEach(function(el){ co.observe(el); });

// ── ACTIVE NAV ──
var secs = document.querySelectorAll('section[id]');
window.addEventListener('scroll', function(){
  var cur = '';
  secs.forEach(function(s){ if(window.scrollY >= s.offsetTop-120) cur = s.id; });
  document.querySelectorAll('.nav-links a').forEach(function(a){
    a.style.color = a.getAttribute('href')==='#'+cur ? 'var(--gold)' : '';
  });
});

// ── FORM + WHATSAPP ──
function sendForm(){
  var name  = document.getElementById('f_name').value.trim();
  var phone = document.getElementById('f_phone').value.trim();
  var email = document.getElementById('f_email').value.trim();
  var type  = document.getElementById('f_type').value;
  var msg   = document.getElementById('f_msg').value.trim();
  var errEl = document.getElementById('fErr');
  var sucEl = document.getElementById('fSuccess');
  var waBtn = document.getElementById('waBtn');
  errEl.style.display='none'; sucEl.style.display='none';
  if(!name||!phone){ errEl.style.display='block'; return; }
  var text =
    '*New Enquiry — Baba Builders Website*\n\n' +
    '👤 *Name:* ' + name + '\n' +
    '📞 *Phone:* ' + phone + '\n' +
    '✉️ *Email:* ' + (email||'N/A') + '\n' +
    '🏗️ *Project Type:* ' + (type||'N/A') + '\n' +
    '📝 *Details:* ' + (msg||'N/A');
  var waURL = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  waBtn.href = waURL;
  waBtn.style.display = 'inline-block';
  window.open(waURL,'_blank');
  sucEl.style.display='block';
  ['f_name','f_phone','f_email','f_msg'].forEach(function(id){ document.getElementById(id).value=''; });
  document.getElementById('f_type').value='';
}