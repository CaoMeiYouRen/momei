---
source_branch: master
last_sync: 2026-12-30
---

# Momei 프로젝트 로드맵 (요약)

::: warning 번역 안내
이 페이지는 [중국어 원문](../../../plan/roadmap.md)의 **요약 미러**입니다. 차이가 있으면 중국어 원문을 우선합니다. 단계별 상세 기록은 중국어 [todo 아카이브](../../../plan/todo-archive.md)에 있습니다.
:::

중국어 `roadmap.md`는 단계마다 한 줄 요약과 아카이브 인덱스만 유지합니다. 이 페이지도 같은 원칙으로 현재 상황과 참조 경로만 담습니다.

## 1. 프로젝트 개요

Momei는 AI 기반·네이티브 국제화 개발자 블로그 플랫폼입니다. 제작(Markdown 에디터, AI 집필 / 번역 / 음성, 팟캐스트, ASR), 배포(RSS / Atom / JSON Feed, ActivityPub, WeChat 및 다중 플랫폼 동기화, 뉴스레터), 운영(관리자 콘텐츠, 댓글, 구독자, AI 사용량, 설정, 데모 모드, 설치 마법사), 품질 기반(Nuxt 4 SSR, Vitest + Playwright, 시각 parity / 회귀 게이트, 커버리지와 정적 규칙 부채 단언)을 하나의 스택으로 지원합니다.

## 2. 최신 상황

- **아카이브된 단계**: 98단계 「거버넌스 지속(규칙 부채, 컴포넌트 정렬, UI / 문서 수렴)」은 2026-12-15 감사 후 아카이브되었습니다(4/4 대항목 완료): 규칙 부채 제15배치(단언 고정과 세 규칙 error 승격), UI 비스케일 85 → 65(token 85.56%, feedback 1건 시각 롤백, 9개 값은 수동 검토 대기 + 다크 tint S2 등록), caomei-ui 1.7.0 소비 정렬, 문서 압축과 line-count 게이트 편입. 아카이브: [todo 샤드](../../../plan/archive/todo-archive-phases-98.md); 평가: [98단계 후보 초안](../../../design/governance/2026-12-15-phase98-candidates.md).
- **아카이브된 단계**: 97단계 「품질 지속(커버리지, 음성 직결 수정, i18n 수렴)」은 2026-12-13 감사 후 아카이브되었습니다(3/3 대항목 완료): branches **81.43%**(22,969 / 28,208), `CONNECTING` 단계에서 `stop()` 호출 시 `use-asr-direct`의 멈춤 수정, 중복 메시지 그룹 **40 → 32**(74 keys / 17 교차 모듈). 아카이브: [todo 샤드](../../../plan/archive/todo-archive-phases-97.md); 커버리지 재계산: [격차 기록](../../../design/governance/2026-12-09-phase95-coverage-gap.md) §6.
- **아카이브된 단계**: 99단계 「품질 및 성능 지속」(조합 갑 = H + A + B + G)은 2026-12-29 감사 후 아카이브되었습니다(4/4 대항목 완료): caomei-ui 1.9.0 / 1.9.1 업그레이드와 MultiSelect 폭 오버라이드 정리, 커버리지 branches **81.69%**(22,947 / 28,089, ≥81.6%) 및 statements 91.17%, `unbound-method` `tests/**` 50 히트 / 16 파일 → 0과 `strict-rule-faces` 확장, Refresh Visual Reference run `52317719933`(82 PNG 중 60개 갱신, manifest `2026-12-28T14:47:25.806Z`)으로 parity allowlist 8건 정리. 아카이브: [todo 샤드](../../../plan/archive/todo-archive-phases-99.md); 평가: [99단계 후보 초안](../../../design/governance/2026-12-16-phase99-candidates.md) / [C/D/E/F 평가](../../../design/governance/2026-12-28-phase99-cdef-evaluation.md).
- **아카이브된 단계**: 100단계 「성능 기준선 갱신 및 거버넌스 수렴」(조합 갑 = D + F + 선택 I-W05)은 2026-12-30 감사 후 아카이브되었습니다(3/3 대항목 완료): commit `de801d05`에서 CWV 데스크톱 / 모바일 기준선을 재수집(홈 LCP 1.66s / 1.67s, Perf 85 / 97), 스크립트 경로 오탐 정리(`documented-missing` 1 → 0) 및 코멘트 드리프트 첫 배치(141/1/6/176 → 136/0/0/176), 홈 기사 카드 「Read More」 링크 문맥 보강과 28칸 UI 검증 및 Lighthouse `link-text` 1 달성. 아카이브: [todo 샤드](../../../plan/archive/todo-archive-phases-100.md); 평가: [다음 단계 평가](../../../design/governance/2026-12-30-next-phase-planning-evaluation.md).
- **다음 단계**: 진행 중인 단계가 없습니다. 남은 후보(C / G / H / E 및 UI-W04 / W06)는 §4.5에 따라 사용자 평가와 승인을 기다립니다.
- **후보와 백로그**: 단기 후보와 장기 메인라인은 [장기 계획과 백로그](../../../plan/backlog.md)와 [장기 메인라인](../../../plan/backlog-long-term.md)을 참고하세요.

## 3. 참조 경로

| 항목 | 문서 |
| :--- | :--- |
| 단계 요약표와 아카이브 인덱스 | [중국어 roadmap](../../../plan/roadmap.md) |
| 단계 상세·수용 기준·마감 기록 | [todo 아카이브 인덱스](../../../plan/todo-archive.md) |
| 단기 후보와 추적 항목 | [backlog](../../../plan/backlog.md) |
| 장기 메인라인 | [장기 백로그](../../../plan/backlog-long-term.md) |
| 아카이브 정책과 임계값 | [아카이브 거버넌스](../../../plan/archive/index.md) |

> 번역 방침: 이 미러는 `summary-sync`이며 현재 윈도우와 링크만 유지합니다. 단계 이력은 재번역하지 않습니다.
