---
source_branch: master
last_sync: 2026-12-13
translation_tier: source-only
source_origin: ../../../standards/documentation.md
---

# 문서 표준

::: warning 번역 안내
이 페이지는 [중국어 원문](../../../standards/documentation.md)을 기준으로 합니다. 차이가 있으면 원문을 우선합니다.
:::

::: info 중국어 사실원 우선
이 페이지는 source-only 범위이며, 최신 내용은 [중국어 원문](../../../standards/documentation.md)을 확인하세요.
:::

이 문서는 모메이 문서의 작성, 구조화, 번역, 유지보수 규칙을 정의하며 사람과 AI 에이전트가 같은 문서 계약을 공유하도록 돕습니다.

## 1. 문서 구조

- `docs/guide/`: 시작, 배포, 개발, AI 협업 안내
- `docs/standards/`: 개발, 테스트, 보안, 계획, 문서 표준
- `docs/design/`: UI, API, 데이터베이스와 모듈 설계
- `docs/plan/`: 로드맵, todo, backlog, 아카이브
- `docs/i18n/<locale>/`: 번역 문서의 실제 저장 경로

추가 규칙:

- 공개 문서 사이트 URL은 계속 `/<locale>/...` 형식을 유지하며 `i18n/` 경로를 노출하지 않습니다.
- 마이그레이션이 완료된 뒤에는 기존 `docs/<locale>/` 디렉터리를 다시 두거나 재생성하지 않습니다. 번역 문서의 생성과 수정은 `docs/i18n/<locale>/`에서만 수행합니다.

## 2. 작성 규칙

- 문서마다 H1은 하나만 사용합니다.
- 제목 계층은 순차적으로 사용합니다.
- 내부 문서 링크는 상대 경로를 사용합니다.
- 복잡한 구조는 표, 목록, Mermaid로 표현하는 것을 우선합니다.
- 참조형 페이지(매핑 표, 규범, 인덱스)는 목록과 표를 우선하고, 작업형 페이지(tutorial / how-to, 트러블슈팅)는 단계의 인과 관계, 검증 지점과 실패 대응 링크를 유지하며 체크리스트로 작업 설명을 대체하지 않습니다.
- 용어는 전 사이트에서 일관되게 사용합니다(예: Slug, i18n, Nitro, Auth).
- 영문 용어와 한국어 사이에는 자연스러운 띄어쓰기를 유지합니다.

## 3. 번역 페이지 규칙

- `source_branch`, `last_sync`를 포함해야 합니다.
- 상단에 중국어 원문 우선 안내를 유지해야 합니다.
- 번역 문서는 `docs/i18n/<locale>/` 아래에서 원문과 같은 파일명과 구조를 최대한 유지합니다.
- `docs/<locale>/` 아래에서 남은 번역 페이지를 발견하면 같은 변경에서 `docs/i18n/<locale>/`로 옮기고 기존 복제본을 제거해야 합니다. 기존 locale 디렉터리는 다시 만들지 않습니다.
- `docs/guide/`의 사용자 진입 페이지(빠른 시작, 배포, 기능 등)는 must-sync 등급으로, 스크립트 tier 표에 따라 동기화하며, 새 작업형 how-to는 중국어 원문을 먼저 작성하고 거버넌스 배치에 맞춰 미러를 보충합니다.

## 4. 유지보수 원칙

- 새 페이지를 추가하면 문서 사이트 nav/sidebar 설정을 함께 갱신합니다.
- 디렉터리 마이그레이션 시에는 URL 호환성과 실제 소스 파일을 가리키는 편집 링크를 동시에 보장해야 합니다.
- 명시적 요청 없이는 `CHANGELOG.md`를 수정하지 않습니다.

루트 `README.md` / `README.<locale>.md`, 문서 홈과 quick-start의 포털 요약 임계값은 `scripts/docs/check-line-count.mjs`를 단일 기준으로 합니다. 프런트 도어 페이지 계약(줄 수, 첫 코드 블록, 내비게이션과 내부 카드)은 [문서 프런트 도어와 계층화 설계](../../../design/governance/2026-12-13-docs-front-door.md)를 따릅니다. 나머지 기획 주요 문서(`roadmap.md` / `backlog.md` / `todo-archive.md` / `regression/current.md`)의 줄 수 임계값은 [기획 규범](../../../standards/planning.md) §4.4 아카이브 관리를 참고하며(`roadmap.md` / `todo-archive.md`의 세부 기준은 [심층 아카이브 거버넌스 §3](../../../plan/archive/index.md) 참고), 기계 검사 기준은 `scripts/docs/check-line-count.mjs`로 통일합니다.

검사 범위는 루트 README, `docs/index.md`, `docs/project/index.md`, `docs/plan/` 주 문서, `docs/design/` 개요와 인덱스, `docs/standards/`와 `docs/guide/` 전체 문서, 활동 회귀 윈도를 포함합니다. 임계값은 `pnpm docs:check:line-count`로 실행하며 warning 구간은 거버넌스 안내를 출력하고 error 선을 넘으면 `docs:build`, 릴리스 전 회귀, 단계 아카이브 전 회귀와 문서류 Review Gate를 차단합니다. 기획 문서 구조 일관성은 `pnpm docs:check:planning-docs`로 별도 검사하며, 기준은 [기획 문서 모델 v1](../../../standards/planning-docs.md)을 따릅니다.

루트 README 다국어 미러는 `README.md`의 동등한 미러로서 프로젝트 소개와 핵심 가치 제안, 핵심 기능, 빠른 시작과 배포 진입점, 루트 README와 일치하는 언어 상호 이동(최소 중국어와 영어, 이미 공개된 다른 언어 포함)을 담아야 합니다. 기술 스택은 한 줄 포인터만 유지하고 세부 내용은 [개발 규범](./development.md)으로 연결합니다. README는 포털형 요약, 핵심 강점과 내비게이션 진입점만 유지하며 구현 세부, 거버넌스 세부와 긴 단계 기록은 `docs/`의 사실원 페이지로 연결해야 합니다. 미러 구조, 줄 수와 "빠른 시작 / 배포 명령이 처음 80줄 이내" 같은 프런트 도어 기준은 [문서 프런트 도어와 계층화 설계](../../../design/governance/2026-12-13-docs-front-door.md)와 `scripts/docs/check-line-count.mjs`를 단일 기준으로 합니다.
