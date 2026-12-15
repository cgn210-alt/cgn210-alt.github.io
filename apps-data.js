// 앱 모음 기본 목록
// Firebase 설정 전이거나 Firebase에 저장된 목록이 없을 때 이 목록이 보입니다.
// 관리자 페이지(admin.html)에서 처음 저장할 때도 이 목록에서 시작합니다.
var DEFAULT_APPS = {
  sections: [
    {
      key: "jjr",
      title: "중종로공동체",
      groups: [
        { title: "예배 · 기도", apps: [
          { name: "순예배 주보", desc: "순예배 순서와 한 주간의 기도제목", url: "https://cgn210-alt.github.io/jjr-sunmoim/sunmoim.html" },
          { name: "기도로 잇고, 예배로 피어나다", desc: "상반기 종강예배 & 릴레이 기도", url: "https://cgn210-alt.github.io/jjr-jonggangye-2026/" }
        ]},
        { title: "조직 · 명단", apps: [
          { name: "조직도", desc: "공동체 섬김 조직과 다락방 구성", url: "https://cgn210-alt.github.io/jjr-org/orgchart.html" },
          { name: "다락방별 명단", desc: "믿음 · 소망 · 사랑 다락방과 순 구성", url: "https://cgn210-alt.github.io/jjr-org/org.html" }
        ]},
        { title: "섬김 · 행사", apps: [
          { name: "2026 사르밧 프로젝트", desc: "감사의 쌀 나눔 순별 현황", url: "https://cgn210-alt.github.io/jjr-sarabat2026/sarabat.html" }
        ]}
      ]
    },
    {
      key: "cgn",
      title: "CGN 사내",
      groups: [
        { title: "업무 · 행정", apps: [
          { name: "CGN 주차 신청", desc: "별관 · 남경 주차 주간 신청", url: "https://cgn210-alt.github.io/cgn-parking/" },
          { name: "2027 경영관리실 예산 총괄", desc: "허용 계정 전용", url: "https://cgn210-alt.github.io/cgn-budget/" },
          { name: "조문 차량 배차표", desc: "조문 차량 탑승 배차", url: "https://cgn210-alt.github.io/jjr-baecharyo/funeral_transport.html" }
        ]},
        { title: "예배 · 섬김", apps: [
          { name: "EM1 · CGN 찬양팀", desc: "매일 아침, 오직 한 분께 · 회사 메일 로그인", url: "https://cgn210-alt.github.io/cgn-praise/" }
        ]},
        { title: "사내 안내", apps: [
          { name: "철하네 꿀 부사사과", desc: "가격 안내와 주문 계산기", url: "https://cgn210-alt.github.io/cgn-apple/" },
          { name: "빙글빙글, 나의 땡스!", desc: "연말 공동 나눔 캠페인 돌림판", url: "https://cgn210-alt.github.io/cgn-thanks-wheel/" }
        ]},
        { title: "콘텐츠", apps: [
          { name: "날마다 · 퐁당", desc: "오늘의 추천 콘텐츠와 말씀", url: "https://cgn210-alt.github.io/nalmada/" },
          { name: "날마다", desc: "일일통독 · 생명의 삶 · 퐁당", url: "https://cgn210-alt.github.io/nalmada-daily/" }
        ]}
      ]
    }
  ]
};

// 목록을 화면에 그리는 함수(허브 페이지와 관리자 페이지 미리보기에서 함께 씀)
function escHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function safeLink(u) {
  try { var x = new URL(String(u || "").trim()); return /^https?:$/.test(x.protocol) ? x.href : null; } catch (e) { return null; }
}
// Firebase는 빈 배열을 저장하지 않으므로 읽을 때 빈 값을 채워 넣는다
function normApps(d) {
  var secs = (d && d.sections) ? [].concat(d.sections) : [];
  return { sections: secs.filter(Boolean).map(function (s) {
    return { key: s.key === "jjr" ? "jjr" : "cgn", title: s.title || "", groups: [].concat(s.groups || []).filter(Boolean).map(function (g) {
      return { title: g.title || "", apps: [].concat(g.apps || []).filter(Boolean).map(function (a) {
        return { name: a.name || "", desc: a.desc || "", url: a.url || "" };
      })};
    })};
  })};
}
function renderApps(root, data) {
  root.innerHTML = normApps(data).sections.map(function (s) {
    var groups = s.groups.map(function (g) {
      var cards = g.apps.map(function (a) {
        var u = safeLink(a.url);
        if (!u || !a.name) return "";
        return '<a class="card" href="' + escHtml(u) + '"><div class="name">' + escHtml(a.name) + '</div>' +
          (a.desc ? '<div class="desc">' + escHtml(a.desc) + '</div>' : '') + '</a>';
      }).join("");
      return cards ? '<h3>' + escHtml(g.title) + '</h3><div class="grid">' + cards + '</div>' : "";
    }).join("");
    return groups ? '<section class="' + s.key + '"><h2>' + escHtml(s.title) + '</h2>' + groups + '</section>' : "";
  }).join("");
}
