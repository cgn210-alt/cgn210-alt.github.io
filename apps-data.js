// 앱 모음 기본 구역
// 앱 모음은 마스터 계정만 볼 수 있으므로, 앱 목록은 공개 파일에 두지 않고 Firebase(hub/apps)에만 저장합니다.
// 여기에는 구역 틀만 둡니다. 구역 제목은 저장된 목록보다 이 값이 우선합니다. 앱 추가·수정은 관리자 페이지(admin.html)에서 합니다.
var DEFAULT_APPS = {
  sections: [
    { key: "cgn", title: "CGN", groups: [] },
    { key: "jjr", title: "중종로공동체", groups: [] },
    { key: "me", title: "개인", groups: [] }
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
  carside:  ["자동차(옆)", '<path d="M5 16H3v-3.5l2.5-1L8 7.5h7.5l3 4 2.5.8V16h-2M9 16h6"/><path d="M8.5 11.5h10M12 7.5v4"/><circle cx="7" cy="16" r="2"/><circle cx="17" cy="16" r="2"/>'],
  parking:  ["주차신청",  '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>'],
  bus:      ["승합차",    '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M7 18v2.5M17 18v2.5"/><circle cx="8" cy="14.5" r=".6"/><circle cx="16" cy="14.5" r=".6"/>'],
  dispatch: ["배차",      '<path d="M17 2.5a3.2 3.2 0 0 1 3.2 3.2c0 2.3-3.2 5-3.2 5s-3.2-2.7-3.2-5A3.2 3.2 0 0 1 17 2.5z"/><circle cx="17" cy="5.7" r=".8"/><path d="M17 10.7v1.8a2 2 0 0 1-2 2h-2" stroke-dasharray="1.6 1.8"/><path d="M4 19.5H2.5v-3l2-4.5h7l2 4.5v3H12M7 19.5h3M2.5 16.5h11"/><circle cx="5.5" cy="19.5" r="1.5"/><circle cx="10.5" cy="19.5" r="1.5"/>'],
  roster:   ["배차표",    '<path d="M17 2.5a3.2 3.2 0 0 1 3.2 3.2c0 2.3-3.2 5-3.2 5s-3.2-2.7-3.2-5A3.2 3.2 0 0 1 17 2.5z"/><circle cx="17" cy="5.7" r=".8"/><path d="M17 10.7v1.8a2 2 0 0 1-2 2h-2" stroke-dasharray="1.6 1.8"/><path d="M4 19.5H2.5v-3l2-4.5h7l2 4.5v3H12M7 19.5h3M2.5 16.5h11"/><circle cx="5.5" cy="19.5" r="1.5"/><circle cx="10.5" cy="19.5" r="1.5"/>'],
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
  admin:    ["관리자",    '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><circle cx="12" cy="10" r="2.5"/><path d="M8 16.5a4.5 4.5 0 0 1 8 0"/>'],
  link:     ["링크",      '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'],
  church:    ["교회",        '<path d="M12 2v4M10 4h4"/><path d="M5 21V11l7-5 7 5v10"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/><path d="M3 21h18"/>'],
  bible:     ["성경",        '<path d="M6 3h12v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M12 7v7M9.5 9.5h5M4 18a2 2 0 0 1 2-2h12"/>'],
  pray:      ["기도",        '<path d="M12 4c-1 1-2 3-2 6l-4 5v5h4l2-3"/><path d="M12 4c1 1 2 3 2 6l4 5v5h-4l-2-3"/><path d="M12 4v13"/>'],
  globe:     ["선교·세계",     '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'],
  translate: ["번역·다국어",    '<path d="M3 5h9M7.5 3v2M5 5c.5 3 2.5 5.5 5 7M10 5c-.5 3-3 6-6 7.5"/><path d="M12 21l4-9 4 9M13.5 17.5h5"/>'],
  mic:       ["마이크",       '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>'],
  video:     ["영상",        '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>'],
  clapper:   ["영상(촬영)",  '<rect x="3" y="9" width="18" height="11" rx="1.5"/><path d="M3.5 4.5h17V9h-17zM8 4.5L6.5 9M13 4.5L11.5 9M18 4.5L16.5 9"/><path d="M10.5 12.5v4.5l3.5-2.25z"/>'],
  tv:        ["방송",        '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 21h8M9 2l3 4 3-4"/>'],
  broadcast: ["송출",        '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>'],
  image:     ["사진·그림",     '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="M21 16l-5-5-9 9"/>'],
  megaphone: ["공지·홍보",     '<path d="M3 10v4h3l9 5V5L6 10z"/><path d="M6 14l1.5 6h3L9 15M18.5 9a4 4 0 0 1 0 6"/>'],
  mail:      ["메일",        '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'],
  chat:      ["대화",        '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>'],
  phone:     ["휴대폰",       '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'],
  user:      ["사람",        '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'],
  clipboard: ["출석·점검",     '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 13l2 2 4-4"/>'],
  edit:      ["작성·편집",     '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>'],
  folder:    ["폴더·자료",     '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>'],
  search:    ["검색",        '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>'],
  clock:     ["시계·시간",     '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
  building:  ["회사·건물",     '<path d="M4 21V4h10v17M14 9h6v12"/><path d="M3 21h18M7.5 8h3M7.5 12h3M7.5 16h3"/>'],
  school:    ["교육·학교",     '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v5"/>'],
  coin:      ["후원·헌금",     '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6.5v11"/>'],
  wallet:    ["지갑·가계부",    '<path d="M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><path d="M15 13.5h2"/>'],
  card:      ["카드·결제",     '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>'],
  receipt:   ["영수증·지출",    '<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>'],
  cart:      ["주문·구매",     '<path d="M3 4h2l2.5 11h10.5l2-8H6.5"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>'],
  truck:     ["배송·운송",     '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>'],
  plane:     ["출장·아웃리치",   '<path d="M12 2c1 0 1.5 1 1.5 2v5l7 4v2l-7-2v4.5l2 1.5v1.5L12 19.5 8.5 20.5V19l2-1.5V13l-7 2v-2l7-4V4c0-1 .5-2 1.5-2z"/>'],
  meal:      ["식사",        '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/>'],
  coffee:    ["커피·간식",     '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>'],
  cake:      ["생일·축하",     '<path d="M4 21v-8h16v8M3 21h18"/><path d="M4 16c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 4 0"/><path d="M12 13V9M12 6.5c-.8-.8-.8-1.8 0-3 .8 1.2.8 2.2 0 3z"/>'],
  ring:      ["결혼",        '<circle cx="12" cy="14" r="7"/><path d="M9 4l1.5-2h3L15 4l-3 3z"/>'],
  award:     ["시상·트로피",    '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8"/>'],
  star:      ["별·즐겨찾기",    '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/>'],
  leaf:      ["자연·환경",     '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>'],
  sun:       ["해·아침",      '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],
  medical:   ["의료·건강",     '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>'],
  lock:      ["잠금·보안",     '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'],
  key:       ["열쇠·계정",     '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>'],
  download:  ["내려받기",      '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>']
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
    var key = (s.key === "jjr" || s.key === "me") ? s.key : "cgn";
    var def = DEFAULT_APPS.sections.filter(function (ds) { return ds.key === key; })[0];
    return { key: key, title: (def && def.title) || s.title || "", groups: [].concat(s.groups || []).filter(Boolean).map(function (g) {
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
