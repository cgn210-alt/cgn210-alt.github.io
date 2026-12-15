// 앱 모음 Firebase 설정
// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에 나오는 값을 그대로 붙여 넣으세요.
// 비어 있으면 앱 모음은 apps-data.js 의 기본 목록으로 보이고, 관리자 페이지는 설정 안내를 보여 줍니다.
var FIREBASE_CONFIG = {
  apiKey:            "AIzaSyAmtBvjicOPOHtzBvudm_v3CgxFi7C1w9E",
  authDomain:        "cgn-hub-9ce32.firebaseapp.com",
  databaseURL:       "https://cgn-hub-9ce32-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:         "cgn-hub-9ce32",
  storageBucket:     "cgn-hub-9ce32.firebasestorage.app",
  messagingSenderId: "871587202562",
  appId:             "1:871587202562:web:fb57fcf5ecd2f8aff5091b"
};

// 마스터 — 관리자 페이지에서 목록을 고칠 수 있는 계정
// database.rules.json 의 값과 같아야 합니다
var MASTER_EMAIL = "cgn210@cgnmail.net";
