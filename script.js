// 요소 가져오기
const fabricSelect = document.getElementById('fabricColor');
const threadSelect = document.getElementById('threadColor');
const fontSelect = document.getElementById('fontStyle');
const nameInput = document.getElementById('nameInput');
const nameText = document.getElementById('nameText');
const limitStatus = document.getElementById('limitStatus');

// 끈–실 색상 규정
const threadOptions = {
  "#BF3740": [ { name: "흰색", value: "#EDEAF0" }, { name: "검정", value: "#09090A" } ],
  "#E3732A": [ { name: "흰색", value: "#EDEAF0" }, { name: "노랑", value: "#F7B200" } ],
  "#EDD034": [ { name: "핫핑크", value: "#CC4ABD" }, { name: "초록", value: "#1E6944" }, { name: "파랑", value: "#094DFA" }, { name: "보라", value: "#AF7DDB" } ],
  "#23A9A8": [ { name: "흰색", value: "#EDEAF0" }, { name: "핫핑크", value: "#CC4ABD" }, { name: "주황", value: "#E07135" } ],
  "#99B7F0": [ { name: "흰색", value: "#EDEAF0" }, { name: "파랑", value: "#094DFA" } ],
  "#2F3FC2": [ { name: "흰색", value: "#EDEAF0" }, { name: "노랑", value: "#F7B200" } ],
  "#947AD1": [ { name: "흰색", value: "#EDEAF0" }, { name: "노랑", value: "#F7B200" } ],
  "#E8A4DB": [ { name: "핫핑크", value: "#CC4ABD" } ],
  "#CF6D9A": [ { name: "흰색", value: "#EDEAF0" } ],
  "#F7F8F2": [ { name: "핫핑크", value: "#CC4ABD" }, { name: "주황", value: "#E07135" }, { name: "초록", value: "#1E6944" }, { name: "파랑", value: "#094DFA" }, { name: "보라", value: "#AF7DDB" }, { name: "갈색", value: "#705539" } ],
  "#C4B6A3": [ { name: "갈색", value: "#705539" } ],
  "#524034": [ { name: "흰색", value: "#EDEAF0" }, { name: "노랑", value: "#F7B200" } ],
  "#0F0F0F": [ { name: "흰색", value: "#EDEAF0" }, { name: "핫핑크", value: "#CC4ABD" }, { name: "주황", value: "#E07135" }, { name: "노랑", value: "#F7B200" }, { name: "파랑", value: "#094DFA" }, { name: "보라", value: "#AF7DDB" } ]
};

// 글자수 규정 체크
function validateNameRule(raw) {
  const lettersOnly = raw.replace(/[^A-Za-z\uAC00-\uD7A3]/g, '');
  const hangulCount = (lettersOnly.match(/[\uAC00-\uD7A3]/g) || []).length;
  const latinCount = (lettersOnly.match(/[A-Za-z]/g) || []).length;

  if (hangulCount > 0 && latinCount > 0) {
    // 혼합 입력은 불허
    return { ok: false, type: 'mixed' };
  } else if (hangulCount > 0) {
    return { ok: hangulCount <= 3, type: 'hangul' };
  } else {
    return { ok: latinCount <= 6, type: 'latin' };
  }
}


// 실색상 옵션 갱신
function updateThreadOptions() {
  const fabricColor = fabricSelect.value;
  const options = threadOptions[fabricColor] || [];
  threadSelect.innerHTML = "";
  options.forEach(opt => {
    const option = document.createElement("option");
    option.value = opt.value;
    option.textContent = opt.name;
    threadSelect.appendChild(option);
  });
  // 자동 선택 제거 → 사용자가 직접 선택하도록
}

