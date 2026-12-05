(function () {
  if (window.__tgFloat) return;
  window.__tgFloat = true;

  var LINK = "https://t.me/+v4i1Yebyj6MzMGM1";
  var MSGS = [
    "📢 Refund ke ताज़ा अपडेट सबसे पहले पाएं",
    "⏰ 31 दिसंबर की डेडलाइन का रिमाइंडर पाएं",
    "✅ फ्री चैनल: कोई फीस, OTP या पैसा नहीं",
    "🔔 पोर्टल की हर नई खबर Telegram पर"
  ];

  var css = `
  #tg-float{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:99999;display:flex;align-items:center;gap:10px;flex-direction:row-reverse;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  #tg-btn{position:relative;width:60px;height:60px;border-radius:50%;background:#229ED9;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(34,158,217,.5);text-decoration:none;animation:tgPulse 2s infinite;transition:transform .2s}
  #tg-btn:hover{transform:scale(1.08)}
  #tg-btn svg{width:32px;height:32px;fill:#fff}
  #tg-badge{position:absolute;top:-2px;right:-2px;background:#ef4444;color:#fff;font-size:12px;font-weight:700;min-width:20px;height:20px;border-radius:10px;display:flex;align-items:center;justify-content:center;border:2px solid #fff}
  #tg-bubble{position:relative;max-width:230px;background:#fff;color:#111;padding:10px 28px 10px 12px;border-radius:14px;font-size:14px;line-height:1.35;box-shadow:0 6px 24px rgba(0,0,0,.2);opacity:0;transform:translateX(12px);transition:all .4s;pointer-events:none;cursor:pointer}
  #tg-bubble.show{opacity:1;transform:none;pointer-events:auto}
  #tg-bubble b{color:#229ED9}
  #tg-x{position:absolute;top:2px;right:6px;border:0;background:none;font-size:18px;color:#888;cursor:pointer;line-height:1}
  @keyframes tgPulse{0%{box-shadow:0 0 0 0 rgba(34,158,217,.6)}70%{box-shadow:0 0 0 18px rgba(34,158,217,0)}100%{box-shadow:0 0 0 0 rgba(34,158,217,0)}}
  @media(max-width:480px){#tg-bubble{max-width:180px;font-size:13px}}
  @media(prefers-color-scheme:dark){#tg-bubble{background:#1f2937;color:#f3f4f6}}
  `;

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var wrap = document.createElement("div");
  wrap.id = "tg-float";
  wrap.innerHTML =
    '<a id="tg-btn" href="' + LINK + '" target="_blank" rel="noopener" aria-label="Telegram चैनल जॉइन करें">' +
      '<svg viewBox="0 0 24 24"><path d="M9.78 15.17l-.4 4.04c.58 0 .83-.25 1.14-.55l2.73-2.6 5.66 4.14c1.04.58 1.77.27 2.05-.96l3.72-17.4c.34-1.53-.55-2.13-1.57-1.75L1.25 10.5c-1.5.58-1.48 1.42-.26 1.8l5.6 1.75L19.6 6.2c.62-.4 1.18-.18.72.22"/></svg>' +
      '<span id="tg-badge">1</span>' +
    '</a>' +
    '<div id="tg-bubble" role="link"><button id="tg-x" aria-label="बंद करें">×</button><span id="tg-msg"></span></div>';
  document.body.appendChild(wrap);

  var bubble = document.getElementById("tg-bubble");
  var msg = document.getElementById("tg-msg");
  var i = 0, closed = false;

  function setMsg() {
    msg.innerHTML = MSGS[i % MSGS.length];
    i++;
  }
  function cycle() {
    if (closed) return;
    setMsg();
    bubble.classList.add("show");
    setTimeout(function () {
      bubble.classList.remove("show");
      setTimeout(cycle, 12000);
    }, 6000);
  }

  setTimeout(cycle, 3000);

  bubble.addEventListener("click", function (e) {
    if (e.target.id === "tg-x") { closed = true; bubble.classList.remove("show"); return; }
    window.open(LINK, "_blank", "noopener");
  });
})();
