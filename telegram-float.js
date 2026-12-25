(function () {
  if (window.__tgFloat) return;
  window.__tgFloat = true;

  // Cross dabane ke baad kitne ghante tak widget dobara nahi dikhega (0 = sirf us page par band, har naye page par wapas aayega)
  var HIDE_HOURS = 1;
  var STORE_KEY = "tgFloatClosedAt";

  try {
    var closedAt = parseInt(localStorage.getItem(STORE_KEY), 10);
    if (closedAt && Date.now() - closedAt < HIDE_HOURS * 3600 * 1000) return;
  } catch (e) {}

  var LINK = "https://t.me/+v4i1Yebyj6MzMGM1";
  var MESSAGE = "📢 <b>रिफंड पाने का मौका ना गवाए</b><br><small>Telegram चैनल जॉइन करें👇</small>";

  var css = `
  #tg-float{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:99999;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Devanagari",sans-serif;-webkit-tap-highlight-color:transparent}
  #tg-bwrap{position:relative;animation:tgBounce 1.8s ease-in-out infinite}
  #tg-bubble{position:relative;display:block;width:min(255px,calc(100vw - 100px));background:linear-gradient(135deg,#ea580c,#f97316);color:#fff;padding:13px 15px;border-radius:16px;font-size:16px;line-height:1.4;font-weight:600;text-decoration:none;box-shadow:0 8px 26px rgba(234,88,12,.55);border:2px solid #fff}
  #tg-bubble b{font-weight:800;font-size:17px}
  #tg-bubble small{display:block;margin-top:4px;font-size:13px;font-weight:600;opacity:.95}
  #tg-bubble:after{content:"";position:absolute;bottom:-11px;right:24px;width:18px;height:18px;background:#f97316;border-right:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(45deg)}
  #tg-close{position:absolute;top:-9px;right:-7px;width:24px;height:24px;padding:0;border-radius:50%;background:#fff;border:1px solid #d4d4d4;box-shadow:0 2px 6px rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2}
  #tg-close:after{content:"";position:absolute;top:-8px;right:-8px;bottom:-8px;left:-8px}
  #tg-close svg{width:11px;height:11px;stroke:#404040;stroke-width:3;stroke-linecap:round;fill:none}
  #tg-close:hover{background:#f5f5f5}
  #tg-btn{position:relative;width:66px;height:66px;border-radius:50%;background:#229ED9;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-shadow:0 6px 20px rgba(34,158,217,.6);animation:tgPulse 2s infinite;margin-right:2px}
  #tg-btn svg{width:34px;height:34px;fill:#fff}
  #tg-badge{position:absolute;top:-4px;right:-4px;background:#ef4444;color:#fff;font-size:12px;font-weight:700;min-width:22px;height:22px;border-radius:11px;display:flex;align-items:center;justify-content:center;border:2px solid #fff}
  @keyframes tgBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  @keyframes tgPulse{0%{box-shadow:0 0 0 0 rgba(34,158,217,.7)}70%{box-shadow:0 0 0 20px rgba(34,158,217,0)}100%{box-shadow:0 0 0 0 rgba(34,158,217,0)}}
  @media(prefers-reduced-motion:reduce){#tg-bwrap,#tg-btn{animation:none}}
  `;

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var wrap = document.createElement("div");
  wrap.id = "tg-float";
  wrap.innerHTML =
    '<div id="tg-bwrap">' +
      '<a id="tg-bubble" href="' + LINK + '" target="_blank" rel="noopener">' + MESSAGE + '</a>' +
      '<button id="tg-close" type="button" aria-label="बंद करें"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '</div>' +
    '<a id="tg-btn" href="' + LINK + '" target="_blank" rel="noopener" aria-label="Telegram चैनल जॉइन करें">' +
      '<svg viewBox="0 0 24 24"><path d="M9.78 15.17l-.4 4.04c.58 0 .83-.25 1.14-.55l2.73-2.6 5.66 4.14c1.04.58 1.77.27 2.05-.96l3.72-17.4c.34-1.53-.55-2.13-1.57-1.75L1.25 10.5c-1.5.58-1.48 1.42-.26 1.8l5.6 1.75L19.6 6.2c.62-.4 1.18-.18.72.22"/></svg>' +
      '<span id="tg-badge">1</span>' +
    '</a>';
  document.body.appendChild(wrap);
    var INVITE = "v4i1Yebyj6MzMGM1";

  function openTelegram(e) {
    e.preventDefault();
    var ua = navigator.userAgent;

    if (/Android/i.test(ua)) {
      // Telegram app seedha khulega, na ho to t.me par chala jayega
      window.location.href =
        "intent://join?invite=" + INVITE +
        "#Intent;scheme=tg;package=org.telegram.messenger;" +
        "S.browser_fallback_url=" + encodeURIComponent(LINK) + ";end";
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      window.location.href = "tg://join?invite=" + INVITE;
      setTimeout(function () {
        if (!document.hidden) window.location.href = LINK;
      }, 1500);
    } else {
      window.location.href = LINK;
    }
  }

  var links = wrap.querySelectorAll("a");
  for (var k = 0; k < links.length; k++) {
    links[k].addEventListener("click", openTelegram);
  }

  // Cross button: widget band karo aur yaad rakho
  var closeBtn = document.getElementById("tg-close");
  closeBtn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    try { localStorage.setItem(STORE_KEY, String(Date.now())); } catch (err) {}
  });
})();
