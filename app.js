  "zh-TW": { t: "⚡ AI 極速導航眼鏡", btn: "📷 啟動極速視覺導航", load: "⏳ 開啟相機與神經網路中...", ok: "✅ 導航已啟動：請將鏡頭對準人、杯子或手機測試", s1: "極速導航啟動", s2: "偵測開始", d: "危險！極度靠近，", n: "靠近，", l: "左前方", c: "正前方", r: "右前方", h: "有", td: "極近", tn: "靠近", tf: "較遠", rl: "紅燈，請停下", gl: "綠燈，可通行", ai: "🧠 拍照問 AI：描述前方路況與文字", ana: "🤔 AI 分析中...", nok: "請先輸入 Gemini API Key", lb: { person: "行人", bicycle: "腳踏車", car: "汽車", motorcycle: "機車", bus: "公車", truck: "卡車", "traffic light": "紅綠燈", "fire hydrant": "消防栓", "stop sign": "停車標誌", bench: "長椅", dog: "狗", cat: "貓", backpack: "背包", umbrella: "雨傘", handbag: "手提包", suitcase: "行李箱", bottle: "瓶子", cup: "杯子", chair: "椅子", couch: "沙發", "potted plant": "盆栽", bed: "床", "dining table": "桌子", toilet: "馬桶", tv: "螢幕", laptop: "筆電", mouse: "滑鼠", keyboard: "鍵盤", "cell phone": "手機", book: "書本", clock: "時鐘", scissors: "剪刀", door: "門" } },
  "zh-CN": { t: "⚡ AI 极速导航眼镜", btn: "📷 启动极速视觉导航", load: "⏳ 加载引擎中...", ok: "✅ 导航已启动", s1: "导航启动", s2: "检测开始", d: "危险！极度靠近，", n: "靠近，", l: "左前方", c: "正前方", r: "右前方", h: "有", td: "极近", tn: "靠近", tf: "较远", rl: "红灯，请停下", gl: "绿灯，可通行", ai: "🧠 拍照问 AI：描述前方路况", ana: "🤔 AI 分析中...", nok: "请先输入 API Key", lb: { person: "行人", bicycle: "自行车", car: "汽车", motorcycle: "摩托车", bus: "公交车", truck: "卡车", "traffic light": "红绿灯", "fire hydrant": "消防栓", "stop sign": "停车标志", bench: "长椅", dog: "狗", cat: "猫", backpack: "背包", umbrella: "雨伞", handbag: "手提包", suitcase: "行李箱", bottle: "瓶子", cup: "杯子", chair: "椅子", couch: "沙发", "potted plant": "盆栽", bed: "床", "dining table": "桌子", toilet: "马桶", tv: "屏幕", laptop: "笔记本", "cell phone": "手机", book: "书本", door: "门" } },
  "zh-CN": { t: "⚡ AI 极速导航眼镜", btn: "📷 启动极速视觉导航", load: "⏳ 开启相机中...", ok: "✅ 导航已启动", s1: "导航启动", s2: "检测开始", d: "危险！极度靠近，", n: "靠近，", l: "左前方", c: "正前方", r: "右前方", h: "有", td: "极近", tn: "靠近", tf: "较远", rl: "红灯，请停下", gl: "绿灯，可通行", ai: "🧠 拍照问 AI：描述前方路况", ana: "🤔 AI 分析中...", nok: "请先输入 API Key", lb: { person: "行人", bicycle: "自行车", car: "汽车", motorcycle: "摩托车", bus: "公交车", truck: "卡车", "traffic light": "红绿灯", "fire hydrant": "消防栓", "stop sign": "停车标志", bench: "长椅", dog: "狗", cat: "猫", backpack: "背包", umbrella: "雨伞", handbag: "手提包", suitcase: "行李箱", bottle: "瓶子", cup: "杯子", chair: "椅子", couch: "沙发", "potted plant": "盆栽", bed: "床", "dining table": "桌子", toilet: "马桶", tv: "屏幕", laptop: "笔记本", "cell phone": "手机", book: "书本", door: "门" } },
  "en-US": { t: "⚡ AI Turbo Glasses", btn: "📷 Start Navigation", load: "⏳ Loading Engine...", ok: "✅ Active", s1: "Starting", s2: "Active", d: "Danger! Very close, ", n: "Close, ", l: "Left, ", c: "Ahead, ", r: "Right, ", h: "", td: "CLOSE", tn: "NEAR", tf: "FAR", rl: "Red light, stop", gl: "Green light", ai: "🧠 Ask AI: Describe Scene", ana: "🤔 Analyzing...", nok: "Enter API Key first", lb: {} }
  "en-US": { t: "⚡ AI Turbo Glasses", btn: "📷 Start Navigation", load: "⏳ Starting Camera...", ok: "✅ Active", s1: "Starting", s2: "Active", d: "Danger! Very close, ", n: "Close, ", l: "Left, ", c: "Ahead, ", r: "Right, ", h: "", td: "CLOSE", tn: "NEAR", tf: "FAR", rl: "Red light, stop", gl: "Green light", ai: "🧠 Ask AI: Describe Scene", ana: "🤔 Analyzing...", nok: "Enter API Key first", lb: {} }
 };
 };
 
 
 let lang = "zh-TW", lastT = 0, lastS = "", lastU = 0, busy = false, model = null;
 let lang = "zh-TW", lastT = 0, lastS = "", lastU = 0, busy = false, model = null;
 @@ -88,9 +88,6 @@ async function loop() {
 btn.onclick = async () => {
 btn.onclick = async () => {
   const x = T[lang]; btn.disabled = true; btn.innerText = x.load; st.innerText = x.load; speak(x.s1, 1, true);
   const x = T[lang]; btn.disabled = true; btn.innerText = x.load; st.innerText = x.load; speak(x.s1, 1, true);
   try {
   try {
    if (typeof cocoSsd === "undefined") {
      throw new Error("AI 引擎尚未下載完成，請等 3 秒再按一次或檢查網路");
    }
     const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
     const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
     v.srcObject = s;
     v.srcObject = s;
     await new Promise(r => { v.onloadedmetadata = () => { v.play(); c.width = v.videoWidth; c.height = v.videoHeight; r(); }; });
     await new Promise(r => { v.onloadedmetadata = () => { v.play(); c.width = v.videoWidth; c.height = v.videoHeight; r(); }; });
 @@ -113,8 +110,8 @@ aiBtn.onclick = async () => {
     sc.getContext("2d").drawImage(v, 0, 0);
     sc.getContext("2d").drawImage(v, 0, 0);
     const b64 = sc.toDataURL("image/jpeg", 0.7).split(",")[1];
     const b64 = sc.toDataURL("image/jpeg", 0.7).split(",")[1];
     const pm = { "zh-TW": "繁體中文簡短描述前方路況、障礙物與文字標示（50字內）。", "zh-CN": "简体中文简短描述前方路况、障碍物与文字标识（50字内）。", "en-US": "Briefly describe path, obstacles and text in under 30 words." };
     const pm = { "zh-TW": "繁體中文簡短描述前方路況、障礙物與文字標示（50字內）。", "zh-CN": "简体中文简短描述前方路况、障碍物与文字标识（50字内）。", "en-US": "Briefly describe path, obstacles and text in under 30 words." };
    const api = "https://generativelanguage." + "https://googleapis.com" + k;
    const apiHost = String.fromCharCode(104,116,116,112,115,58,47,47,103,101,110,101,114,97,116,105,118,101,108,97,110,103,117,97,103,101,46,103,111,111,103,108,101,97,112,105,115,46,99,111,109);
    const res = await fetch(api, {
    const res = await fetch(apiHost + "/v1beta/models/gemini-2.5-flash:generateContent?key=" + k, {
       method: "POST", headers: { "Content-Type": "application/json" },
       method: "POST", headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ contents: [{ parts: [{ text: pm[lang] }, { inline_data: { mime_type: "image/jpeg", data: b64 } }] }] })
       body: JSON.stringify({ contents: [{ parts: [{ text: pm[lang] }, { inline_data: { mime_type: "image/jpeg", data: b64 } }] }] })
     });
     });
