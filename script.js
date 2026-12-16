(() => {
  const c = window.LOVE_CONFIG || {};
  const $ = id => document.getElementById(id);
  const sender = c.sender || "Rian";
  const recipient = c.recipient || "Hani";
  document.title = `For ${recipient}, With Love`;
  $("senderSign").textContent = sender;
  $("footerSender").textContent = sender.toUpperCase();
  $("letterDate").textContent = c.date || "A note for you";
  $("letterTitle").textContent = c.title || `To my favorite person, ${recipient}.`;
  $("letterBody").textContent = (c.letter || "").replaceAll("{recipient}", recipient).replaceAll("{sender}", sender);
  $("songTitle").textContent = c.songTitle || "A song for you";
  $("songArtist").textContent = c.songArtist || "";
  const songUrl = c.songUrl || "";
  const songLink = $("songLink");
  songLink.href = songUrl || "#";
  let youtubeVideoId = "";
  if (songUrl) {
    try {
      const url = new URL(songUrl);
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      if (host === "youtu.be") youtubeVideoId = url.pathname.split("/").filter(Boolean)[0] || "";
      else if (["youtube.com", "m.youtube.com", "music.youtube.com"].includes(host)) {
        if (url.pathname === "/watch") youtubeVideoId = url.searchParams.get("v") || "";
        else youtubeVideoId = url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1] || "";
      }
    } catch {
      youtubeVideoId = "";
    }
  }
  if (/^[\w-]{11}$/.test(youtubeVideoId)) {
    const player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0`;
    player.title = `Putar ${c.songTitle || "lagu"}`;
    player.allow = "encrypted-media; picture-in-picture; web-share";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allowFullscreen = true;
    $("youtubePlayer").append(player);
    $("youtubePlayer").hidden = false;
    songLink.textContent = "Jika pemutar tidak berfungsi, buka di YouTube ↗";
    songLink.hidden = false;
  } else {
    songLink.hidden = !songUrl;
  }
  const grid = $("memoryGrid");
  if (Array.isArray(c.photos) && c.photos.length) {
    grid.innerHTML = "";
    c.photos.slice(0, 12).forEach((photo, i) => {
      const card = document.createElement("figure");
      card.className = "scratch-card";
      card.style.setProperty("--tilt", `${[-1.2, .8, -.5, 1][i % 4]}deg`);
      const viewport = document.createElement("div"); viewport.className = "scratch-viewport";
      const img = document.createElement("img"); img.className = "scratch-photo";
      img.src = photo.src; img.alt = photo.caption || `Memory ${i + 1}`; img.loading = "lazy";
      const canvas = document.createElement("canvas"); canvas.className = "scratch-layer";
      canvas.setAttribute("aria-label", "Gosok untuk membuka foto");
      const hint = document.createElement("div"); hint.className = "scratch-hint";
      hint.innerHTML = '<span>✧</span><strong>Gosok di sini</strong><small>GESER UNTUK MEMBUKA</small>';
      viewport.append(img, canvas, hint);
      const caption = document.createElement("figcaption"); caption.textContent = photo.caption || "A little memory";
      const progress = document.createElement("div"); progress.className = "scratch-progress";
      const progressFill = document.createElement("span"); progress.append(progressFill);
      card.append(viewport, caption, progress); grid.append(card);

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      let drawing = false, scratched = false, lastPoint = null, checkCounter = 0;
      const brushSize = 38;
      function setupScratch() {
        const rect = viewport.getBoundingClientRect(); if (!rect.width || !rect.height || scratched) return;
        const dpr = Math.max(1, window.devicePixelRatio || 1);
        canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = "source-over";
        const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
        gradient.addColorStop(0, "#e9cfc4"); gradient.addColorStop(.5, "#f5e5d8"); gradient.addColorStop(1, "#e8c7ce");
        ctx.fillStyle = gradient; ctx.fillRect(0, 0, rect.width, rect.height);
        ctx.fillStyle = "rgba(255,255,255,.22)";
        for (let x=8;x<rect.width;x+=18) for(let y=8;y<rect.height;y+=18){ctx.beginPath();ctx.arc(x,y,.7,0,Math.PI*2);ctx.fill();}
        ctx.globalCompositeOperation = "destination-out";
      }
      function pointFromEvent(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
      function eraseAt(p){ctx.beginPath();ctx.arc(p.x,p.y,brushSize/2,0,Math.PI*2);ctx.fill();}
      function eraseLine(a,b){ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=brushSize;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
      function updateProgress(){
        if(scratched||!canvas.width||!canvas.height)return;
        checkCounter++;if(checkCounter%5!==0)return;
        const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;let transparent=0,samples=0;
        for(let p=3;p<pixels.length;p+=64){samples++;if(pixels[p]<80)transparent++;}
        const ratio=samples?transparent/samples:0;progressFill.style.width=`${Math.min(100,Math.round(ratio*100))}%`;
        if(ratio>=.48){scratched=true;card.classList.add("is-revealed");progressFill.style.width="100%";}
      }
      canvas.addEventListener("pointerdown",e=>{if(scratched)return;drawing=true;lastPoint=pointFromEvent(e);if(canvas.setPointerCapture)canvas.setPointerCapture(e.pointerId);eraseAt(lastPoint);updateProgress();});
      canvas.addEventListener("pointermove",e=>{if(!drawing||scratched)return;const next=pointFromEvent(e);if(lastPoint)eraseLine(lastPoint,next);lastPoint=next;updateProgress();});
      const stop=()=>{drawing=false;lastPoint=null;updateProgress();};canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);
      img.addEventListener("load",setupScratch);if(img.complete)setupScratch();
      window.addEventListener("resize",()=>{if(!scratched)setupScratch();},{passive:true});
    });
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), {threshold: .12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  const toast = message => { $("toast").textContent = message; $("toast").classList.add("show"); setTimeout(() => $("toast").classList.remove("show"), 2400); };
  $("openLetter").addEventListener("click", () => {
    document.querySelector(".hero-card").classList.add("opened");
    $("letter").scrollIntoView({behavior:"smooth"});
  });
  $("bloomBtn").addEventListener("click", () => {
    $("bouquetStage").querySelector(".bouquet-art").classList.toggle("bloomed");
    toast("A little bouquet, just for you ♡");
  });
  let audioOn = false;
  $("soundToggle").addEventListener("click", () => {
    if (!c.audioFile) {
      if (youtubeVideoId) {
        $("song").scrollIntoView({behavior:"smooth"});
        toast("Tekan tombol play pada pemutar lagu.");
      } else toast("Tambahkan file musik ke assets/music lalu atur audioFile di config.js.");
      return;
    }
    const audio = $("bgAudio");
    if (!audio.src) audio.src = c.audioFile;
    if (!audioOn) audio.play().then(() => {audioOn=true; $("soundToggle").innerHTML="♫ <span>Playing</span>";}).catch(()=>toast("Browser belum mengizinkan pemutaran musik."));
    else { audio.pause(); audioOn=false; $("soundToggle").innerHTML="♫ <span>Music</span>"; }
  });
})();