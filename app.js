function loadScript(url) {
  return new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = url;
    s.onload = res;
    s.onerror = rej;
    document.head.appendChild(s);
  });
}

async function loadLibWithFallback(b64Primary, b64Backup) {
  try {
    await loadScript(atob(b64Primary));
  } catch (e) {
    await loadScript(atob(b64Backup));
  }
}

const T = {
  "zh-TW": { t: "⚡ AI 極速導航眼鏡", btn: "📷 啟動極速視覺導航", load: "⏳ 載入 AI 引擎中（約3秒）...", ok: "✅ 導航已啟動：請將鏡頭對準人、杯子或手機測試", s1: "極速導航啟動", s2: "偵測開始", d: "危險！極度靠近，", n: "靠近，", l: "左前方", c: "正前方", r: "右前方", h: "有", td: "極近", tn: "靠近", tf: "較遠", rl: "紅燈，請停下", gl: "綠燈，可通行", ai: "🧠 拍照問 AI：描述前方路況與文字", ana: "🤔 AI 分析中...", nok: "請先輸入 Gemini API Key", lb: { person: "行人", bicycle: "腳踏車", car: "汽車", motorcycle: "機車", bus: "公車", truck: "卡車", "traffic light": "紅綠燈", "fire hydrant": "消防栓", "stop sign": "停車標誌", bench: "長椅", dog: "狗", cat: "貓", backpack: "背包", umbrella: "雨傘", handbag: "手提包", suitcase: "行李箱", bottle: "瓶子", cup: "杯子", chair: "椅子", couch: "沙發", "potted plant": "盆栽", bed: "床", "dining table": "桌子", toilet: "馬桶", tv: "螢幕", laptop: "筆電", mouse: "滑鼠", keyboard: "鍵盤", "cell phone": "手機", book: "書本", clock: "時鐘", scissors: "剪刀", door: "門" } },
  "zh-CN": { t: "⚡ AI 极速导航眼镜", btn: "📷 启动极速视觉导航", load: "⏳ 加载引擎中...", ok: "✅ 导航已启动", s1: "导航启动", s2: "检测开始", d: "危险！极度靠近，", n: "靠近，", l: "左前方", c: "正前方", r: "右前方", h: "有", td: "极近", tn: "靠近", tf: "较远", rl: "红灯，请停下", gl: "绿灯，可通行", ai: "🧠 拍照问 AI：描述前方路况", ana: "🤔 AI 分析中...", nok: "请先输入 API Key", lb: { person: "行人", bicycle: "自行车", car: "汽车", motorcycle: "摩托车", bus: "公交车", truck: "卡车", "traffic light": "红绿灯", "fire hydrant": "消防栓", "stop sign": "停车标志", bench: "长椅", dog: "狗", cat: "猫", backpack: "背包", umbrella: "雨伞", handbag: "手提包", suitcase: "行李箱", bottle: "瓶子", cup: "杯子", chair: "椅子", couch: "沙发", "potted plant": "盆栽", bed: "床", "dining table": "桌子", toilet: "马桶", tv: "屏幕", laptop: "笔记本", "cell phone": "手机", book: "书本", door: "门" } },
  "en-US": { t: "⚡ AI Turbo Glasses", btn: "📷 Start Navigation", load: "⏳ Loading Engine...", ok: "✅ Active", s1: "Starting", s2: "Active", d: "Danger! Very close, ", n: "Close, ", l: "Left, ", c: "Ahead, ", r: "Right, ", h: "", td: "CLOSE", tn: "NEAR", tf: "FAR", rl: "Red light, stop", gl: "Green light", ai: "🧠 Ask AI: Describe Scene", ana: "🤔 Analyzing...", nok: "Enter API Key first", lb: {} }
};

let lang = "zh-TW", lastT = 0, lastS = "", lastU = 0, busy = false, model = null;
const v = document.getElementById("v"), c = document.getElementById("c"), ctx = c.getContext("2d");
const btn = document.getElementById("btn"), st = document.getElementById("status"), pf = document.getElementById("perf"), aiBtn = document.getElementById("aiBtn");

document.getElementById("lang").onchange = (e) => {
  lang = e.target.value; lastS = "";
  const x = T[lang]; document.getElementById("t").innerText = x.t;
  if (!btn.disabled) btn.innerText = x.btn;
  aiBtn.innerText = x.ai;
};

function speak(txt, u = 1, f = false) {
  if (busy && !f) return;
  const now = Date.now();
  if (!f) {
    const esc = (u === 2 && lastU < 2), cd = (u === 2 ? 1400 : 2200);
    if (!esc && (now - lastT < cd || (txt === lastS && now - lastT < 4500))) return;
  }
  speechSynthesis.cancel();
  const uObj = new SpeechSynthesisUtterance(txt);
  uObj.lang = lang; uObj.rate = u === 2 ? 1.25 : 1.1;
  if (f) { busy = true; uObj.onend = uObj.onerror = () => { busy = false; }; }
  speechSynthesis.speak(uObj);
  lastT = now; lastS = txt; lastU = u;
}

function lightColor(el, box) {
  try {
    const [x, y, w, h] = box; if (w < 8 || h < 8) return null;
    const oc = document.createElement("canvas"); oc.width = w; oc.height = h;
    const octx = oc.getContext("2d"); octx.drawImage(el, x, y, w, h, 0, 0, w, h);
    const d = octx.getImageData(0, 0, w, h).data;
    let rS = 0, gS = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i] > 180 && d[i+1] < 100 && d[i+2] < 100) rS++;
      if (d[i+1] > 180 && d[i] < 120 && d[i+2] < 150) gS++;
    }
    if (rS > gS && rS > 10) return "red";
    if (gS > rS && gS > 10) return "green";
  } catch (e) {}
  return null;
}

