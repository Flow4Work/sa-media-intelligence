export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Audit & foundation",
    "진단·기반"
  ],
  [
    "Workflow builds",
    "자동화 구축"
  ],
  [
    "Reliability & monitoring",
    "안정성·모니터링"
  ],
  [
    "Client delivery & expansion",
    "납품·확장"
  ]
];
export const initial:Task[]=[
  {
    "id": "access-setup",
    "phase": 0,
    "start": 1,
    "end": 2,
    "kind": "planning",
    "en": "Set up tool seats and access",
    "ko": "자동화 툴 계정과 권한 확보",
    "channels": [
      "slack",
      "docs"
    ],
    "steps": [
      "Get n8n, Make and Zapier seats working.",
      "Confirm client sandboxes and API keys are usable."
    ],
    "stepsKo": [
      "n8n·Make·Zapier 계정과 권한을 받습니다.",
      "고객사 샌드박스와 API 키를 확인합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "workflow-audit",
    "phase": 0,
    "start": 2,
    "end": 8,
    "kind": "research",
    "en": "Map client workflows and gaps",
    "ko": "고객 워크플로와 병목 파악",
    "channels": [
      "docs",
      "slack",
      "gmail"
    ],
    "steps": [
      "Walk each process end to end and note manual steps.",
      "Interview strategy, account and engineering owners."
    ],
    "stepsKo": [
      "업무 흐름을 끝까지 따라가며 수작업을 적습니다.",
      "전략·계정·엔지니어링 담당자를 인터뷰합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "access-setup"
    ]
  },
  {
    "id": "workflow-tests",
    "phase": 0,
    "start": 8,
    "end": 14,
    "kind": "testing",
    "en": "Write a workflow test checklist",
    "ko": "워크플로 점검표 작성",
    "channels": [
      "docs"
    ],
    "steps": [
      "Write test cases for happy paths and edge cases.",
      "Define pass criteria for data accuracy."
    ],
    "stepsKo": [
      "정상 경로와 예외 경로의 테스트를 작성합니다.",
      "데이터 정확도 합격 기준을 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "workflow-audit"
    ]
  },
  {
    "id": "integration-map",
    "phase": 0,
    "start": 4,
    "end": 8,
    "kind": "documentation",
    "en": "Catalog every system and API",
    "ko": "연동 시스템과 API 정리",
    "channels": [
      "docs",
      "github",
      "slack"
    ],
    "steps": [
      "List each tool, owner and auth method in one map.",
      "Note data direction, sync cadence and failure modes."
    ],
    "stepsKo": [
      "툴·담당자·인증 방식을 한 장에 정리합니다.",
      "데이터 방향, 동기화 주기, 실패 지점을 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "workflow-audit"
    ]
  },
  {
    "id": "backlog-rank",
    "phase": 0,
    "start": 4,
    "end": 8,
    "kind": "analytics",
    "en": "Rank the automation backlog",
    "ko": "자동화 후보 우선순위 정리",
    "channels": [
      "analytics",
      "docs",
      "slack"
    ],
    "steps": [
      "Score each gap by hours saved and build effort.",
      "Agree the top ten builds with founders."
    ],
    "stepsKo": [
      "절감 시간과 구축 난이도로 후보를 점수화합니다.",
      "창업자와 상위 10개 구축 건을 확정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "workflow-audit"
    ]
  },
  {
    "id": "reporting-pipeline",
    "phase": 1,
    "start": 12,
    "end": 28,
    "kind": "building",
    "en": "Ship a weekly reporting pipeline",
    "ko": "주간 리포트 파이프라인 구축",
    "channels": [
      "analytics",
      "googleads"
    ],
    "steps": [
      "Pull CRM and ads data into one weekly report.",
      "Schedule delivery and template per client."
    ],
    "stepsKo": [
      "CRM·광고 데이터를 모아 주간 리포트를 만듭니다.",
      "고객별 양식과 발송 일정을 잡습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "integration-map",
      "backlog-rank"
    ],
    "repeatEvery": 7
  },
  {
    "id": "lead-routing",
    "phase": 1,
    "start": 8,
    "end": 22,
    "kind": "building",
    "en": "Build a lead routing workflow",
    "ko": "리드 라우팅 워크플로 구축",
    "channels": [
      "slack",
      "gmail"
    ],
    "steps": [
      "Route new leads to the right owner in minutes.",
      "Add round-robin rules and CRM logging."
    ],
    "stepsKo": [
      "새 리드를 담당자에게 몇 분 안에 배분합니다.",
      "순번 배분 규칙과 CRM 기록을 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "backlog-rank",
      "integration-map"
    ]
  },
  {
    "id": "onboarding-flow",
    "phase": 1,
    "start": 10,
    "end": 26,
    "kind": "building",
    "en": "Automate client onboarding intake",
    "ko": "고객 온보딩 접수 자동화",
    "channels": [
      "slack",
      "docs"
    ],
    "steps": [
      "Turn intake forms into tracked onboarding steps.",
      "Trigger welcome, reminders and handoff notices."
    ],
    "stepsKo": [
      "접수 폼을 온보딩 단계로 자동 변환합니다.",
      "환영 메일·리마인더·인계 알림을 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "backlog-rank"
    ]
  },
  {
    "id": "platform-eval",
    "phase": 1,
    "start": 8,
    "end": 20,
    "kind": "research",
    "en": "Run a platform evaluation scan",
    "ko": "자동화 플랫폼 평가 스캔",
    "channels": [
      "docs",
      "chatgpt"
    ],
    "steps": [
      "Compare n8n, Make and Zapier on real cases.",
      "Publish a scored shortlist for the team."
    ],
    "stepsKo": [
      "실제 사례로 n8n·Make·Zapier를 비교합니다.",
      "점수를 매긴 후보 목록을 팀에 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "backlog-rank"
    ],
    "repeatEvery": 30
  },
  {
    "id": "llm-classifier",
    "phase": 1,
    "start": 12,
    "end": 30,
    "kind": "building",
    "en": "Classify messages with an LLM",
    "ko": "LLM으로 문의 메시지 분류",
    "channels": [
      "claude",
      "slack",
      "gmail"
    ],
    "steps": [
      "Label incoming messages by intent and priority.",
      "Route labeled messages to queues for review."
    ],
    "stepsKo": [
      "들어온 메시지를 의도와 우선순위로 분류합니다.",
      "분류된 메시지를 검수 큐로 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "integration-map",
      "backlog-rank"
    ]
  },
  {
    "id": "demo-video",
    "phase": 1,
    "start": 23,
    "end": 32,
    "kind": "video",
    "en": "Record a client walkthrough video",
    "ko": "고객용 시연 영상 녹화",
    "channels": [
      "youtube",
      "docs"
    ],
    "steps": [
      "Record one short demo of a live workflow.",
      "Add captions and a one page summary."
    ],
    "stepsKo": [
      "실제로 도는 워크플로를 짧은 영상으로 찍습니다.",
      "자막과 한 장 요약을 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "lead-routing"
    ]
  },
  {
    "id": "docs-runbook",
    "phase": 2,
    "start": 26,
    "end": 42,
    "kind": "documentation",
    "en": "Write runbooks and integration maps",
    "ko": "런북과 연동 지도 작성",
    "channels": [
      "docs",
      "github"
    ],
    "steps": [
      "Document each live workflow in a short runbook.",
      "List owners, triggers, dependencies and fixes."
    ],
    "stepsKo": [
      "가동 중인 워크플로마다 짧은 런북을 씁니다.",
      "담당자·트리거·의존성·복구 절차를 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "integration-map",
      "workflow-tests"
    ]
  },
  {
    "id": "retry-alerts",
    "phase": 2,
    "start": 22,
    "end": 36,
    "kind": "monitoring",
    "en": "Add retries and failure alerts",
    "ko": "재시도와 실패 알림 추가",
    "channels": [
      "slack",
      "github"
    ],
    "steps": [
      "Wrap each workflow with retry and alert steps.",
      "Send failures to Slack with node and error code."
    ],
    "stepsKo": [
      "모든 워크플로에 재시도와 알림을 넣습니다.",
      "실패 시 노드와 오류 코드를 슬랙에 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "lead-routing"
    ]
  },
  {
    "id": "template-library",
    "phase": 2,
    "start": 24,
    "end": 42,
    "kind": "seeding",
    "en": "Seed a shared workflow template set",
    "ko": "공용 워크플로 템플릿 구축",
    "channels": [
      "github",
      "docs",
      "slack"
    ],
    "steps": [
      "Rebuild the best flows as reusable templates.",
      "Add naming rules and setup notes."
    ],
    "stepsKo": [
      "잘 도는 흐름을 재사용 템플릿으로 만듭니다.",
      "이름 규칙과 설치 메모를 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "lead-routing",
      "workflow-tests"
    ]
  },
  {
    "id": "regression-tests",
    "phase": 2,
    "start": 26,
    "end": 44,
    "kind": "testing",
    "en": "Run regression checks on every change",
    "ko": "변경 시 회귀 테스트 실행",
    "channels": [
      "github"
    ],
    "steps": [
      "Re-test key paths before each workflow update.",
      "Log results in the shared test sheet."
    ],
    "stepsKo": [
      "워크플로 수정 전 핵심 경로를 다시 점검합니다.",
      "결과를 공용 테스트 시트에 남깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "workflow-tests"
    ],
    "repeatEvery": 14
  },
  {
    "id": "health-review",
    "phase": 2,
    "start": 36,
    "end": 88,
    "kind": "monitoring",
    "en": "Review automation health weekly",
    "ko": "주간 자동화 상태 점검",
    "channels": [
      "analytics",
      "slack",
      "docs"
    ],
    "steps": [
      "Check failed runs and open incidents every week.",
      "Log fixes and next actions in the tracker."
    ],
    "stepsKo": [
      "매주 실패한 실행과 미해결 이슈를 확인합니다.",
      "수정 내역과 다음 할 일을 기록합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "retry-alerts"
    ],
    "repeatEvery": 7
  },
  {
    "id": "client-handover",
    "phase": 3,
    "start": 44,
    "end": 62,
    "kind": "partner",
    "en": "Hand over a live client system",
    "ko": "고객사에 운영 체계 인계",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Walk the client team through each live flow.",
      "Hand off runbooks and alert ownership."
    ],
    "stepsKo": [
      "고객 팀에 운영 중인 흐름을 직접 설명합니다.",
      "런북과 알림 담당을 인계합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "docs-runbook",
      "reporting-pipeline"
    ]
  },
  {
    "id": "llm-pilot",
    "phase": 3,
    "start": 32,
    "end": 48,
    "kind": "experiment",
    "en": "Pilot LLM routing on a live inbox",
    "ko": "실제 인박스로 LLM 라우팅 시험",
    "channels": [
      "analytics",
      "claude"
    ],
    "steps": [
      "Run the classifier on one client's real inbox.",
      "Compare accuracy and human override rate."
    ],
    "stepsKo": [
      "한 고객의 실제 인박스에 분류기를 돌립니다.",
      "정확도와 사람 수정 비율을 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "llm-classifier"
    ]
  },
  {
    "id": "case-study",
    "phase": 3,
    "start": 56,
    "end": 76,
    "kind": "growth",
    "en": "Turn shipped work into a case study",
    "ko": "납품 성과를 사례로 정리",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Write one case study with measured hours saved.",
      "Add a workflow diagram and before and after numbers."
    ],
    "stepsKo": [
      "절감 시간을 수치로 담은 사례 한 편을 씁니다.",
      "워크플로 도식과 전후 수치를 넣습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "client-handover"
    ]
  },
  {
    "id": "roadmap-next",
    "phase": 3,
    "start": 62,
    "end": 88,
    "kind": "planning",
    "en": "Present the next automation roadmap",
    "ko": "다음 자동화 로드맵 제안",
    "channels": [
      "analytics",
      "docs",
      "slack"
    ],
    "steps": [
      "Show founders what to automate next quarter.",
      "Back each item with usage and hours data."
    ],
    "stepsKo": [
      "다음 분기에 자동화할 일을 창업자에게 제안합니다.",
      "사용량과 절감 시간 근거를 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "health-review",
      "llm-pilot"
    ]
  }
];

