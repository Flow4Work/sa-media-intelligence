type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "build-loop",
    "name": [
      "Build loop",
      "구축 루프"
    ],
    "steps": [
      "Intake a manual process, map it, build the workflow in n8n or Make, QA it, then ship with a runbook.",
      "수작업 프로세스를 접수해 흐름을 그리고 n8n이나 Make에서 구축한 뒤 점검하고 런북과 함께 배포합니다."
    ],
    "measurement": [
      "Workflows shipped per month and median days from intake to live.",
      "월별 배포 건수와 접수부터 가동까지 중간 소요 일수."
    ],
    "channels": [
      "docs",
      "github",
      "testing"
    ]
  },
  {
    "id": "reliability-loop",
    "name": [
      "Reliability loop",
      "안정성 루프"
    ],
    "steps": [
      "Every failed run alerts Slack, gets triaged, fixed, re-tested and logged in the weekly health review.",
      "모든 실패 실행은 슬랙 알림을 거쳐 분류·수정·재시험되고 주간 상태 점검에 기록됩니다."
    ],
    "measurement": [
      "Mean time to recovery and share of workflows under active monitoring.",
      "평균 복구 시간과 모니터링이 붙은 워크플로 비율."
    ],
    "channels": [
      "slack",
      "testing",
      "analytics"
    ]
  },
  {
    "id": "scout-loop",
    "name": [
      "Tool scout loop",
      "도구 탐색 루프"
    ],
    "steps": [
      "Scan new automation and LLM tools monthly, score them against live client cases, pilot the best one and present what to automate next.",
      "새 자동화·LLM 도구를 매달 살펴 실제 고객 사례로 점수화하고 가장 좋은 것을 시험한 뒤 다음 자동화 계획을 제안합니다."
    ],
    "measurement": [
      "Tools evaluated per month and pilots converted into shipped workflows.",
      "월별 평가 도구 수와 시험이 배포로 이어진 건수."
    ],
    "channels": [
      "docs",
      "experiment",
      "chatgpt"
    ]
  },
  {
    "id": "client-delivery-loop",
    "name": [
      "Client delivery loop",
      "고객 납품 루프"
    ],
    "steps": [
      "Audit a client's manual process, build the flow, demo it, hand over runbooks and publish a case study.",
      "고객의 수작업을 진단해 흐름을 만들고 시연과 런북 인계를 거쳐 사례로 발행합니다."
    ],
    "measurement": [
      "Clients with a live workflow and documented hours saved per engagement.",
      "가동 워크플로를 보유한 고객 수와 건별 문서화된 절감 시간."
    ],
    "channels": [
      "hubspot",
      "docs",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "access-setup": "build-loop",
  "workflow-audit": "build-loop",
  "workflow-tests": "build-loop",
  "integration-map": "build-loop",
  "backlog-rank": "build-loop",
  "reporting-pipeline": "build-loop",
  "lead-routing": "build-loop",
  "onboarding-flow": "client-delivery-loop",
  "platform-eval": "scout-loop",
  "llm-classifier": "build-loop",
  "demo-video": "client-delivery-loop",
  "docs-runbook": "reliability-loop",
  "retry-alerts": "reliability-loop",
  "template-library": "build-loop",
  "regression-tests": "reliability-loop",
  "health-review": "reliability-loop",
  "client-handover": "client-delivery-loop",
  "llm-pilot": "scout-loop",
  "case-study": "client-delivery-loop",
  "roadmap-next": "scout-loop"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