// 필체별 규정 (PC 기준)
const fontRules = {
  Gothic:  { fontFamily: "'Gothic', sans-serif", fontSize: "33px", letterSpacing: "1px", transform: "translate(-50%, -40%)" },
  Rounded: { fontFamily: "'Rounded', sans-serif", fontSize: "36px", letterSpacing: "1px", transform: "translate(-50%, -55%)" },
  Strong:  { fontFamily: "'Strong', sans-serif", fontSize: "36px", letterSpacing: "1px", transform: "translate(-50%, -52%)" },
  Cafe24Dongdong: { fontFamily: "'Cafe24Dongdong', cursive", fontSize: "40px", letterSpacing: "1.5px", transform: "translate(-50%, -40%)" },
  Love:    { fontFamily: "'Love', cursive", fontSize: "40px", letterSpacing: "1.5px", transform: "translate(-50%, -50%)" },
  CursiveKR: { fontFamily: "'BBTreeC_B', cursive", fontSize: "52px", letterSpacing: "1.5px", transform: "translate(-50%, -49%)" },
  CursiveEN: { fontFamily: "'Rommantis', cursive", fontSize: "40px", letterSpacing: "1.2px", transform: "translate(-50%, -50%)" }
};



function applyFontRule(selectedFont, text) {
  const hasHangul = /[\uAC00-\uD7A3]/.test(text);
  const hasLatin = /[A-Za-z]/.test(text);

  if (selectedFont === "Cursive") {
    if (hasHangul && !hasLatin) {
      return fontRules.CursiveKR;
    } else if (hasLatin && !hasHangul) {
      return fontRules.CursiveEN;
    } else {
      return fontRules.CursiveKR;
    }
  }
  return fontRules[selectedFont];
}




// 미리보기 업데이트
function updatePreview() {
  // 끈색상 적용
  document.querySelector('.tag-body').style.backgroundColor = fabricSelect.value;

  // 글자색 적용 (실색상)
  nameText.style.color = threadSelect.value;

  // 문구 적용
  nameText.textContent = nameInput.value || '베이니크';

 // 필체 적용
  const selectedFont = fontSelect.value;
  const rule = applyFontRule(selectedFont, nameInput.value);

  if (rule) {
    nameText.style.fontFamily = rule.fontFamily;
    nameText.style.fontSize = rule.fontSize;
    nameText.style.letterSpacing = rule.letterSpacing;

    // PC에서만 transform 적용, 모바일은 CSS(@media)로 처리
    if (window.innerWidth > 768) {
      if (rule.transform) {
        nameText.style.transform = rule.transform;
      } else {
        nameText.style.transform = "translate(-50%, -50%)";
      }
    } else {
      // 모바일은 transform/top을 JS에서 건드리지 않음 → CSS가 제어
      nameText.style.transform = "translate(-50%)";
    }
  }
if (window.innerWidth > 768) {
  nameText.style.transform = rule.transform || "translate(-50%, -50%)";
}

  // 고리 색상 규칙
  let ringColor = threadSelect.value;
  if (ringColor.trim().toLowerCase() === '#edeaf0') {
    ringColor = fabricSelect.value;
  }
  document.querySelector('.ring-triangle-outer').style.borderBottomColor = ringColor;
  document.querySelector('.ring-connector').style.backgroundColor = ringColor;
  document.querySelector('.center-dot').style.backgroundColor = ringColor;

  // 글자수 규정 체크
  const result = validateNameRule(nameInput.value);
  if (result.ok) {
    limitStatus.textContent = '입력 가능합니다';
    limitStatus.className = 'limit-ok';
    nameText.style.opacity = '1';
  } else {
    limitStatus.textContent = '처리불가: 한글은 최대 3자, 영문은 최대 6자까지 가능합니다';
    limitStatus.className = 'limit-warn';
    nameText.style.opacity = '0.6';
  }
}


// 이벤트 연결
fabricSelect.addEventListener('change', () => {
  updateThreadOptions();
  updatePreview();
});
threadSelect.addEventListener('change', updatePreview);
fontSelect.addEventListener('change', updatePreview);
nameInput.addEventListener('input', updatePreview);

// 초기 실행
updateThreadOptions();
updatePreview();