const roadmapVersion = "20261223-sa-media-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'sa-media-growth-strategy-v1';
    const revisionKey = 'sa-media-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "access-setup": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Get accounts and keys for n8n, Make, Zapier and each client platform so builds can start in week one.",
    "briefKo": "첫 주에 바로 구축을 시작할 수 있게 n8n·Make·Zapier와 고객사 플랫폼 계정·키를 확보합니다.",
    "kpi": "All build platforms and client sandboxes usable",
    "kpiKo": "구축 플랫폼과 고객 샌드박스 전부 사용 가능",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "workflow-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Walk every client and internal process end to end with the strategy, account and engineering teams and write down where the manual steps sit.",
    "briefKo": "전략·계정·엔지니어링 팀과 고객·내부 프로세스를 끝까지 따라가며 수작업 지점을 기록합니다.",
    "kpi": "Processes mapped with manual hours recorded",
    "kpiKo": "수작업 시간까지 기록한 프로세스 수",
    "gate": "Every active client process has a one-page map",
    "gateKo": "운영 중인 고객 프로세스마다 한 장 지도 완성",
    "url": "/project-scout"
  },
  "workflow-tests": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write the pass criteria and test cases for happy paths, edge cases and data accuracy before any build goes live.",
    "briefKo": "구축 전에 정상 경로, 예외 경로, 데이터 정확도의 합격 기준과 테스트를 먼저 씁니다.",
    "kpi": "Test cases written per workflow",
    "kpiKo": "워크플로당 작성된 테스트 건수",
    "gate": "",
    "gateKo": "",
    "url": "/project-scout"
  },
  "integration-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the integration map the posting asks for: every tool, owner, auth method, data direction and sync cadence in one place.",
    "briefKo": "공고가 요구하는 연동 지도를 만듭니다. 툴·담당자·인증 방식·데이터 방향·동기화 주기를 한곳에 정리합니다.",
    "kpi": "Systems catalogued with auth method and owner",
    "kpiKo": "인증 방식과 담당자까지 정리한 시스템 수",
    "gate": "Map reviewed by engineering lead",
    "gateKo": "엔지니어링 리드 검토 완료",
    "url": "/project-scout"
  },
  "backlog-rank": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Score every gap on hours saved, build effort and client impact, then agree the first ten builds with the founders.",
    "briefKo": "절감 시간, 구축 난이도, 고객 영향으로 후보를 점수화하고 창업자와 첫 10개 구축 건을 정합니다.",
    "kpi": "Backlog scored and ranked top ten agreed",
    "kpiKo": "점수화된 백로그와 합의된 상위 10건",
    "gate": "Top ten signed off by founders",
    "gateKo": "창업자 승인 완료",
    "url": "/market-research/opportunities"
  },
  "reporting-pipeline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the reporting pipeline the posting names first: pull CRM, ads and platform data into one scheduled weekly report per client.",
    "briefKo": "공고가 먼저 꼽은 리포트 파이프라인을 만듭니다. CRM·광고·플랫폼 데이터를 모아 고객별 주간 리포트로 자동 발송합니다.",
    "kpi": "Reports delivered on schedule without manual assembly",
    "kpiKo": "수작업 없이 제시간에 발송된 리포트 수",
    "gate": "Two consecutive weeks sent with zero manual edits",
    "gateKo": "수작업 수정 0건으로 2주 연속 발송",
    "url": "/market-research/channels"
  },
  "lead-routing": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the lead routing flow: score incoming leads, assign the owner with round-robin rules, log to the CRM and ping Slack.",
    "briefKo": "리드 라우팅 흐름을 만듭니다. 유입 리드를 점수화해 순번 규칙으로 담당자를 배분하고 CRM에 기록하며 슬랙에 알립니다.",
    "kpi": "Median first response time under 5 minutes",
    "kpiKo": "첫 응답 소요 중간값 5분 이하",
    "gate": "Zero dropped or double-assigned leads over two weeks",
    "gateKo": "2주간 리드 누락·중복 배분 0건",
    "url": "/market-research/opportunities"
  },
  "onboarding-flow": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the client onboarding checklist into an automated intake flow with conditional logic, reminders and internal handoff notices.",
    "briefKo": "고객 온보딩 체크리스트를 조건 분기·리마인더·내부 인계 알림이 붙은 자동 접수 흐름으로 바꿉니다.",
    "kpi": "Elapsed time from signed contract to complete intake",
    "kpiKo": "계약 후 접수 완료까지 걸린 시간",
    "gate": "One client onboarded end to end on the automated flow",
    "gateKo": "고객 한 곳을 자동 흐름으로 끝까지 온보딩",
    "url": "/market-research/opportunities"
  },
  "platform-eval": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Compare n8n, Make and Zapier on real client cases and publish a scored shortlist, then repeat the scan monthly.",
    "briefKo": "실제 고객 사례로 n8n·Make·Zapier를 비교해 점수 목록을 내고 매달 다시 스캔합니다.",
    "kpi": "Tools evaluated with a scored recommendation per scan",
    "kpiKo": "스캔마다 점수와 권고가 붙은 평가 도구 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "llm-classifier": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Add an LLM classification step that labels inbound messages by intent and priority, with confidence scores and a human review queue.",
    "briefKo": "유입 메시지를 의도와 우선순위로 분류하는 LLM 단계를 붙입니다. 신뢰도 점수와 사람 검수 큐를 함께 둡니다.",
    "kpi": "Share of messages labeled correctly on first pass",
    "kpiKo": "1차 분류에서 올바르게 분류된 메시지 비율",
    "gate": "Human review queue wired before go-live",
    "gateKo": "가동 전 사람 검수 큐 연결 필수",
    "url": "/project-scout"
  },
  "demo-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record one short walkthrough of a live workflow so clients and the sales team can see the system running.",
    "briefKo": "실제로 도는 워크플로를 짧게 녹화해 고객과 세일즈 팀이 직접 보게 합니다.",
    "kpi": "Walkthrough video published for at least one workflow",
    "kpiKo": "워크플로 한 건 이상 시연 영상 공개",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "docs-runbook": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write the runbook and integration map for every live workflow: triggers, owners, dependencies, known failures and fix steps.",
    "briefKo": "가동 중인 모든 워크플로의 런북과 연동 지도를 씁니다. 트리거·담당자·의존성·알려진 실패·복구 절차를 담습니다.",
    "kpi": "Share of live workflows with a current runbook",
    "kpiKo": "최신 런북이 있는 가동 워크플로 비율",
    "gate": "Another engineer can run the workflow from the doc alone",
    "gateKo": "다른 엔지니어가 문서만으로 운영 가능",
    "url": "/market-research/search"
  },
  "retry-alerts": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Wrap every workflow with error handling, automatic retries and Slack failure alerts that carry node name and error code.",
    "briefKo": "모든 워크플로에 오류 처리와 자동 재시도, 노드·오류 코드를 담은 슬랙 실패 알림을 붙입니다.",
    "kpi": "Share of live workflows with alerting and retry enabled",
    "kpiKo": "알림·재시도가 켜진 가동 워크플로 비율",
    "gate": "A forced failure reaches Slack within one minute",
    "gateKo": "강제 실패가 1분 이내 슬랙에 도착",
    "url": "/project-scout"
  },
  "template-library": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Seed a reusable template library from the flows that worked: lead routing, onboarding, reporting and error handling blocks.",
    "briefKo": "잘 도는 흐름을 재사용 템플릿으로 만듭니다. 리드 라우팅·온보딩·리포트·오류 처리 블록을 모읍니다.",
    "kpi": "Templates reused across new builds",
    "kpiKo": "새 구축에 재사용된 템플릿 수",
    "gate": "",
    "gateKo": "",
    "url": "/project-scout"
  },
  "regression-tests": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Re-run the checklist on key paths before each workflow change and log results, repeating every two weeks.",
    "briefKo": "워크플로를 바꾸기 전 핵심 경로를 체크리스트로 다시 점검하고 기록합니다. 2주마다 반복합니다.",
    "kpi": "Regressions caught before client impact",
    "kpiKo": "고객 영향 전에 잡아낸 회귀 건수",
    "gate": "",
    "gateKo": "",
    "url": "/project-scout"
  },
  "health-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A weekly review of failed runs, open incidents and alert noise across every monitored workflow.",
    "briefKo": "모니터링 중인 모든 워크플로의 실패 실행·미해결 이슈·알림 소음을 매주 점검합니다.",
    "kpi": "Mean time to recovery for failed runs",
    "kpiKo": "실패 실행의 평균 복구 시간",
    "gate": "",
    "gateKo": "",
    "url": "/project-scout"
  },
  "client-handover": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Hand a live system to the client team: walk through each flow, transfer runbooks and agree who owns alerts.",
    "briefKo": "가동 시스템을 고객 팀에 인계합니다. 흐름을 직접 설명하고 런북과 알림 담당을 넘깁니다.",
    "kpi": "Clients running a workflow without SA Media hand-holding",
    "kpiKo": "SA Media 도움 없이 워크플로를 운영하는 고객 수",
    "gate": "Client team completes one full cycle unaided",
    "gateKo": "고객 팀이 도움 없이 한 주기 완주",
    "url": "/market-research/channels"
  },
  "llm-pilot": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pilot the LLM routing on one client's real inbox for two weeks and compare first-pass accuracy with the human override rate.",
    "briefKo": "한 고객의 실제 인박스에서 LLM 라우팅을 2주 시험하고 1차 정확도와 사람 수정 비율을 비교합니다.",
    "kpi": "First-pass accuracy above human override rate",
    "kpiKo": "1차 정확도가 사람 수정 비율보다 높은지",
    "gate": "Override rate logged for every classified message",
    "gateKo": "모든 분류 건의 수정 여부 기록",
    "url": "/market-research/competitors"
  },
  "case-study": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the first shipped client system into a case study with measured hours saved, a workflow diagram and before and after numbers.",
    "briefKo": "첫 납품 시스템을 절감 시간·워크플로 도식·전후 수치가 담긴 사례로 정리합니다.",
    "kpi": "Case studies published with measured hours saved",
    "kpiKo": "절감 시간이 측정된 공개 사례 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "roadmap-next": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Present the next-quarter automation roadmap to the founders, each item backed by usage data and hours saved.",
    "briefKo": "다음 분기 자동화 로드맵을 창업자에게 제안합니다. 각 항목에 사용량과 절감 시간 근거를 붙입니다.",
    "kpi": "Next-quarter items approved from the proposal",
    "kpiKo": "제안 중 승인된 다음 분기 항목 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  }
};
