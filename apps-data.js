// 앱 모음 기본 목록
// Firebase 설정 전이거나 Firebase에 저장된 목록이 없을 때 이 목록이 보입니다.
// 관리자 페이지(admin.html)에서 처음 저장할 때도 이 목록에서 시작합니다.
var DEFAULT_APPS = {
  sections: [
    {
      key: "cgn",
      title: "CGN 사내",
      groups: [
        { title: "업무 · 행정", apps: [
          { icon: "car", name: "CGN 주차 신청", desc: "별관 · 남경 주차 주간 신청", url: "https://cgn210-alt.github.io/cgn-parking/" },
          { icon: "chart", name: "2027 경영관리실 예산 총괄", desc: "허용 계정 전용", url: "https://cgn210-alt.github.io/cgn-budget/" },
          { icon: "bus", name: "조문 차량 배차표", desc: "조문 차량 탑승 배차", url: "https://cgn210-alt.github.io/jjr-baecharyo/funeral_transport.html" }
        ]},
        { title: "예배 · 섬김", apps: [
          { icon: "music", name: "EM1 · CGN 찬양팀", desc: "매일 아침, 오직 한 분께 · 회사 메일 로그인", url: "https://cgn210-alt.github.io/cgn-praise/" }
        ]},
        { title: "사내 안내", apps: [
          { icon: "apple", name: "철하네 꿀 부사사과", desc: "가격 안내와 주문 계산기", url: "https://cgn210-alt.github.io/cgn-apple/" },
          { icon: "wheel", name: "빙글빙글, 나의 땡스!", desc: "연말 공동 나눔 캠페인 돌림판", url: "https://cgn210-alt.github.io/cgn-thanks-wheel/" }
        ]},
        { title: "콘텐츠", apps: [
          { icon: "book", name: "날마다", desc: "일일통독 · 생명의 삶 · 퐁당", url: "https://cgn210-alt.github.io/nalmada-daily/" },
          { icon: "sliders", name: "날마다 관리자", desc: "날짜별 콘텐츠 사전 등록 (등록된 구글 계정)", url: "https://cgn210-alt.github.io/nalmada-daily/?admin" }
        ]}
      ]
    },
    {
      key: "jjr",
      title: "중종로공동체",
      groups: [
        { title: "예배 · 기도", apps: [
          { icon: "doc", name: "순예배 주보", desc: "순예배 순서와 한 주간의 기도제목", url: "https://cgn210-alt.github.io/jjr-sunmoim/sunmoim.html" },
          { icon: "flower", name: "기도로 잇고, 예배로 피어나다", desc: "상반기 종강예배 & 릴레이 기도", url: "https://cgn210-alt.github.io/jjr-jonggangye-2026/" }
        ]},
        { title: "조직 · 명단", apps: [
          { icon: "org", name: "조직도", desc: "공동체 섬김 조직과 다락방 구성", url: "https://cgn210-alt.github.io/jjr-org/orgchart.html" },
          { icon: "people", name: "다락방별 명단", desc: "믿음 · 소망 · 사랑 다락방과 순 구성", url: "https://cgn210-alt.github.io/jjr-org/org.html" }
        ]},
        { title: "섬김 · 행사", apps: [
          { icon: "rice", name: "2026 사르밧 프로젝트", desc: "감사의 쌀 나눔 순별 현황", url: "https://cgn210-alt.github.io/jjr-sarabat2026/sarabat.html" }
        ]}
      ]
    },
    {
      key: "me",
      title: "개인",
      groups: [
        { title: "결혼식", apps: [
          { icon: "heart", name: "결혼식 하객 접수", desc: "식장 하객 접수 · 허용 계정 로그인", url: "https://cgn210-alt.github.io/wedding-guest/" },
          { icon: "check", name: "하객 접수 관리자", desc: "명단 · 통계 · 답례 관리", url: "https://cgn210-alt.github.io/wedding-guest/admin.html" }
        ]}
      ]
    }
  ]
};

