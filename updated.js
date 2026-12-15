/* 최종 수정 일시 표시 (모든 앱 공통)
 *
 * 쓰는 법: 페이지 <head> 안에
 *   <script src="https://cgn210-alt.github.io/updated.js"></script>
 * 를 넣으면 페이지 하단에 "최종 수정 2026.12.16 14:05" 가 나옵니다.
 * (앱 스크립트보다 먼저 cgnUpdated 가 준비되도록 <head>에 defer 없이 넣습니다)
 *
 * 표시 시각은 아래 둘 중 더 최근 시각입니다.
 *  1) 사이트를 마지막으로 올린 시각 — GitHub Pages가 알려 주는 페이지의 수정 시각(Last-Modified)
 *  2) 관리자 페이지에서 내용을 저장한 시각 — 앱이 Firebase에서 읽어 cgnUpdated(시각) 으로 알려 줌
 *
 * 표시 위치를 정하고 싶으면 페이지 안에 <div id="cgn-updated"></div> 를 두면 그 자리에 나옵니다.
 * 없으면 <body> 맨 끝에 붙습니다.
 */
(function () {
  if (window.cgnUpdated) return;
  var best = 0, box = null;

  // 1) 사이트를 올린 시각. Last-Modified 가 없으면 브라우저는 지금 시각을 주므로 그때는 쓰지 않는다.
  var lm = Date.parse(document.lastModified);
  if (lm && Math.abs(Date.now() - lm) > 10000) best = lm;

  function fmt(t) {
    var p = {};
    new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(t))
      .forEach(function (x) { p[x.type] = x.value; });
    return p.year + "." + p.month + "." + p.day + " " + p.hour + ":" + p.minute;
  }
  function draw() {
    if (!best || !document.body) return;
    if (!box) {
      box = document.getElementById("cgn-updated");
      if (!box) { box = document.createElement("div"); box.id = "cgn-updated"; document.body.appendChild(box); }
      box.style.cssText += ";text-align:center;font-size:12px;line-height:1.5;color:#78716c;padding:20px 12px 24px;" +
        "font-family:-apple-system,BlinkMacSystemFont,'Malgun Gothic','Apple SD Gothic Neo',sans-serif";
    }
    box.textContent = "최종 수정 " + fmt(best);
  }

  // 2) 관리자가 저장한 시각을 앱이 알려 줄 때 부른다. 숫자(밀리초)나 날짜 문자열 모두 받는다.
  window.cgnUpdated = function (t) {
    var n = typeof t === "number" ? t : Date.parse(t);
    if (n && n > best && n < Date.now() + 86400000) { best = n; draw(); }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw);
  else draw();
})();
