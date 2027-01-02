(() => {
  "use strict";
  const root = document.documentElement;
  const byId = id => document.getElementById(id);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 同じタブの間だけ確認を記憶。保存が制限されてもこの画面では入場できる。
  byId("yes").addEventListener("click", () => {
    try { sessionStorage.setItem("age", "1"); } catch (_) {}
    root.classList.add("admitted");
    const destination = byId(location.hash.slice(1));
    if (destination && byId("page").contains(destination)) {
      destination.scrollIntoView({ behavior:"instant" });
    } else {
      window.scrollTo({ top:0, behavior:"instant" });
    }
    byId("top").focus({ preventScroll:true });
  });
  byId("no").addEventListener("click", () => {
    byId("verify").hidden = true;
    byId("denied").hidden = false;
    byId("denied").querySelector("h2").focus();
  });
  byId("retry").addEventListener("click", () => {
    byId("denied").hidden = true;
    byId("verify").hidden = false;
    byId("yes").focus();
  });

  const menu = byId("menu");
  const header = byId("header");
  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  }
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  header.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("pointerdown", e => {
    if (!header.contains(e.target) && root.classList.contains("menu-open")) setMenu(false);
  });
  document.addEventListener("focusin", e => {
    if (!header.contains(e.target) && root.classList.contains("menu-open")) setMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && root.classList.contains("menu-open")) {
      setMenu(false);
      menu.focus();
    }
  });
  window.matchMedia("(max-width:1080px)").addEventListener("change", () => setMenu(false));

  // 撮影されたままの元写真。生成したイメージ写真と区別する。
  const originals = {
    unico: {
      title:"ウニコ",
      rooms:[["iv06","ホール"],["iv05","サロン"],["iv03","個室「リズム」"],["iv01","個室「庵」"],["iv04","喫煙室"]]
    },
    third: {
      title:"サードプレイス",
      rooms:[["3rd01","竹が見える酒棚"],["top01","カウンター"]]
    }
  };
  const photos = byId("photos-dialog");
  document.querySelectorAll("[data-photos]").forEach(button => {
    button.addEventListener("click", () => {
      const group = originals[button.dataset.photos];
      const name = document.createElement("span");
      name.textContent = group.title;
      const subtitle = document.createElement("span");
      subtitle.textContent = "の店内写真";
      byId("gallery-heading").replaceChildren(name,subtitle);
      byId("originals").replaceChildren(...group.rooms.map(([file,name]) => {
        const figure = document.createElement("figure");
        const caption = document.createElement("figcaption");
        const img = new Image();
        img.alt = name;
        img.src = "img/" + file + ".webp";
        caption.textContent = name;
        figure.append(img, caption);
        return figure;
      }));
      photos.showModal();
      photos.scrollTop = 0;
    });
  });
  byId("phone").addEventListener("click", () => byId("phone-dialog").showModal());
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  });

  // 入力内容を外部へ送らず、保存もしない。
  const form = byId("inquiry");
  const response = byId("response");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const note = document.createElement("span");
    note.textContent = "これはデザインの見本です。";
    const status = document.createElement("span");
    status.textContent = "送信はされていません。";
    response.replaceChildren(note, status);
    response.focus({ preventScroll:true });
    response.scrollIntoView({ block:"nearest", behavior: reduced.matches ? "instant" : "smooth" });
  });
  form.addEventListener("input", () => { response.textContent = ""; });

  // ピアノ。短い打弦音と、わずかに調律の異なる弦の部分音を加算する。
  // 最初の打鍵でのみ AudioContext を開始し、同じ音高の波形は使い回す。
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  const board = byId("keyboard");
  const soundButton = byId("sound");
  const hint = byId("play-hint");
  const glow = byId("glow");
  const waves = new Map();
  const playing = new Set();
  let context, master, outlet, muted = false;
  let light;
  function setupAudio() {
    if (!context) {
      context = new AudioEngine({ latencyHint:"interactive" });
      const limiter = context.createDynamicsCompressor();
      limiter.threshold.value = -17;
      limiter.knee.value = 16;
      limiter.ratio.value = 4;
      limiter.attack.value = .003;
      limiter.release.value = .26;
      master = context.createGain();
      master.gain.value = .79;
      outlet = context.createGain();
      outlet.connect(limiter);
      limiter.connect(master);
      master.connect(context.destination);

      // ホールを模した、左右で異なる短い残響。
      const length = Math.round(context.sampleRate * 1.38);
      const impulse = context.createBuffer(2, length, context.sampleRate);
      for (let channel = 0; channel < 2; channel++) {
        const data = impulse.getChannelData(channel);
        let prev = 0;
        for (let i = Math.round(context.sampleRate * .016); i < length; i++) {
          prev = .55 * prev + .45 * (Math.random() * 2 - 1);
          data[i] = prev * Math.pow(1 - i / length, 3.3);
        }
      }
      const room = context.createConvolver();
      room.buffer = impulse;
      const wet = context.createGain();
      wet.gain.value = .235;
      outlet.connect(room);
      room.connect(wet);
      wet.connect(limiter);
    }
    if (context.state !== "running") context.resume().catch(unavailable);
  }

  function pianoWave(note) {
    if (waves.has(note)) return waves.get(note);
    const rate = 24000;
    const f = 440 * Math.pow(2, (note - 69) / 12);
    const buffer = context.createBuffer(1, Math.round(rate * 5.2), rate);
    const data = buffer.getChannelData(0);
    const partials = [1,.57,.29,.16,.23,.11,.074,.05,.029,.022,.018,.009,.008,.004];
    const stiffness = .000155 * Math.pow(f / 261.63,.57);
    // 二次の差分式で減衰正弦波を合成する。高次の部分音ほど早く減衰する。
    partials.forEach((level, index) => {
      const n = index + 1;
      const partial = n * f * Math.sqrt((1 + stiffness*n*n) / (1+stiffness));
      if (partial > rate * .44) return;
      const duration = 1.2 * Math.pow(261.63 / f,.32) / (1 + .25*index + .054*index*index);
      const strings = n < 6 ? [[-.85,.40,1.25],[.2,.39,.85],[1.3,.21,.49]] : [[.18,1,1]];
      strings.forEach(([cents,strength,tail]) => {
        const omega = 2 * Math.PI * partial * Math.pow(2,cents/1200) / rate;
        const r = Math.exp(-1 / (rate * duration * tail));
        const a = 2*r*Math.cos(omega);
        const b = r*r;
        const phase = .53*n*n;
        let previous = Math.sin(phase-omega) * level * strength / r;
        let current = Math.sin(phase) * level * strength;
        const limit = Math.min(data.length,Math.ceil(duration*tail*rate*8));
        for (let i = 0; i < limit; i++) {
          data[i] += current;
          const next = a*current - b*previous;
          previous = current;
          current = next;
        }
      });
    });
    let noise = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i/rate;
      if (t < .08) {
        noise = noise*.69 + .31*(Math.random()*2-1);
        data[i] += (noise*.32 + .1*Math.sin(2*Math.PI*103*t))*Math.exp(-115*t);
      }
      data[i] *= .32 * Math.min(1,t*225) * Math.min(1,(data.length-i)/4500);
    }
    waves.set(note,buffer);
    return buffer;
  }
  function strike(note) {
    if (muted || !AudioEngine) return;
    try {
      setupAudio();
      if (playing.size >= 18) playing.values().next().value.stop();
      const source = context.createBufferSource();
      source.buffer = pianoWave(note);
      const gain = context.createGain();
      const pan = context.createStereoPanner ? context.createStereoPanner() : null;
      source.connect(gain);
      if (pan) {
        pan.pan.value = (note-60)*.017;
        gain.connect(pan);
        pan.connect(outlet);
      } else gain.connect(outlet);
      let done = false;
      const now = context.currentTime;
      const voice = {
        release() {
          if (done) return;
          const at = Math.max(context.currentTime, now+.35);
          gain.gain.setTargetAtTime(0,at,.245);
          source.stop(at + 1.5);
        },
        stop() {
          if (done) return;
          const at = context.currentTime;
          gain.gain.cancelScheduledValues(at);
          gain.gain.setTargetAtTime(0,at,.007);
          source.stop(at+.06);
          playing.delete(voice);
          done = true;
        }
      };
      source.onended = () => {
        done = true;
        playing.delete(voice);
        source.disconnect();
        gain.disconnect();
        if (pan) pan.disconnect();
      };
      source.start();
      playing.add(voice);
      return voice;
    } catch (_) { unavailable(); }
  }
  function illuminate() {
    if (reduced.matches || typeof glow.animate !== "function") return;
    const from = Math.min(.7, Number(getComputedStyle(glow).opacity));
    if (light) light.cancel();
    light = glow.animate([
      {opacity:from,offset:0},
      {opacity:1,offset:.06},
      {opacity:.53,offset:.32},
      {opacity:0,offset:1}
    ],{duration:1250, easing:"linear"});
  }
  function updateSound() {
    soundButton.querySelector("span").textContent = muted ? "音を出す" : "音を消す";
    soundButton.querySelector("use").setAttribute("href", muted ? "#mute" : "#speaker");
    hint.textContent = muted ? "ピアノの音はオフです。" : "鍵盤に触れると音が鳴ります。";
  }
  function unavailable() {
    muted = true;
    soundButton.hidden = true;
    hint.textContent = "この環境では音を再生できません。";
  }
  if (!AudioEngine) unavailable();
  soundButton.addEventListener("click", () => {
    muted = !muted;
    if (muted) playing.forEach(voice => voice.stop());
    if (context) {
      master.gain.setTargetAtTime(muted ? 0 : .79,context.currentTime,.008);
      if (!muted && context.state !== "running") context.resume().catch(unavailable);
    }
    updateSound();
  });

  // 狭い画面では1オクターブ。タッチ、マウス、キーボード操作を共通化する。
  const touches = new Map();
  const pitchNames = ["ド","ドのシャープ","レ","レのシャープ","ミ","ファ","ファのシャープ","ソ","ソのシャープ","ラ","ラのシャープ","シ"];
  function release(id) {
    const active = touches.get(id);
    if (!active) return;
    touches.delete(id);
    if (active.voice) active.voice.release();
    if (!Array.from(touches.values()).some(other => other.key === active.key)) active.key.classList.remove("pressed");
  }
  function press(key,id) {
    if (!key || touches.get(id)?.key === key) return;
    release(id);
    key.classList.add("pressed");
    illuminate();
    touches.set(id, {key, voice:strike(Number(key.dataset.note))});
  }
  function releaseAll() { Array.from(touches.keys()).forEach(release); }
  function arrange() {
    releaseAll();
    const narrow = board.clientWidth < 370;
    const whites = narrow ? 8 : 15;
    let whiteIndex = 0;
    board.replaceChildren();
    board.style.setProperty("--n", whites);
    for (let note = narrow ? 60 : 48; note <= 72; note++) {
      const pitch = note % 12;
      const black = [1,3,6,8,10].includes(pitch);
      const key = document.createElement("button");
      key.type = "button";
      key.className = black ? "key black" : "key white";
      key.dataset.note = String(note);
      key.setAttribute("aria-label", pitchNames[pitch] + "（第" + (Math.floor(note/12)-1) + "オクターブ）");
      if (black) {
        const offset = ({1:-.09,3:.09,6:-.1,8:0,10:.1})[pitch];
        key.style.setProperty("--x", (100*(whiteIndex+offset)/whites)+"%");
      } else whiteIndex++;
      board.append(key);
    }
  }
  let narrowState;
  function resizeBoard() {
    const narrow = board.clientWidth < 370;
    if (narrow !== narrowState) { narrowState = narrow; arrange(); }
  }
  resizeBoard();
  if (window.ResizeObserver) new ResizeObserver(resizeBoard).observe(board);
  else {
    window.addEventListener("resize", resizeBoard);
    byId("yes").addEventListener("click", resizeBoard);
  }
  board.addEventListener("pointerdown", event => {
    const key = event.target.closest(".key");
    if (!key || event.button !== 0) return;
    event.preventDefault();
    board.setPointerCapture(event.pointerId);
    press(key,event.pointerId);
  });
  board.addEventListener("pointermove", event => {
    if (!board.hasPointerCapture(event.pointerId)) return;
    const key = document.elementFromPoint(event.clientX,event.clientY)?.closest(".key");
    if (key && board.contains(key)) press(key,event.pointerId);
    else release(event.pointerId);
  });
  ["pointerup","pointercancel","lostpointercapture"].forEach(name => {
    board.addEventListener(name,event => release(event.pointerId));
  });
  board.addEventListener("keydown", event => {
    if (!["Enter"," "].includes(event.key)) return;
    event.preventDefault();
    if (!event.repeat) press(event.target.closest(".key"),"keyboard");
  });
  board.addEventListener("keyup", event => {
    if (["Enter"," "].includes(event.key)) {
      event.preventDefault();
      release("keyboard");
    }
  });
  board.addEventListener("focusout", () => release("keyboard"));
  board.addEventListener("click", event => {
    if (event.detail !== 0) return;
    press(event.target.closest(".key"),"assistive");
    window.setTimeout(() => release("assistive"),190);
  });
  window.addEventListener("blur",releaseAll);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      releaseAll();
      playing.forEach(voice => voice.stop());
    }
  });
  reduced.addEventListener("change", () => { if (reduced.matches && light) light.cancel(); });
})();