// 앱 카드 그림 아이콘(24x24 선 그림). 관리자 페이지에서 고를 수 있습니다.
// 새 그림을 넣으려면 아래에 [이름, 그림] 한 줄을 추가하세요.
var ICONS = {
  doc:      ["문서",      '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>'],
  book:     ["책",        '<path d="M12 6C10 4.5 7 4 4 4.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6z"/><path d="M12 6v14.5"/>'],
  flower:   ["꽃",        '<path d="M12 13.5c-3.4 0-5.5-2.6-5.5-6.5l2.8 2.2L12 4.5l2.7 4.7L17.5 7c0 3.9-2.1 6.5-5.5 6.5z"/><path d="M12 13.5V21M12 18.5c-2.3 0-4.2-1.3-4.8-3.3M12 17.5c2.3 0 4.2-1.3 4.8-3.3"/>'],
  heart:    ["하트",      '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>'],
  cross:    ["십자가",    '<path d="M12 3v18M6.5 8.5h11"/>'],
  music:    ["음표",      '<path d="M9 18V5.5l11-2V16"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'],
  play:     ["재생",      '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>'],
  org:      ["조직도",    '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>'],
  people:   ["사람들",    '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.1c2.6.5 4.5 2.9 4.5 5.9"/>'],
  rice:     ["밥그릇",    '<path d="M3 11h18a9 7 0 0 1-18 0z"/><path d="M9 20.5h6M8.5 8 9.5 6M12 7.5V5M15.5 8l-1-2"/>'],
  car:      ["자동차",    '<path d="M6 16H4v-4l2-5h12l2 5v4h-2M10 16h4M4 12h16"/><circle cx="8" cy="16" r="2"/><circle cx="16" cy="16" r="2"/>'],
  bus:      ["승합차",    '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M7 18v2.5M17 18v2.5"/><circle cx="8" cy="14.5" r=".6"/><circle cx="16" cy="14.5" r=".6"/>'],
  chart:    ["차트",      '<path d="M4 20h16M7 20v-6M12 20V7M17 20v-9"/>'],
  apple:    ["사과",      '<path d="M12 7.5c-1.5-1-3-1.3-4.5-1C5 7 4 9.3 4 11.8 4 16.2 7 21 9.5 21c1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c2.5 0 5.5-4.8 5.5-9.2 0-2.5-1-4.8-3.5-5.3-1.5-.3-3 0-4.5 1z"/><path d="M12 7.5c0-2 1-3.5 3-4.5"/>'],
  wheel:    ["돌림판",    '<circle cx="12" cy="13" r="8"/><path d="M12 5v16M5.1 9l13.8 8M5.1 17l13.8-8M10 2h4l-2 3z"/>'],
  gift:     ["선물",      '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1-3-5-4-5-1.5S10 8 12 8zM12 8c1-3 5-4 5-1.5S14 8 12 8z"/>'],
  calendar: ["달력",      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],
  check:    ["체크리스트", '<path d="M10 6h10M10 12h10M10 18h10M4 6l1.2 1.2L7.5 5M4 12l1.2 1.2L7.5 11M4 18l1.2 1.2L7.5 17"/>'],
  bell:     ["알림",      '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>'],
  pin:      ["장소",      '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'],
  home:     ["집",        '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>'],
  camera:   ["카메라",    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>'],
  sliders:  ["설정",      '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'],
  link:     ["링크",      '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>']
};
// 저장된 목록에 그림이 없으면 기본 목록에서 같은 주소의 그림을 찾아 쓴다
var ICON_BY_URL = {};
DEFAULT_APPS.sections.forEach(function (s) { s.groups.forEach(function (g) { g.apps.forEach(function (a) { if (a.icon) ICON_BY_URL[a.url] = a.icon; }); }); });
// 관리자 페이지에서 '첫 글자'로 저장된 앱 중 그림을 정해 둔 주소(관리자에서 다른 그림을 고르면 그 그림이 우선)
var ICON_FIX = {
  "https://cgn210-alt.github.io/jjr-baecharyo/admin.html": "sliders",
  "https://cgn210-alt.github.io/cgn-links/": "link"
};
// 아이콘 칸 HTML: 그림이 없으면(letter) 앱 이름 첫 글자
function iconHtml(a) {
  var k = a.icon, ic = ICONS[k];
  if (ic) return '<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic[1] + '</svg></span>';
  var ch = Array.from(String(a.name || "").replace(/^[\s\d·.,!-]+/, ""))[0] || "·";
  return '<span class="ico letter" aria-hidden="true">' + escHtml(ch) + '</span>';
}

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
  var secs = (d && d.sections) ? [].concat(d.sections).filter(Boolean) : [];
  // 저장된 목록에 없는 구역(나중에 새로 만든 구역)은 기본 목록에서 붙인다
  if (secs.length) DEFAULT_APPS.sections.forEach(function (ds) {
    if (!secs.some(function (s) { return s.key === ds.key; })) secs.push(ds);
  });
  return { sections: secs.map(function (s) {
    return { key: (s.key === "jjr" || s.key === "me") ? s.key : "cgn", title: s.title || "", groups: [].concat(s.groups || []).filter(Boolean).map(function (g) {
      return { title: g.title || "", apps: [].concat(g.apps || []).filter(Boolean).map(function (a) {
        var icon = ICONS[a.icon] ? a.icon : (a.icon === "letter" && !ICON_FIX[a.url]) ? "letter" : (ICON_FIX[a.url] || ICON_BY_URL[a.url] || "letter");
        return { icon: icon, name: a.name || "", desc: a.desc || "", url: a.url || "" };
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
        return '<a class="card" href="' + escHtml(u) + '">' + iconHtml(a) + '<span class="txt"><span class="name">' + escHtml(a.name) + '</span>' +
          (a.desc ? '<span class="desc">' + escHtml(a.desc) + '</span>' : '') + '</span></a>';
      }).join("");
      return cards ? '<h3>' + escHtml(g.title) + '</h3><div class="grid">' + cards + '</div>' : "";
    }).join("");
    return groups ? '<section class="' + s.key + '"><h2>' + escHtml(s.title) + '</h2>' + groups + '</section>' : "";
  }).join("");
}
