// ===== WAKTU & GREET (SEMUA HALAMAN) =====
function updateClock() {
    const now = new Date();
    const jam = document.getElementById('jam');
    const tanggal = document.getElementById('tanggal');
    const greet = document.getElementById('greet');

    if(jam && tanggal && greet){
        const hours = String(now.getHours()).padStart(2,'0');
        const minutes = String(now.getMinutes()).padStart(2,'0');
        const seconds = String(now.getSeconds()).padStart(2,'0');
        jam.innerText = `${hours}:${minutes}:${seconds}`;

        const day = String(now.getDate()).padStart(2,'0');
        const month = String(now.getMonth()+1).padStart(2,'0');
        const year = now.getFullYear();
        tanggal.innerText = `${day}-${month}-${year}`;

        if(now.getHours() < 12) greet.innerText = "Good Morning ☀";
        else if(now.getHours() < 18) greet.innerText = "Good Afternoon 🌤";
        else greet.innerText = "Good Evening 🌙";
    }
}
setInterval(updateClock, 1000);
updateClock();

// ===== HANYA INDEX.HTML: FULLSCREEN HACKER CRAZY EFFECT =====
if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/" ) {
    (function insaneCyberpunkWelcome() {
        const body = document.body;

        // ===== CANVAS BACKGROUND HACKER CRAZY =====
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '9999';
        body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*<>?/\\|[]".split('');
        const fontSize = 25;
        const columns = Math.floor(width / fontSize);
        const drops = Array(columns).fill(0);

        // ===== FULLSCREEN WELCOME TEXT =====
        const welcomeText = document.createElement('div');
        welcomeText.innerText = "WELCOME TO MY MASTERPIECE";
        welcomeText.style.position = 'fixed';
        welcomeText.style.top = '50%';
        welcomeText.style.left = '50%';
        welcomeText.style.transform = 'translate(-50%, -50%)';
        welcomeText.style.fontFamily = 'monospace';
        welcomeText.style.fontSize = '240px';
        welcomeText.style.fontWeight = '900';
        welcomeText.style.letterSpacing = '15px';
        welcomeText.style.textAlign = 'center';
        welcomeText.style.zIndex = '10000';
        welcomeText.style.background = 'linear-gradient(90deg,#00ffff,#ff00ff,#00ffff,#ff00ff)';
        welcomeText.style.webkitBackgroundClip = 'text';
        welcomeText.style.webkitTextFillColor = 'transparent';
        welcomeText.style.textShadow = `
            0 0 50px #00ffff,
            0 0 100px #00ffff,
            0 0 150px #ff00ff,
            0 0 200px #ff00ff,
            0 0 300px #00ffff
        `;
        welcomeText.style.opacity = '0';
        welcomeText.style.transition = 'opacity 1s ease, transform 0.3s ease';
        body.appendChild(welcomeText);

        setTimeout(()=>{ welcomeText.style.opacity = '1'; },100);

        // ===== MULTI-LAYER CRAZY GLITCH =====
        let glitchInterval = setInterval(()=>{
            const randX = Math.random()*300-150;
            const randY = Math.random()*200-100;
            const randScale = 1 + Math.random()*1;
            const randRotate = Math.random()*20-10;
            welcomeText.style.opacity = Math.random()*0.9 + 0.1;
            welcomeText.style.transform = `translate(calc(-50% + ${randX}px), calc(-50% + ${randY}px)) scale(${randScale}) rotate(${randRotate}deg)`;
        },20);

        // ===== DRAW HACKER CODE RAIN =====
        function drawRain() {
            ctx.fillStyle = 'rgba(0,0,0,0.05)';
            ctx.fillRect(0,0,width,height);

            ctx.font = fontSize + "px monospace";

            for(let i=0;i<drops.length;i++){
                const text = letters[Math.floor(Math.random()*letters.length)];
                ctx.fillStyle = i%2===0 ? '#0ff' : '#ff00ff';
                ctx.fillText(text,i*fontSize,drops[i]*fontSize);

                drops[i]++;
                if(drops[i]*fontSize > height && Math.random() > 0.975) drops[i] = 0;
            }
        }

        const interval = setInterval(drawRain,25);

        // ===== FADE OUT AFTER 6 DETIK =====
        setTimeout(()=>{
            clearInterval(interval);
            clearInterval(glitchInterval);
            welcomeText.style.opacity = '0';
            canvas.style.transition = 'opacity 1s ease';
            canvas.style.opacity = '0';

            setTimeout(()=>{
                canvas.remove();
                welcomeText.remove();
                const hero = document.querySelector('.hero');
                if(hero) hero.style.display = 'block';
            },1000);
        },6000);

        // ===== HANDLE RESIZE =====
        window.addEventListener('resize', ()=>{
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
    })();
}

// ===== LIGHTNING / PETIR CYBERPUNK UNGU =====
(function hackerPurpleLightning(){

    const lightningCanvas = document.createElement('canvas');
    lightningCanvas.style.position = 'fixed';
    lightningCanvas.style.top = '0';
    lightningCanvas.style.left = '0';
    lightningCanvas.style.width = '100%';
    lightningCanvas.style.height = '100%';
    lightningCanvas.style.pointerEvents = 'none';
    lightningCanvas.style.zIndex = '1'; // di atas hujan tapi di bawah kontenmu
    document.body.appendChild(lightningCanvas);

    const ctxL = lightningCanvas.getContext('2d');

    let w = lightningCanvas.width = window.innerWidth;
    let h = lightningCanvas.height = window.innerHeight;

    function drawLightning(){

        ctxL.clearRect(0,0,w,h);

        // Random kapan petir muncul
        if(Math.random() < 0.08){

            let startX = Math.random() * w;
            let startY = 0;
            let segments = 20;
            let bolt = [];

            bolt.push({x:startX, y:startY});

            for(let i=0;i<segments;i++){
                let prev = bolt[bolt.length-1];
                bolt.push({
                    x: prev.x + (Math.random()*60-30),
                    y: prev.y + (h/segments)
                });
            }

            // gambar 3 layer supaya neon
            for(let g=0; g<3; g++){
                ctxL.beginPath();
                ctxL.moveTo(bolt[0].x, bolt[0].y);

                bolt.forEach(p=>{
                    ctxL.lineTo(p.x,p.y);
                });

                ctxL.strokeStyle = g===0 ? '#ff00ff' : '#c300ff';
                ctxL.lineWidth = g===0 ? 6 : 3;
                ctxL.shadowBlur = 50;
                ctxL.shadowColor = '#ff00ff';
                ctxL.stroke();
            }

            // FLASH efek layar disambar petir
            document.body.style.transition = "background 0.05s";
            document.body.style.backgroundColor = "rgba(90,0,90,0.2)";
            setTimeout(()=>{
                document.body.style.backgroundColor = "transparent";
            },80);

            // ilangin petir
            setTimeout(()=>{
                ctxL.clearRect(0,0,w,h);
            },120);
        }

        requestAnimationFrame(drawLightning);
    }

    drawLightning();

    window.addEventListener('resize', ()=>{
        w = lightningCanvas.width = window.innerWidth;
        h = lightningCanvas.height = window.innerHeight;
    });

})();

// ===== RAIN EFFECT UNTUK SEMUA HALAMAN (DI BELAKANG) =====
(function cyberpunkNightRain(){
    const body = document.body;

    const rainCanvas = document.createElement('canvas');
    rainCanvas.style.position = 'fixed';
    rainCanvas.style.top = '0';
    rainCanvas.style.left = '0';
    rainCanvas.style.width = '100%';
    rainCanvas.style.height = '100%';
    rainCanvas.style.pointerEvents = 'none';
    rainCanvas.style.zIndex = '0'; // tetap di belakang
    body.appendChild(rainCanvas);

    const ctxRain = rainCanvas.getContext('2d');
    let rw = rainCanvas.width = window.innerWidth;
    let rh = rainCanvas.height = window.innerHeight;

    const drops = [];
    const dropCount = 300; // bisa ditambah/dikurangi
    const colors = ['#0ff','#ff0','#f0f','#0f0'];

    for(let i=0;i<dropCount;i++){
        drops.push({
            x: Math.random()*rw,
            y: Math.random()*rh,
            length: Math.random()*20+10,
            speed: Math.random()*6+2,
            color: colors[Math.floor(Math.random()*colors.length)]
        });
    }

    function drawRain(){
        // Hapus background gelap supaya tidak menutupi konten
        ctxRain.clearRect(0,0,rw,rh);

        drops.forEach(drop=>{
            ctxRain.strokeStyle = drop.color;
            ctxRain.lineWidth = 1.5;
            ctxRain.beginPath();
            ctxRain.moveTo(drop.x, drop.y);
            ctxRain.lineTo(drop.x, drop.y + drop.length);
            ctxRain.stroke();

            drop.y += drop.speed;
            if(drop.y > rh){
                drop.y = -drop.length;
                drop.x = Math.random() * rw;
                drop.length = Math.random() * 20 + 10;
                drop.speed = Math.random() * 6 + 2;
                drop.color = colors[Math.floor(Math.random()*colors.length)];
            }
        });

        requestAnimationFrame(drawRain);
    }

    drawRain();

    window.addEventListener('resize', ()=>{
        rw = rainCanvas.width = window.innerWidth;
        rh = rainCanvas.height = window.innerHeight;
    });
})();

// ===== 3D PERSPECTIVE HOVER EFFECT - BERLAKU DI SEMUA HALAMAN =====
(function add3DPerspectiveHover() {
    // Target semua elemen yang bisa di-hover (cards, buttons, sections, dll)
    const hoverTargets = 'section, article, .card, .btn, button, a[href], .hoverable, [class*="card"], [class*="box"]';
    
    // Observer untuk detect elemen baru yang muncul dynamically
    const observer = new MutationObserver(() => {
        addHoverListeners();
    });
    
    function addHoverListeners() {
        const elements = document.querySelectorAll(hoverTargets + ':not(.perspective-hover)');
        
        elements.forEach(el => {
            el.classList.add('perspective-hover');
            
            // 3D Transform properties
            el.style.transition = 'all 0.3s cubic-bezier(0.23, 1, 0.320, 1)';
            el.style.transformStyle = 'preserve-3d';
            el.style.willChange = 'transform';
            
            let isHovered = false;
            let animationId;
            
            // MOUSE ENTER
            const onMouseEnter = (e) => {
                isHovered = true;
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                cancelAnimationFrame(animationId);
                
                function animateTilt() {
                    const rotateX = (y / rect.height) * 15;
                    const rotateY = -(x / rect.width) * 15;
                    const scale = 1.05;
                    
                    el.style.transform = `
                        perspective(1000px) 
                        rotateX(${rotateX}deg) 
                        rotateY(${rotateY}deg) 
                        scale(${scale})
                    `;
                    
                    if (isHovered) {
                        animationId = requestAnimationFrame(animateTilt);
                    }
                }
                animateTilt();
            };
            
            // MOUSE MOVE
            const onMouseMove = (e) => {
                if (!isHovered) return;
                
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Instant tilt follow mouse
                const rotateX = (y / rect.height) * 15;
                const rotateY = -(x / rect.width) * 15;
                const scale = 1.05 + Math.sin(Date.now() * 0.01) * 0.01;
                
                el.style.transform = `
                    perspective(1000px) 
                    rotateX(${rotateX}deg) 
                    rotateY(${rotateY}deg) 
                    scale(${scale})
                `;
                
                // Neon glow effect
                el.style.boxShadow = `
                    0 20px 40px rgba(0, 255, 255, 0.3),
                    0 0 30px rgba(255, 0, 255, 0.4),
                    inset 0 0 20px rgba(255, 255, 255, 0.1)
                `;
            };
            
            // MOUSE LEAVE
            const onMouseLeave = () => {
                isHovered = false;
                cancelAnimationFrame(animationId);
                
                el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
                el.style.boxShadow = 'none';
            };
            
            // TOUCH SUPPORT untuk mobile
            let touchStartX, touchStartY;
            const onTouchStart = (e) => {
                const rect = el.getBoundingClientRect();
                touchStartX = e.touches[0].clientX - rect.left;
                touchStartY = e.touches[0].clientY - rect.top;
            };
            
            const onTouchMove = (e) => {
                if (!touchStartX || !touchStartY) return;
                const rect = el.getBoundingClientRect();
                const x = e.touches[0].clientX - rect.left - rect.width / 2;
                const y = e.touches[0].clientY - rect.top - rect.height / 2;
                
                const rotateX = (y / rect.height) * 10;
                const rotateY = -(x / rect.width) * 10;
                
                el.style.transform = `
                    perspective(800px) 
                    rotateX(${rotateX}deg) 
                    rotateY(${rotateY}deg) 
                    scale(1.03)
                `;
            };
            
            const onTouchEnd = () => {
                touchStartX = null;
                touchStartY = null;
                el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
                el.style.boxShadow = 'none';
            };
            
            // Event listeners
            el.addEventListener('mouseenter', onMouseEnter);
            el.addEventListener('mousemove', onMouseMove);
            el.addEventListener('mouseleave', onMouseLeave);
            el.addEventListener('touchstart', onTouchStart, { passive: true });
            el.addEventListener('touchmove', onTouchMove, { passive: true });
            el.addEventListener('touchend', onTouchEnd, { passive: true });
        });
    }
    
    // Initial scan
    addHoverListeners();
    
    // Watch for new elements
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
    
    // Handle resize
    window.addEventListener('resize', () => {
        document.querySelectorAll('.perspective-hover').forEach(el => {
            el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
    
})();

/* ———————— KODE LU YANG SUDAH ADA (TIDAK DIUBAH) ———————— */
/* ……………………… (KEEP EVERYTHING YOU ALREADY HAVE) ……………………… */


/* ============================================================
   🚀 TRAIL PARTICLE — NEON CYBERPUNK FOLLOW MOUSE
   ============================================================ */
(function neonTrailParticle(){

    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.top = 0;
    canvas.style.left = 0;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "2"; 
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let w = canvas.width = innerWidth;
    let h = canvas.height = innerHeight;

    const particles = [];
    const maxParticles = 60;

    const colors = ["#00ffff","#ff00ff","#00ff9c","#9c00ff"];

    window.addEventListener("mousemove",e=>{
        for(let i=0;i<3;i++){
            if(particles.length >= maxParticles) particles.shift();

            particles.push({
                x:e.clientX,
                y:e.clientY,
                size:Math.random()*6+3,
                life:1,
                color:colors[Math.floor(Math.random()*colors.length)],
                vx:(Math.random()-.5)*2,
                vy:(Math.random()-.5)*2
            });
        }
    });

    function draw(){
        ctx.clearRect(0,0,w,h);

        particles.forEach(p=>{
            p.x+=p.vx;
            p.y+=p.vy;
            p.life-=0.02;

            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.beginPath();
            ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
            ctx.fill();
        });

        for(let i=particles.length-1;i>=0;i--){
            if(particles[i].life<=0) particles.splice(i,1);
        }

        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }
    draw();

    addEventListener("resize",()=>{
        w = canvas.width = innerWidth;
        h = canvas.height = innerHeight;
    });

})();


/* ============================================================
   🤖 HOLOGRAM FLOATING CHARACTER PARTICLES
   ============================================================ */
(function hologramParticles(){

    const holoCanvas = document.createElement("canvas");
    holoCanvas.style.position="fixed";
    holoCanvas.style.top=0;
    holoCanvas.style.left=0;
    holoCanvas.style.width="100%";
    holoCanvas.style.height="100%";
    holoCanvas.style.pointerEvents="none";
    holoCanvas.style.zIndex="-1";
    document.body.appendChild(holoCanvas);

    const ctx = holoCanvas.getContext("2d");

    let w = holoCanvas.width = innerWidth;
    let h = holoCanvas.height = innerHeight;

    const chars = "01AIΔΞΨΩ#/*-+<>░▒▓█◆◇◉◎✦✧⧉".split("");

    const holo = [];
    const total = 80;

    for(let i=0;i<total;i++){
        holo.push({
            x:Math.random()*w,
            y:Math.random()*h,
            char:chars[Math.floor(Math.random()*chars.length)],
            speed:.4+Math.random()*1.2,
            size:14+Math.random()*14,
            alpha:.2+Math.random()*.5
        });
    }

    function render(){
        ctx.clearRect(0,0,w,h);

        holo.forEach(p=>{
            p.y += p.speed;
            if(p.y>h) p.y = -20;

            ctx.font = `${p.size}px monospace`;
            ctx.fillStyle = `rgba(0,255,255,${p.alpha})`;
            ctx.fillText(p.char,p.x,p.y);

            ctx.shadowBlur = 20;
            ctx.shadowColor = "#0ff";
        });

        requestAnimationFrame(render);
    }
    render();

    addEventListener("resize",()=>{
        w = holoCanvas.width = innerWidth;
        h = holoCanvas.height = innerHeight;
    });

})();

/*  ============================================================
    ⚡ JAM LU TETEP JALAN — BIAR GAK HILANG
============================================================  */
function updateTime(){
    const now = new Date();
    document.getElementById("waktu").innerHTML =
        now.toLocaleTimeString("id-ID",{hour12:false});
}
setInterval(updateTime,1000);
updateTime();

/*  ============================================================
    🌈 NEON FUTURISTIC ANIMATED GRADIENT BACKGROUND
============================================================  */
(function(){
    let bg = document.createElement("div");
    bg.className="neon-bg";
    document.body.prepend(bg);
})();

/*  ============================================================
    🌧 CYBER RAIN + GLITCH STATIC
============================================================  */
(function(){
    let rain = document.createElement("div");
    rain.className="rain";
    document.body.appendChild(rain);
})();

/*  ============================================================
    ⚡ CYBER LIGHTNING STRIKE
============================================================  */
(function(){
    let flash = document.createElement("div");
    flash.className="flash";
    document.body.appendChild(flash);

    setInterval(()=>{
        flash.classList.add("on");
        setTimeout(()=>flash.classList.remove("on"),80);
    },4000 + Math.random()*3000);
})();

/*  ============================================================
    🟣 NEON CURSOR TRAIL
============================================================  */
(function(){
    const c=document.createElement("canvas");
    c.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:2";
    document.body.appendChild(c);
    const x=c.getContext("2d");
    let w=c.width=innerWidth,h=c.height=innerHeight;
    const p=[];const col=["#0ff","#f0f","#0f9","#9f0"];

    addEventListener("mousemove",e=>{
        for(let i=0;i<3;i++){
            p.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*2,
            vy:(Math.random()-.5)*2,s:6+Math.random()*3,l:1,
            c:col[Math.random()*col.length|0]});
        }
        if(p.length>80)p.shift();
    });

    (function loop(){
        x.clearRect(0,0,w,h);
        p.forEach(o=>{
            o.x+=o.vx;o.y+=o.vy;o.l-=.02;
            x.globalAlpha=o.l;
            x.fillStyle=o.c;
            x.beginPath();
            x.arc(o.x,o.y,o.s,0,99);
            x.fill();
        });
        requestAnimationFrame(loop);
    })();
})();

/*  ============================================================
    🤖 FLOATING AI MATRIX / HOLOGRAM PARTICLES
============================================================  */
(function(){
    const c=document.createElement("canvas");
    c.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:-1";
    document.body.appendChild(c);
    const k=c.getContext("2d");
    let w=c.width=innerWidth,h=c.height=innerHeight;

    const chars="01ΔΞΨΩ#/*-+<>░▒▓█◆◇◉◎✦✧⧉".split("");
    const a=[];
    for(let i=0;i<90;i++){
        a.push({x:Math.random()*w,y:Math.random()*h,
        s:14+Math.random()*16,v:.5+Math.random()*1,
        o:.2+Math.random()*.5,
        t:chars[Math.random()*chars.length|0]});
    }

    (function run(){
        k.clearRect(0,0,w,h);
        a.forEach(o=>{
            o.y+=o.v;
            if(o.y>h) o.y=-20;
            k.font=o.s+"px monospace";
            k.fillStyle=`rgba(0,255,255,${o.o})`;
            k.shadowBlur=25;k.shadowColor="#0ff";
            k.fillText(o.t,o.x,o.y);
        });
        requestAnimationFrame(run);
    })();
})();

/*  ============================================================
    🔮 AI CORE ENERGY PULSE (CENTER)
============================================================  */
(function(){
    const c=document.createElement("canvas");
    c.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:-2";
    document.body.appendChild(c);
    const g=c.getContext("2d");
    let w=c.width=innerWidth,h=c.height=innerHeight;

    let t=0;
    (function draw(){
        g.clearRect(0,0,w,h);
        const r=80+Math.sin(t)*30;
        g.beginPath();
        g.arc(w/2,h/2,r,0,99);
        g.strokeStyle="rgba(0,255,255,.5)";
        g.lineWidth=3;
        g.shadowBlur=35;
        g.shadowColor="#0ff";
        g.stroke();
        t+=.05;
        requestAnimationFrame(draw);
    })();
})();

/*  ============================================================
    🧠 HUD SCANNER GRID + TARGET LINES
============================================================  */
(function(){
    let hud=document.createElement("div");
    hud.className="hud";
    document.body.appendChild(hud);
})();

/* ============================================================
   🧨 REAL GLITCH GENERATOR — STATIC + RGB SPLIT + TEARING
============================================================ */
(function realCyberGlitch(){

    const glitchCanvas = document.createElement("canvas");
    glitchCanvas.style.position = "fixed";
    glitchCanvas.style.inset = 0;
    glitchCanvas.style.pointerEvents = "none";
    glitchCanvas.style.zIndex = "3"; 
    document.body.appendChild(glitchCanvas);

    const ctx = glitchCanvas.getContext("2d");
    let w = glitchCanvas.width = innerWidth;
    let h = glitchCanvas.height = innerHeight;

    let glitchActive = false;

    function randomInt(max){ return Math.floor(Math.random()*max); }

    function drawGlitch(){

        if(Math.random() < 0.08){
            glitchActive = true;
            setTimeout(()=> glitchActive = false, 120);
        }

        if(glitchActive){

            ctx.clearRect(0,0,w,h);

            for(let i=0;i<20;i++){
                let x = randomInt(w);
                let y = randomInt(h);
                let width = randomInt(300)+50;
                let height = randomInt(40)+10;

                ctx.fillStyle = `rgba(${randomInt(255)},0,${randomInt(255)},0.6)`;
                ctx.fillRect(x,y,width,height);
            }

            ctx.globalCompositeOperation = "screen";

            ctx.drawImage(glitchCanvas, 5, 0);
            ctx.drawImage(glitchCanvas, -5, 0);

            ctx.globalCompositeOperation = "source-over";

        } else {
            ctx.clearRect(0,0,w,h);
        }

        requestAnimationFrame(drawGlitch);
    }

    drawGlitch();

    addEventListener("resize",()=>{
        w = glitchCanvas.width = innerWidth;
        h = glitchCanvas.height = innerHeight;
    });

})();

/* ============================================================
    🟢 REAL GLOBAL GLITCH VISUAL DISTORTION
============================================================ */
(function(){

    const glitchLayer = document.createElement("canvas");
    glitchLayer.style.cssText = `
        position:fixed;
        inset:0;
        pointer-events:none;
        mix-blend-mode:screen;
        z-index:3;
    `;
    document.body.appendChild(glitchLayer);

    const ctx = glitchLayer.getContext("2d");
    let w = glitchLayer.width = innerWidth;
    let h = glitchLayer.height = innerHeight;

    function glitch(){
        ctx.clearRect(0,0,w,h);

        if(Math.random() < 0.2){

            let sliceHeight = 30 + Math.random()*80;

            for(let i=0;i<10;i++){
                let y = Math.random() * h;
                let xOffset = (Math.random()*60)-30;

                ctx.fillStyle = `rgba(0,255,255,.25)`;
                ctx.fillRect(0,y,w,sliceHeight);

                ctx.globalCompositeOperation = "difference";
                ctx.fillStyle = `rgba(255,0,255,.3)`;
                ctx.fillRect(xOffset,y,w,sliceHeight);
                ctx.globalCompositeOperation = "lighter";
            }
        }

        requestAnimationFrame(glitch);
    }
    glitch();

    addEventListener("resize",()=>{
        w = glitchLayer.width = innerWidth;
        h = glitchLayer.height = innerHeight;
    });

})();

/* ============================================================
    🟩 MATRIX RAIN — TRUE CYBERPUNK TERMINAL
============================================================ */
(function(){

    const matrix = document.createElement("canvas");
    matrix.style.cssText = `
        position:fixed;
        inset:0;
        pointer-events:none;
        z-index:-3;
    `;
    document.body.appendChild(matrix);

    const ctx = matrix.getContext("2d");

    let w = matrix.width = innerWidth;
    let h = matrix.height = innerHeight;

    const chars = "01トラ未来AIΩΨ#%&+=/".split("");
    const font = 18;
    const cols = Math.floor(w / font);
    const drops = Array(cols).fill(0);

    function draw(){
        ctx.fillStyle = "rgba(0,0,0,.1)";
        ctx.fillRect(0,0,w,h);

        ctx.fillStyle = "#00ffff";
        ctx.font = font+"px monospace";

        for(let i=0;i<drops.length;i++){
            const text = chars[Math.floor(Math.random()*chars.length)];
            ctx.fillText(text,i*font,drops[i]*font);

            if(drops[i]*font > h && Math.random()>0.95){
                drops[i] = 0;
            }

            drops[i]++;
        }

        requestAnimationFrame(draw);
    }
    draw();

    addEventListener("resize",()=>{
        w = matrix.width = innerWidth;
        h = matrix.height = innerHeight;
    });

})();

/* ============================================================
   🟥 GLOBAL WELCOME SCREEN GLITCH
============================================================ */
(function(){

    const wrap = document.createElement("div");
    wrap.style.cssText = `
        position:fixed;
        inset:0;
        background:black;
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:999999;
        overflow:hidden;
        font-family:monospace;
    `;

    const text = document.createElement("div");
    text.innerText = "SYSTEM ONLINE — WELCOME";
    text.style.cssText = `
        font-size:70px;
        font-weight:900;
        color:#0ff;
        text-shadow:
        0 0 20px #0ff,
        0 0 40px #0ff,
        0 0 80px #f0f;
        letter-spacing:6px;
    `;

    wrap.appendChild(text);
    document.body.appendChild(wrap);

    let glitch = setInterval(()=>{
        text.style.transform =
        `translate(${Math.random()*10-5}px,${Math.random()*6-3}px)
         skew(${Math.random()*2-1}deg)`;
        text.style.opacity = .6 + Math.random()*0.4;
    },40);

    setTimeout(()=>{
        wrap.style.transition="1s";
        wrap.style.opacity="0";

        setTimeout(()=>{
            wrap.remove();
            clearInterval(glitch);
        },900);

    },4000);

})();

/* ============================================================
   🟦 MASTER TOGGLE BUTTON — ON / OFF ALL EFFECTS
============================================================ */
(function(){

    let enabled = true;

    const btn = document.createElement("button");
    btn.innerHTML = "🟣 CYBER MODE: ON";
    btn.style.cssText = `
        position:fixed;
        top:15px;
        right:15px;
        padding:12px 16px;
        border-radius:12px;
        border:2px solid #0ff;
        background:rgba(0,0,0,.6);
        color:#0ff;
        z-index:999999;
        font-family:monospace;
        cursor:pointer;
        box-shadow:0 0 20px #0ff;
    `;
    document.body.appendChild(btn);

    const toggleTargets = [
        "canvas",
        ".rain",
        ".flash",
        ".neon-bg",
        ".hud"
    ];

    btn.onclick = ()=>{

        enabled = !enabled;

        btn.innerHTML = enabled ? "🟣 CYBER MODE: ON" : "⚫ CYBER MODE: OFF";
        btn.style.color = enabled ? "#0ff" : "#aaa";
        btn.style.boxShadow = enabled ? "0 0 20px #0ff" : "none";

        toggleTargets.forEach(sel=>{
            document.querySelectorAll(sel).forEach(el=>{
                el.style.display = enabled ? "block" : "none";
            });
        });

    };

})();