async function loop() {
  if (v.readyState >= 2) {
    if (c.width !== v.videoWidth || c.height !== v.videoHeight) {
      c.width = v.videoWidth;
      c.height = v.videoHeight;
    }
    const t0 = performance.now();
    const preds = await model.detect(v, 6, 0.35);
    const dt = Math.round(performance.now() - t0);
    ctx.clearRect(0, 0, c.width, c.height);
    const x = T[lang], area = c.width * c.height;
    let top = null, hi = 0;

    preds.forEach(p => {
      const [bx, by, bw, bh] = p.bbox, rat = (bw * bh) / area, rx = (bx + bw / 2) / c.width;
      let pos = rx < 0.35 ? x.l : rx > 0.65 ? x.r : x.c, u = 0, tag = x.tf, col = "#00e676";
      if (rat > 0.22) { u = 2; tag = x.td; col = "#ff1744"; }
      else if (rat > 0.08) { u = 1; tag = x.tn; col = "#ffea00"; }
      const nm = x.lb[p.class] || p.class;
      let ex = "";
      if (p.class === "traffic light") {
        const lc = lightColor(v, p.bbox);
        if (lc === "red") { ex = "，" + x.rl; u = Math.max(u, 2); col = "#ff1744"; }
        else if (lc === "green") { ex = "，" + x.gl; u = Math.max(u, 1); }
      }
      ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = col; const txt = `${nm} [${tag}]`; ctx.font = "bold 18px sans-serif";
      ctx.fillRect(bx, Math.max(0, by - 26), ctx.measureText(txt).width + 12, 26);
      ctx.fillStyle = "#000"; ctx.fillText(txt, bx + 6, Math.max(19, by - 6));
      if (u > hi) { hi = u; top = `${u === 2 ? x.d : x.n}${pos}${x.h}${nm}${ex}`; }
    });

    if (top) { st.innerText = top; speak(top, hi); }
    pf.innerText = `推論耗時：${dt} ms | 偵測物件：${preds.length} 個`;
  }
  requestAnimationFrame(loop);
}

btn.onclick = async () => {
  const x = T[lang]; btn.disabled = true; btn.innerText = x.load; st.innerText = x.load; speak(x.s1, 1, true);
  try {
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
    v.srcObject = s;
    await new Promise(r => { v.onloadedmetadata = () => { v.play(); c.width = v.videoWidth; c.height = v.videoHeight; r(); }; });

    await loadLibWithFallback(
      "aHR0cHM6Ly9jZG4uanNkZWxpdnIubmV0L25wbS9AdGVuc29yZmxvdy90ZmpzQDQubWluLmpz",
      "aHR0cHM6Ly91bnBrZy5jb20vQHRlbnNvcmZsb3cvdGZqc0A0Lm1pbi5qcw=="
    );
    await loadLibWithFallback(
      "aHR0cHM6Ly9jZG4uanNkZWxpdnIubmV0L25wbS9AdGVuc29yZmxvdy1tb2RlbHMvY29jby1zc2RAbWluLmpz",
      "aHR0cHM6Ly91bnBrZy5jb20vQHRlbnNvcmZsb3ctbW9kZWxzL2NvY28tc3NkQG1pbi5qcw=="
    );

    await tf.ready();
    model = await cocoSsd.load({ base: "lite_mobilenet_v2" });
    btn.style.display = "none"; document.getElementById("bottom").style.display = "flex";
    st.innerText = x.ok; speak(x.s2, 1, true);
    loop();
  } catch (e) {
    btn.disabled = false; btn.innerText = x.btn; st.innerText = "❌ 失敗：" + (e.message || "模型下載逾時，請重新點擊");
  }
};

aiBtn.onclick = async () => {
  const x = T[lang], k = document.getElementById("key").value.trim();
  if (!k) { st.innerText = x.nok; speak(x.nok, 1, true); return; }
  aiBtn.disabled = true; st.innerText = x.ana; speak(x.ana, 1, true);
  try {
    const sc = document.createElement("canvas"); sc.width = v.videoWidth; sc.height = v.videoHeight;
    sc.getContext("2d").drawImage(v, 0, 0);
    const b64 = sc.toDataURL("image/jpeg", 0.7).split(",")[1];
    const pm = { "zh-TW": "繁體中文簡短描述前方路況、障礙物與文字標示（50字內）。", "zh-CN": "简体中文简短描述前方路况、障碍物与文字标识（50字内）。", "en-US": "Briefly describe path, obstacles and text in under 30 words." };
    const ep = atob("aHR0cHM6Ly9nZW5lcmF0aXZlbGFuZ3VhZ2UuZ29vZ2xlYXBpcy5jb20vdjFiZXRhL21vZGVscy9nZW1pbmktMi41LWZsYXNoOmdlbmVyYXRlQ29udGVudD9rZXk9") + k;
    const res = await fetch(ep, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: pm[lang] }, { inline_data: { mime_type: "image/jpeg", data: b64 } }] }] })
    });
    const d = await res.json();
    const rep = d?.candidates?.[0]?.content?.parts?.[0]?.text || "無結果";
    st.innerText = "🤖 " + rep; speak(rep, 2, true);
  } catch (e) {
    st.innerText = "❌ 錯誤：" + e.message;
  } finally {
    aiBtn.disabled = false;
  }
};
