/**
 * LabLog 공통 스캐폴딩 & 시연 버튼 라벨 통일 스크립트 (scaffold.js)
 * 7개 단원 HTML의 </body> 바로 위에 <script src="./scaffold.js"></script> 한 줄을 추가하면 동작합니다.
 */
(function () {
  if (window.__llScaffoldInit) return;
  window.__llScaffoldInit = true;

  // =========================================================
  // 1. 스타일 주입 (다크 / 라이트 양피지 테마 공용)
  // =========================================================
  const styleEl = document.createElement('style');
  styleEl.id = 'll-scaffold-style';
  styleEl.textContent = `
    .ll-demo-btn {
      border-style: dashed !important;
      opacity: 0.94;
    }
    .ll-demo-btn:hover {
      opacity: 1;
      filter: brightness(1.08);
    }
    body.ll-class-mode .ll-demo-btn {
      display: none !important;
    }
    body.ll-embedded {
      padding-top: 8px !important;
      padding-bottom: 14px !important;
    }
    body.ll-embedded header,
    body.ll-embedded > nav:first-of-type {
      padding: 8px 14px !important;
      margin-bottom: 8px !important;
    }
    body.ll-embedded header h1 {
      font-size: 1.05rem !important;
      line-height: 1.3 !important;
      margin-top: 2px !important;
    }
    /* === LabLog 7종 공통 UI 마감 (스크롤바 · 포커스 링 · 캔버스 · 크롬북 최적화) === */
    * {
      scrollbar-width: thin;
      scrollbar-color: rgba(148, 163, 184, 0.45) transparent;
    }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb {
      background: rgba(148, 163, 184, 0.42);
      border-radius: 999px;
    }
    ::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.68); }
    button, input, textarea, select {
      transition: border-color 0.16s ease, box-shadow 0.16s ease, filter 0.16s ease, transform 0.12s ease;
    }
    button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
      outline: 2px solid #38bdf8 !important;
      outline-offset: 2px !important;
      box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.22) !important;
    }
    body.ll-embedded canvas {
      border-radius: 10px;
      box-shadow: 0 4px 16px rgba(2, 6, 23, 0.22);
    }
    @media (max-height: 820px) {
      body.ll-embedded {
        padding-top: 4px !important;
        padding-bottom: 10px !important;
      }
      body.ll-embedded header,
      body.ll-embedded > nav:first-of-type {
        padding: 6px 12px !important;
        margin-bottom: 6px !important;
      }
    }

    .ll-scaf-wrap {
      margin-bottom: 8px;
      font-family: 'Noto Sans KR', -apple-system, sans-serif;
    }
    .ll-scaf-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .ll-scaf-toggle {
      font-size: 12px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      cursor: pointer;
      border: 1px solid;
      transition: all 0.15s ease;
      line-height: 1.4;
    }
    .ll-scaf-dark .ll-scaf-toggle {
      background: rgba(30, 41, 59, 0.9);
      color: #fde68a;
      border-color: rgba(245, 158, 11, 0.45);
    }
    .ll-scaf-dark .ll-scaf-toggle:hover,
    .ll-scaf-dark .ll-scaf-toggle.is-open {
      background: rgba(180, 83, 9, 0.35);
      border-color: #fbbf24;
      color: #fef3c7;
    }
    .ll-scaf-dark .ll-scaf-toggle.ll-frame-btn {
      color: #bae6fd;
      border-color: rgba(56, 189, 248, 0.45);
    }
    .ll-scaf-dark .ll-scaf-toggle.ll-frame-btn:hover,
    .ll-scaf-dark .ll-scaf-toggle.ll-frame-btn.is-open {
      background: rgba(2, 132, 199, 0.35);
      border-color: #38bdf8;
      color: #e0f2fe;
    }
    .ll-scaf-light .ll-scaf-toggle {
      background: #fffbeb;
      color: #92400e;
      border-color: #d97706;
    }
    .ll-scaf-light .ll-scaf-toggle:hover,
    .ll-scaf-light .ll-scaf-toggle.is-open {
      background: #fef3c7;
      color: #78350f;
    }
    .ll-scaf-light .ll-scaf-toggle.ll-frame-btn {
      background: #eff6ff;
      color: #1e40af;
      border-color: #60a5fa;
    }
    .ll-scaf-light .ll-scaf-toggle.ll-frame-btn:hover,
    .ll-scaf-light .ll-scaf-toggle.ll-frame-btn.is-open {
      background: #dbeafe;
    }
    .ll-scaf-panel {
      display: none;
      margin-top: 7px;
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 12px;
      line-height: 1.55;
      border: 1px solid;
    }
    .ll-scaf-panel.is-open { display: block; }
    .ll-scaf-dark .ll-scaf-panel {
      background: rgba(15, 23, 42, 0.96);
      border-color: #475569;
      color: #e2e8f0;
    }
    .ll-scaf-light .ll-scaf-panel {
      background: #fffdf7;
      border-color: #d2b48c;
      color: #3e2723;
    }
    .ll-kw-row {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-top: 6px;
    }
    .ll-kw-chip {
      font-size: 11px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid;
    }
    .ll-scaf-dark .ll-kw-chip {
      background: rgba(56, 189, 248, 0.14);
      border-color: rgba(56, 189, 248, 0.4);
      color: #7dd3fc;
    }
    .ll-scaf-light .ll-kw-chip {
      background: #f4ebd0;
      border-color: #c8ad85;
      color: #5c4033;
    }
    .ll-starter-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border-radius: 7px;
      margin-top: 5px;
      border: 1px solid;
    }
    .ll-scaf-dark .ll-starter-item {
      background: rgba(30, 41, 59, 0.7);
      border-color: #334155;
    }
    .ll-scaf-light .ll-starter-item {
      background: #f9f4e8;
      border-color: #e2d1b3;
    }
    .ll-starter-btn {
      flex-shrink: 0;
      font-size: 11px;
      font-weight: 800;
      padding: 3px 9px;
      border-radius: 6px;
      cursor: pointer;
      border: none;
      background: #0284c7;
      color: #fff;
    }
    .ll-starter-btn:hover { background: #0369a1; }
    .ll-scaf-light .ll-starter-btn { background: #5c4033; }
    .ll-scaf-light .ll-starter-btn:hover { background: #3e2723; }
    .ll-errhint {
      margin-top: 6px;
      padding: 8px 11px;
      border-radius: 8px;
      font-size: 12px;
      line-height: 1.5;
      font-weight: 600;
      border-left: 3px solid #f59e0b;
    }
    .ll-errhint-dark {
      background: rgba(120, 53, 15, 0.35);
      color: #fde68a;
    }
    .ll-errhint-light {
      background: #fffbeb;
      color: #92400e;
      border-top: 1px solid #fde68a;
      border-right: 1px solid #fde68a;
      border-bottom: 1px solid #fde68a;
    }
    .ll-errhint-badge {
      display: inline-block;
      font-size: 10px;
      font-weight: 900;
      padding: 1px 6px;
      border-radius: 999px;
      background: #f59e0b;
      color: #0f172a;
      margin-right: 6px;
    }
    .ll-prism-hint-box {
      margin-top: 8px;
      padding: 9px 12px;
      border-radius: 8px;
      background: rgba(30, 41, 59, 0.92);
      border: 1px solid rgba(56, 189, 248, 0.45);
      color: #e0f2fe;
      font-size: 12px;
      line-height: 1.5;
    }
  `;
  document.head.appendChild(styleEl);

  // =========================================================
  // 1-2. 모듈 ID 감지 · 비계 활용 실시간 트래킹 · 시연/수업 모드 제어
  // =========================================================
  function detectModuleId() {
    const path = (window.location.pathname || '').toLowerCase();
    const known = ['paradigm', 'unit', 'periodic', 'darwin', 'pasteur', 'prism', 'climate'];
    for (const id of known) {
      if (path.includes(id + '.html') || path.endsWith('/' + id)) return id;
    }
    if (document.getElementById('essayEvidence')) return 'paradigm';
    if (document.getElementById('essayUnitEvidence')) return 'unit';
    if (document.getElementById('essayInversion')) return 'periodic';
    if (document.getElementById('essayInduction') || document.getElementById('appRoot')) return 'darwin';
    if (document.getElementById('conclusionTextarea')) return 'pasteur';
    if (document.getElementById('essayCrucis')) return 'prism';
    if (document.getElementById('phase2Essay')) return 'climate';
    return 'unknown';
  }

  const scaffoldTelemetry = (window.__llScaffoldTelemetry = window.__llScaffoldTelemetry || {
    errHintCount: 0,
    errHintMaxLevel: 0,
    essayHintCount: 0,
    starterInsertCount: 0,
    lastAction: ''
  });

  function emitScaffoldTelemetry() {
    const moduleId = detectModuleId();
    if (moduleId === 'unknown') return;
    const total = scaffoldTelemetry.errHintCount + scaffoldTelemetry.essayHintCount + scaffoldTelemetry.starterInsertCount;
    if (total === 0) return;
    const payload = {
      type: 'LABLOG_SCAFFOLD',
      moduleId,
      stats: { ...scaffoldTelemetry },
      updatedAt: new Date().toISOString()
    };
    try { localStorage.setItem(`lablog_scaffold_${moduleId}`, JSON.stringify(payload)); } catch (e) {}
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(payload, '*');
      }
    } catch (e) {}
  }

  function recordScaffoldEvent(kind, level = 1) {
    if (kind === 'errHint') {
      scaffoldTelemetry.errHintCount += 1;
      scaffoldTelemetry.errHintMaxLevel = Math.max(scaffoldTelemetry.errHintMaxLevel, level);
      scaffoldTelemetry.lastAction = `오답 힌트 ${level}단계 확인`;
    } else if (kind === 'essayHint') {
      scaffoldTelemetry.essayHintCount += 1;
      scaffoldTelemetry.lastAction = '작성 힌트·핵심어 열람';
    } else if (kind === 'starterInsert') {
      scaffoldTelemetry.starterInsertCount += 1;
      scaffoldTelemetry.lastAction = '문장 시작 틀 삽입';
    }
    emitScaffoldTelemetry();
  }

  function applyDemoModeFlag(isDemo) {
    if (!document.body) return;
    document.body.classList.toggle('ll-class-mode', !isDemo);
  }

  function syncDemoModeFromStorage() {
    try {
      const saved = localStorage.getItem('lablog_demo_mode');
      applyDemoModeFlag(saved !== 'class');
    } catch (e) {}
  }

  window.addEventListener('message', (event) => {
    if (!event.data) return;
    if (event.data.type === 'LABLOG_SET_MODE') {
      applyDemoModeFlag(Boolean(event.data.demoMode));
    } else if (event.data.type === 'LABLOG_REQUEST_SYNC') {
      emitScaffoldTelemetry();
    }
  });

  window.addEventListener('storage', (e) => {
    if (e.key === 'lablog_demo_mode') {
      applyDemoModeFlag(e.newValue !== 'class');
    }
  });

  // =========================================================
  // 2. 시연 버튼 라벨 일괄 변환 맵
  // =========================================================
  const DEMO_TOOLTIP = '심사위원 및 교사의 빠른 흐름 확인을 위한 시연 전용 기능입니다.';
  const DEMO_LABEL_RULES = [
    { match: '미션 빠른 완료', label: '⚡ 시연용 자동 입력 (미션)' },
    { match: '평가·논증 채우기', label: '⚡ 시연용 자동 입력 (평가·논증)' },
    { match: '데모 값', label: '⚡ 시연용 자동 입력' },
    { match: '현장 검증 실행', label: '⚡ 시연용 자동 입력 (증거 확보)' },
    { match: '데모 답안 입력', label: '⚡ 시연용 자동 입력' },
    { match: '데모 답안', label: '⚡ 시연용 자동 입력' },
    { match: '정답 배치', label: '⚡ 시연용 자동 입력 (배치)' },
    { match: '예시 논증 채우기', label: '⚡ 시연용 자동 입력 (논증)' },
    { match: '표본 일괄 수집', label: '⚡ 시연용 자동 입력 (5섬 표집)' },
    { match: '분석 자동 완료', label: '⚡ 시연용 자동 입력 (산점도·노이즈)' },
    { match: '예시 답안 입력', label: '⚡ 시연용 자동 입력 (논증)' },
    { match: '권장 설계 적용', label: '⚡ 시연용 자동 입력 (설계)' },
    { match: '정량 자동 입력', label: '⚡ 시연용 자동 입력 (정량)' },
    { match: '판정·결론 채우기', label: '⚡ 시연용 자동 입력 (결론)' },
    { match: '광학 정렬', label: '⚡ 시연용 자동 입력 (정렬)' },
    { match: '계산 자동 입력', label: '⚡ 시연용 자동 입력 (계산)' },
    { match: '분석 채우기', label: '⚡ 시연용 자동 입력 (분석)' },
    { match: 'A/B안 자동 생성', label: '⚡ 시연용 자동 입력 (A/B안)' },
    { match: '결정서 채우기', label: '⚡ 시연용 자동 입력 (결정서)' }
  ];

  function renameDemoButtons() {
    document.querySelectorAll('button').forEach((btn) => {
      if (btn.dataset.llRenamed === '1' || btn.children.length > 0) return;
      const txt = (btn.textContent || '').trim();
      if (!/^⚡\s*(데모|예시)/.test(txt)) return;

      const rule = DEMO_LABEL_RULES.find((r) => txt.includes(r.match));
      btn.textContent = rule ? rule.label : '⚡ 시연용 자동 입력';
      btn.title = DEMO_TOOLTIP;
      btn.classList.add('ll-demo-btn');
      btn.dataset.llRenamed = '1';
    });
  }

  // =========================================================
  // 3. 단원별 서술란 스캐폴딩 (힌트 · 핵심어 · 문장 시작 틀)
  // =========================================================
  const TEXTAREA_SCAFFOLDS = {
    // 1-1-1 천동설·지동설
    essayEvidence: {
      theme: 'dark',
      tip: '1단계에서 추가한 원(주전원) 개수, 2단계 금성 보름달 위상 반례, 3단계 지구 추월 시차를 각각 근거로 넣어 비교해 보세요.',
      keywords: ['주전원', '역행', '금성', '보름달', '반례', '시차', '추월', '단순'],
      starters: [
        '천동설은 화성의 역행을 설명하려 주전원을 ____개나 덧붙여 복잡해졌고, 갈릴레이가 관측한 금성의 ____ 위상을 설명하지 못했다.',
        '반면 지동설은 안쪽 궤도의 지구가 화성을 ____할 때 생기는 상대적 ____만으로 역행과 금성 위상을 단순하게 설명했다.'
      ]
    },
    essayNOS: {
      theme: 'dark',
      tip: '과학 지식이 영원히 변하지 않는지, 아니면 새 반례가 나오면 바뀔 수 있는지(잠정성)를 중심으로 적어 보세요.',
      keywords: ['잠정', '반례', '패러다임', '단순', '설명력'],
      starters: [
        '과학 이론은 절대 불변이 아니라 ____적 지식이며, 기존 이론으로 설명되지 않는 ____가 누적되면 새 패러다임으로 전환된다.',
        '새로운 관측 증거가 기존 모형과 충돌할 때, 과학자들은 억지 가정을 더하기보다 더 ____하고 설명력이 높은 이론을 선택한다.'
      ]
    },

    // 1-1-2 단위 통일
    essayUnitEvidence: {
      theme: 'dark',
      tip: '1단계 뼘 측정 배율(최대 3.75배), 2단계 화성 탐사선(m vs yd), 3단계 조선 부정 도량형 사례 중 2가지 이상을 근거로 들어 보세요.',
      keywords: ['표준', '오차', '미터', '야드', '혼용', '유척', '공정'],
      starters: [
        '비표준 신체 단위(뼘)를 쓰면 같은 물체도 최대 ____배 차이가 나고, ____와 ____를 혼용하면 정밀 공학 사고가 발생한다.',
        '또한 도량형이 통일되지 않으면 사회·경제적 ____ 문제가 생기므로 모두가 공유하는 객관적 ____ 단위가 필수적이다.'
      ]
    },
    essayUnitModern: {
      theme: 'dark',
      tip: '전 세계 과학자가 같은 SI 기본단위(m·kg·s·K)를 쓸 때 실험 검증(재현성)과 국제 협업에 어떤 점이 좋아지는지 적어 보세요.',
      keywords: ['국제단위계', 'SI', '재현성', '협력', '검증'],
      starters: [
        '국제단위계(SI)의 통일은 다른 나라 연구자도 같은 기준으로 실험을 검증할 수 있게 하여 과학적 ____을 보장한다.',
        '공통 표준 단위 덕분에 우주·의료·첨단 산업 분야에서 국가 간 ____이 가능해진다.'
      ]
    },

    // 1-1-3 주기율표
    essayInversion: {
      theme: 'dark',
      tip: "원소 '머'(39.9)와 '버'(39.1)의 원자량 숫자 순서 대신 어떤 성질(산화물·반응성·결합)을 우선 적용했는지 써 보세요.",
      keywords: ['원자량', '화학적 성질', '산화물', '주기성', '결합', '반응성'],
      starters: [
        "원자량만 따르면 '버'(39.1)가 '머'(39.9)보다 먼저 와야 하지만, ____의 주기성을 우선 적용해 배치했다.",
        "'머'는 ____ 성질을, '버'는 ____ 성질을 보이므로 각각 18족과 1족에 두는 것이 타당하다."
      ]
    },
    essayPrediction: {
      theme: 'dark',
      tip: '세로줄(족)에서 반복되는 성질과 가로줄(주기)에서 변하는 성질을 연결해 빈칸을 추론하는 원리를 적어 보세요.',
      keywords: ['족', '주기', '산화물', '경향성', '예측', '미발견'],
      starters: [
        '같은 족은 ____ 일반식과 결합 방식이 유사하고 같은 주기에서는 원자량이 규칙적으로 변해 ____ 원소의 성질을 추론할 수 있다.',
        '주기율표는 빈칸 주변의 인접 원소 ____을 비교해 아직 찾지 못한 원소의 원자량과 성질을 ____하는 도구가 된다.'
      ]
    },

    // 1-2-1 자연선택설
    essayInduction: {
      theme: 'light',
      tip: '8개 변인 중 어떤 무관한 변인(노이즈)을 걸러냈고, 남은 두 변인 사이에 어떤 관계가 있었는지 정리해 보세요.',
      keywords: ['귀납', '노이즈', '산점도', '먹이', '부리', '상관관계'],
      starters: [
        '산점도 교차 탐색으로 ____, ____ 같은 무관한 노이즈 변인을 배제하고, 먹이가 단단할수록 부리가 ____하다는 규칙을 도출했다.',
        '5개 섬의 표본 데이터를 비교한 결과, 먹이 ____과 핀치새 ____ 두께 사이에 뚜렷한 양의 상관관계가 나타났다.'
      ]
    },
    essaySelection: {
      theme: 'light',
      tip: "'개체가 노력해 부리를 키웠다'는 생각과 달리, 원래 존재하던 다양성(변이)과 생존·번식 차이를 이용해 설명해 보세요.",
      keywords: ['변이', '생존', '번식', '자연선택', '적응', '형질'],
      starters: [
        '개체가 노력해 부리를 변형시킨 것이 아니라, 집단 내 원래 존재하던 ____ 중 바뀐 환경에 유리한 개체가 ____에 성공해 자손에게 전달된 것이다.',
        '환경 변화 이후 ____에 유리한 부리를 가진 개체의 비율이 세대를 거치며 높아진 ____의 결과이다.'
      ]
    },

    // 1-2-2 파스퇴르
    conclusionTextarea: {
      theme: 'dark',
      tip: '4구역의 실제 관찰 수치(무균 0마리 vs 부패), 6단계 목 부러뜨리기 결과(0→24마리), 그리고 가설 채택/기각 이유를 한 흐름으로 연결해 보세요.',
      keywords: ['대조군', '실험군', '멸균', '곡률', '유입', '부러뜨리', '산소', '반례', '생물속생설'],
      starters: [
        '대조군(일자형)과 불완전 비교군에서는 미생물이 증식했으나, 100°C·10분 멸균 및 곡률 ____% S자형에서는 ____마리가 관찰되었다.',
        '또한 무균 S자 플라스크의 목을 부러뜨리자 24시간 만에 ____했으므로, 산소 차단이 아닌 ____ 유입 차단이 핵심 원인임을 확인해 초기 가설을 ____하였다.'
      ]
    },

    // 1-2-3 뉴턴 프리즘
    essayCrucis: {
      theme: 'dark',
      tip: 'Stage 2(빨간 단색광이 다시 나뉘지 않음)와 Stage 3(렌즈로 백색광 재합성) 두 실험을 각각 근거로 적어 보세요.',
      keywords: ['단색광', '굴절', '반증', '백색광', '합성', '분산'],
      starters: [
        '빨간 단색광을 두 번째 프리즘에 통과시켜도 다시 ____되지 않고 ____만 했으므로, 프리즘이 색을 만든다는 가설은 반증되었다.',
        '분산된 빛을 볼록 렌즈 초점에 모으면 다시 ____이 되므로, 백색광은 여러 ____이 섞여 있는 빛임을 알 수 있다.'
      ]
    },
    essayRGB: {
      theme: 'dark',
      tip: '연속 무지개와 달리 어두운 빈틈이 있는 R·G·B 3개 띠를 보고, 우리 눈의 어떤 세포가 흰색으로 인식하는지 연결해 보세요.',
      keywords: ['연속 스펙트럼', 'RGB', '원뿔세포', '망막', '파장'],
      starters: [
        '태양광은 모든 파장이 이어진 ____이지만, 스마트폰 흰 화면은 ____ 세 개의 분리된 단색광 띠로 나뉜다.',
        '사람 눈 망막에 있는 ____가 R·G·B 세 빛에 동시에 자극되면 뇌가 이를 ____과 같은 흰색으로 인식한다.'
      ]
    },

    // 1-2-4 기후변화
    phase2Essay: {
      theme: 'dark',
      tip: '인간 활동(도시 열섬)과 지리적 위치(북반구 중위도 대륙의 비열 특성) 두 가지를 모두 연결하면 완성도가 높아집니다.',
      keywords: ['도시화', '열섬', '북반구', '중위도', '대륙', '비열'],
      starters: [
        '한반도는 급속한 ____로 인한 열섬 현상과 바다보다 비열이 작은 ____ 대륙에 위치한 특성 때문에 전 세계보다 ____배 가파르게 상승한다.',
        '실측 자료 비교 결과, 한반도 기온 상승(+____°C)이 빠른 까닭은 ____ 요인과 ____ 특성이 함께 작용했기 때문이다.'
      ]
    },
    policyEssayInput: {
      theme: 'dark',
      tip: 'A안과 B안의 예산 사용량·2100년 기온·폭염 일수 차이를 비교해 최종안을 고른 이유를 숫자와 함께 적어 보세요.',
      keywords: ['예산', '비용', '효율', '감축', '산림', '정점', '트레이드오프', '비교'],
      starters: [
        'A안(____)은 예산 ____pt에 기온 +____°C였으나, B안(____)은 ____을 우선 확보해 +____°C까지 억제했으므로 ____안을 최종 채택했다.',
        '제한된 예산 160pt 안에서 비용 대비 효과가 높은 ____와 ____을 조율해 목표 기온을 달성하였다.'
      ]
    },
    actionPlanInput: {
      theme: 'dark',
      tip: '예측된 폭염·열대야 일수에 대응해 학교·가정·지역사회에서 당장 실행 가능한 구체적 행동을 써 보세요.',
      keywords: ['폭염', '열대야', '냉난방', '대기전력', '대중교통', '녹지'],
      starters: [
        '증가하는 ____와 ____에 대비해 교실 적정 냉난방 온도 준수, ____ 차단 등 일상 실천을 꾸준히 이어갈 것이다.',
        '지역사회와 학교 차원에서 ____ 이용 확대 및 교내 ____ 공간 조성 활동에 참여하겠다.'
      ]
    }
  };

  function insertStarter(textarea, starterText) {
    const cur = textarea.value.trim();
    if (!cur) {
      textarea.value = starterText;
    } else if (!cur.includes(starterText.slice(0, 10))) {
      textarea.value = cur + ' ' + starterText;
    }
    textarea.focus();
    const blankIdx = textarea.value.indexOf('____');
    if (blankIdx !== -1) {
      textarea.setSelectionRange(blankIdx, blankIdx + 4);
    }
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    recordScaffoldEvent('starterInsert', 1);
  }

  function attachTextareaScaffolds() {
    Object.entries(TEXTAREA_SCAFFOLDS).forEach(([id, cfg]) => {
      const ta = document.getElementById(id);
      if (!ta || ta.dataset.llScaffolded === '1') return;
      if (document.getElementById(`ll-scaf-${id}`)) return;

      ta.dataset.llScaffolded = '1';
      const wrap = document.createElement('div');
      wrap.id = `ll-scaf-${id}`;
      wrap.className = `ll-scaf-wrap ${cfg.theme === 'light' ? 'll-scaf-light' : 'll-scaf-dark'}`;
      wrap.dataset.llIgnore = '1';

      const bar = document.createElement('div');
      bar.className = 'll-scaf-bar';

      const hintBtn = document.createElement('button');
      hintBtn.type = 'button';
      hintBtn.className = 'll-scaf-toggle';
      hintBtn.textContent = '💡 작성 힌트 · 핵심어';

      const frameBtn = document.createElement('button');
      frameBtn.type = 'button';
      frameBtn.className = 'll-scaf-toggle ll-frame-btn';
      frameBtn.textContent = '✍️ 문장 시작 틀';

      bar.appendChild(hintBtn);
      bar.appendChild(frameBtn);

      const hintPanel = document.createElement('div');
      hintPanel.className = 'll-scaf-panel';
      const tipP = document.createElement('div');
      tipP.textContent = `📌 생각 열기: ${cfg.tip}`;
      const kwRow = document.createElement('div');
      kwRow.className = 'll-kw-row';
      cfg.keywords.forEach((kw) => {
        const chip = document.createElement('span');
        chip.className = 'll-kw-chip';
        chip.textContent = `#${kw}`;
        kwRow.appendChild(chip);
      });
      hintPanel.appendChild(tipP);
      hintPanel.appendChild(kwRow);

      const framePanel = document.createElement('div');
      framePanel.className = 'll-scaf-panel';
      const fTitle = document.createElement('div');
      fTitle.textContent = '빈칸(____)을 내 탐구 데이터와 생각으로 채워 문장을 완성해 보세요.';
      framePanel.appendChild(fTitle);

      cfg.starters.forEach((st) => {
        const item = document.createElement('div');
        item.className = 'll-starter-item';
        const span = document.createElement('span');
        span.textContent = st;
        const putBtn = document.createElement('button');
        putBtn.type = 'button';
        putBtn.className = 'll-starter-btn';
        putBtn.textContent = '+ 넣기';
        putBtn.addEventListener('click', () => insertStarter(ta, st));
        item.appendChild(span);
        item.appendChild(putBtn);
        framePanel.appendChild(item);
      });

      hintBtn.addEventListener('click', () => {
        const open = !hintPanel.classList.contains('is-open');
        hintPanel.classList.toggle('is-open', open);
        hintBtn.classList.toggle('is-open', open);
        framePanel.classList.remove('is-open');
        frameBtn.classList.remove('is-open');
        if (open) recordScaffoldEvent('essayHint', 1);
      });

      frameBtn.addEventListener('click', () => {
        const open = !framePanel.classList.contains('is-open');
        framePanel.classList.toggle('is-open', open);
        frameBtn.classList.toggle('is-open', open);
        hintPanel.classList.remove('is-open');
        hintBtn.classList.remove('is-open');
      });

      wrap.appendChild(bar);
      wrap.appendChild(hintPanel);
      wrap.appendChild(framePanel);
      ta.parentNode.insertBefore(wrap, ta);
    });
  }

  // =========================================================
  // 4. 오답 · 미흡 시 단계별 스캐폴딩 힌트
  // =========================================================
  const errCounts = (window.__llErrCounts = window.__llErrCounts || {});
  const errLastBump = (window.__llErrLastBump = window.__llErrLastBump || {});

  const ERROR_RULES = [
    // 1-1-1 천동설·지동설
    {
      id: 'venusFeedback', theme: 'dark',
      isError: (el) => el.className.includes('bg-rose') && !el.className.includes('hidden'),
      hints: [
        '각도 슬라이더를 270° 부근(태양 뒤편)으로 움직여 좌측·우측 망원경 시야의 달 모양을 비교해 보세요.',
        '천동설에서는 금성이 지구와 태양 사이에만 갇혀 초승달·삭만 가능합니다. 태양 뒤로 돌아가야 보이는 둥근 위상과 크기 변화 선택지를 찾아보세요.'
      ]
    },
    // 1-1-2 단위 통일
    {
      id: 's1Feedback', theme: 'dark',
      isError: (el) => el.className.includes('bg-rose') && !el.className.includes('hidden'),
      hints: [
        '비단의 실제 길이는 60cm로 똑같습니다. 표의 두 번째 열(1뼘의 실제 기준 길이)을 서로 비교해 보세요.',
        '어린이(4cm), 성인(8cm), 거인(15cm)처럼 사람마다 기준(1뼘)의 크기가 달랐다는 점에 주목해 선택하세요.'
      ]
    },
    {
      id: 's2ErrorMsg', theme: 'dark',
      isError: (el) => !el.className.includes('hidden') && (el.textContent || '').trim().length > 0,
      hints: [
        '환산 기준(1 yd = 0.9144 m)에 1,000을 곱해 소수점을 오른쪽으로 3칸 이동해 보세요.',
        '1,000 yd는 914.4 m입니다. 단위 선택 드롭다운도 반드시 [미터(m)로 통일]로 바꿔 주세요.'
      ]
    },
    {
      id: 's3ReportFeedback', theme: 'light',
      isError: (el) => {
        const t = (el.textContent || '').trim();
        return t.startsWith('⚠️') && !el.className.includes('emerald');
      },
      hints: [
        '비단은 1.5자 × 0.3m/자, 쌀은 5되 × 1.8kg/되로 각각 계산해 보세요.',
        '1.5 × 0.3 = 0.45 m, 5 × 1.8 = 9.0 kg입니다. 탐관오리는 같은 수량으로 적고 실제 현물을 더 거두려고 자·되를 크게 만들었습니다.'
      ]
    },
    // 1-1-3 주기율표
    {
      id: 'messageBar', theme: 'dark',
      isError: (el) => el.className.includes('bg-red-950'),
      hints: [
        '대기열에 남은 카드가 있다면 먼저 20장을 모두 보드에 올린 뒤, 붉게 표시된 칸의 세로줄(족) 산화물 일반식을 확인하세요.',
        '가로줄은 대체로 원자량 증가 순서이지만, 18족과 1족 사이(39.9 vs 39.1)처럼 화학적 성질(산화물·반응성)이 우선인 구간을 주의하세요.'
      ]
    },
    {
      id: 'inversionFeedback', theme: 'dark',
      isError: (el) => el.className.includes('bg-rose') && !el.className.includes('hidden'),
      hints: [
        "보드에서 노랗게 강조된 '머'(18족)와 '버'(1족) 카드 안의 산화물 일반식과 반응성 설명을 나란히 비교해 보세요.",
        "'머'는 반응성이 거의 없는 비활성 기체, '버'는 물과 격렬히 반응하는 금속입니다. 화학적 성질의 주기성을 우선한 선택지를 고르세요."
      ]
    },
    {
      id: 'modalErrorBox', theme: 'light',
      isError: (el) => !el.className.includes('hidden') && (el.textContent || '').trim().length > 0,
      hints: [
        '해당 빈칸의 위·아래(같은 족) 원소에서 산화물·결합 방식을, 좌·우(같은 주기) 원소에서 원자량 평균 범위를 확인하세요.',
        '오답 사유에 언급된 항목만 다시 대조하고, 맨 아래 추론 근거는 반드시 [같은 족·주기의 경향성 비교]로 선택해야 통과됩니다.'
      ]
    },
    // 1-2-1 자연선택설 (동적 재렌더링)
    {
      id: 'hypoErrorBox', theme: 'light', isDynamic: true,
      isError: (el) => !el.className.includes('hidden') && (el.textContent || '').trim().length > 0,
      hints: [
        '산점도 Y축을 [부리 두께], X축을 [먹이 단단함]으로 맞춘 뒤 점들이 어느 방향으로 모이는지 확인해 보세요.',
        '먹이 단단함이 커질수록(오른쪽) 부리 두께도 커집니다(위쪽). 노이즈 변인 2개 이상 배제도 잊지 마세요.'
      ]
    },
    // 1-2-2 파스퇴르
    {
      id: 'microCheckResult', theme: 'dark',
      isError: (el) => el.className.includes('bg-amber') && !el.className.includes('hidden'),
      hints: [
        '현미경 시야에서 미생물이 움직여 세기 어렵다면 [일시정지해서 세기] 버튼을 눌러 십자선 사분면별로 쪼개어 세어 보세요.',
        '실제 개체 수와 비교해 오차가 큰 구역을 다시 선택해 조정하면 정확도 점수를 높일 수 있습니다.'
      ]
    },
    {
      id: 'decisionHint', theme: 'dark',
      isError: (el) => el.className.includes('text-amber-300') && !el.className.includes('hidden'),
      hints: [
        '위 요약표에서 완벽 통제 S자형(0마리)과 6단계 목 부러뜨리기 결과(0→24마리)가 1단계 초기 가설과 맞는지 대조해 보세요.',
        '초기 가설이 실험 결과와 일치하면 [채택], 모순되는 반례가 나왔다면 [기각하고 생물속생설로 수정]이 논리적 판정입니다.'
      ]
    },
    // 1-2-4 기후변화
    {
      id: 'msg-m0', theme: 'dark',
      isError: (el) => el.className.includes('text-rose'),
      hints: [
        '11.7 + 11.9 + 12.1의 합계를 먼저 구한 뒤 3으로 나누어 보세요.',
        '세 연도의 합은 35.7°C입니다. 35.7 ÷ 3을 계산해 입력해 보세요.'
      ]
    },
    {
      id: 'msg-m1', theme: 'dark',
      isError: (el) => el.className.includes('text-rose'),
      hints: [
        '12.5 + 12.9 + 12.4의 합계를 구한 뒤 3으로 나누어 소수 첫째 자리까지 입력하세요.',
        '합계 37.8°C를 3으로 나누면 정확히 12.6°C가 됩니다.'
      ]
    },
    {
      id: 'msg-m2', theme: 'dark',
      isError: (el) => el.className.includes('text-rose'),
      hints: [
        '2019~2021년(13.7, 13.8, 13.9)처럼 일정한 간격일 때는 가운데 연도 값이 평균입니다.',
        '합계 41.4°C ÷ 3 = 13.8°C입니다.'
      ]
    },
    {
      id: 'p2CalcMsg', theme: 'dark',
      isError: (el) => el.className.includes('text-rose'),
      hints: [
        '한반도 상승폭은 13.8 - 11.0이고, 배율은 그 값을 전 세계 상승폭(1.16)으로 나눈 값입니다.',
        '상승폭은 2.8°C, 배율은 2.8 ÷ 1.16 ≈ 2.4배입니다.'
      ]
    },
    {
      id: 'budgetWarnBox', theme: 'dark',
      isError: (el) => !el.className.includes('hidden'),
      hints: [
        '4개 슬라이더를 모두 높이면 비용이 큰 감축률(최대 75pt)과 정점 앞당기기(최대 57pt) 때문에 예산이 금방 넘습니다.',
        '상대적으로 포인트 대비 효과가 큰 에너지 효율·산림 복원 비중을 조절하면서 정점과 감축률을 160pt 이하로 낮춰 보세요.'
      ]
    }
  ];

  function renderHintForRule(rule, el, bumpCount) {
    const hintId = `ll-errhint-${rule.id}`;
    const existing = document.getElementById(hintId);

    if (!el || !rule.isError(el)) {
      if (existing) existing.remove();
      if (el) el.dataset.llErrActive = '0';
      return;
    }

    const wasActive = el.dataset.llErrActive === '1';
    const isNewNode = rule.isDynamic && !el.dataset.llErrSeen;
    if (isNewNode) el.dataset.llErrSeen = '1';

    const now = Date.now();
    const shouldBump = bumpCount || (!wasActive && !rule.isDynamic) || isNewNode;
    if (shouldBump && (now - (errLastBump[rule.id] || 0) > 300)) {
      errCounts[rule.id] = (errCounts[rule.id] || 0) + 1;
      errLastBump[rule.id] = now;
      const reachedLv = Math.min(rule.hints.length, errCounts[rule.id]);
      recordScaffoldEvent('errHint', reachedLv);
    }
    el.dataset.llErrActive = '1';

    const cnt = Math.max(1, errCounts[rule.id] || 1);
    const levelIdx = Math.min(rule.hints.length - 1, cnt - 1);
    const hintText = rule.hints[levelIdx];

    let box = existing;
    if (!box) {
      box = document.createElement('div');
      box.id = hintId;
      box.dataset.llIgnore = '1';
      el.insertAdjacentElement('afterend', box);
    }
    box.className = `ll-errhint ${rule.theme === 'light' ? 'll-errhint-light' : 'll-errhint-dark'}`;
    box.innerHTML = '';
    const badge = document.createElement('span');
    badge.className = 'll-errhint-badge';
    badge.textContent = levelIdx === 0 ? '힌트 1단계' : '힌트 2단계';
    box.appendChild(badge);
    box.appendChild(document.createTextNode(hintText));
  }

  function syncErrorHints(bumpRuleId = null) {
    ERROR_RULES.forEach((rule) => {
      const el = document.getElementById(rule.id);
      renderHintForRule(rule, el, bumpRuleId === rule.id);
    });
  }

  // 반복 오답 클릭 감지 (동일 오류 문구가 유지되어도 2단계 힌트로 승격)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const oc = btn.getAttribute('onclick') || '';
    const txt = (btn.textContent || '').trim();

    let targetRule = null;
    if (oc.includes('checkMathItem(0)')) targetRule = 'msg-m0';
    else if (oc.includes('checkMathItem(1)')) targetRule = 'msg-m1';
    else if (oc.includes('checkMathItem(2)')) targetRule = 'msg-m2';
    else if (oc.includes('checkPhase2Calc')) targetRule = 'p2CalcMsg';
    else if (oc.includes('verifyAndLaunchSuccess')) targetRule = 's2ErrorMsg';
    else if (oc.includes('submitJoseonReport')) targetRule = 's3ReportFeedback';
    else if (oc.includes('answerVenusQuiz')) targetRule = 'venusFeedback';
    else if (oc.includes('answerStage1Quiz')) targetRule = 's1Feedback';
    else if (oc.includes('answerInversionQuiz')) targetRule = 'inversionFeedback';
    else if (oc.includes('verifyMicroscopeCounts')) targetRule = 'microCheckResult';
    else if (btn.id === 'btnCheckStep1' || txt.includes('배치 확인하기')) targetRule = 'messageBar';

    if (targetRule) {
      setTimeout(() => syncErrorHints(targetRule), 60);
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'challengeForm') {
      setTimeout(() => syncErrorHints('modalErrorBox'), 60);
    }
  });

  // =========================================================
  // 5. prism.html Stage 3 전용 초점 정렬 힌트 토글
  // =========================================================
  function syncPrismFocusHint() {
    const note = document.getElementById('spectrumNote');
    const focusBox = document.getElementById('focusMeterBox');
    if (!note || !focusBox) return;

    const isStage3 = !focusBox.className.includes('hidden');
    let btn = document.getElementById('ll-prism-hint-btn');
    let panel = document.getElementById('ll-prism-hint-panel');

    if (!isStage3) {
      if (btn) btn.style.display = 'none';
      if (panel) panel.style.display = 'none';
      return;
    }

    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'll-prism-hint-btn';
      btn.dataset.llIgnore = '1';
      btn.className = 'll-scaf-toggle';
      btn.style.cssText = 'background:#1e293b;color:#fde68a;border-color:rgba(245,158,11,0.5);margin-left:8px;';
      btn.textContent = '💡 초점 맞추기 힌트';

      panel = document.createElement('div');
      panel.id = 'll-prism-hint-panel';
      panel.dataset.llIgnore = '1';
      panel.className = 'll-prism-hint-box';
      panel.style.display = 'none';
      panel.textContent = '볼록 렌즈를 고정 프리즘과 우측 과녁의 중간 높이·중앙 부근으로 천천히 움직이며 상단 [초점 정렬도 %]가 커지는 방향을 찾으세요. 초점 마커가 과녁보다 앞에 있으면 렌즈를 왼쪽으로, 뒤에 있으면 오른쪽으로 이동하면 됩니다.';

      btn.addEventListener('click', () => {
        const opening = panel.style.display === 'none';
        panel.style.display = opening ? 'block' : 'none';
        if (opening) recordScaffoldEvent('essayHint', 1);
      });
      note.appendChild(btn);
      note.insertAdjacentElement('afterend', panel);
    } else {
      btn.style.display = 'inline-block';
    }
  }

  // =========================================================
  // 6. 통합 실행 & 안전한 MutationObserver 감시
  // =========================================================
  function applyAll() {
    renameDemoButtons();
    attachTextareaScaffolds();
    syncErrorHints(null);
    syncPrismFocusHint();
  }

  let debounceTimer = null;
  function scheduleApply() {
    if (debounceTimer) return;
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      applyAll();
    }, 45);
  }

  const observer = new MutationObserver((mutations) => {
    const relevant = mutations.some((m) => {
      const t = m.target;
      if (t && t.nodeType === 1) {
        if (t.dataset && t.dataset.llIgnore === '1') return false;
        if (t.closest && t.closest('[data-ll-ignore="1"]')) return false;
      }
      return true;
    });
    if (relevant) scheduleApply();
  });

  function start() {
    try {
      if (window.parent && window.parent !== window) {
        document.body.classList.add('ll-embedded');
      }
    } catch (e) {}
    syncDemoModeFromStorage();
    applyAll();
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style']
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
