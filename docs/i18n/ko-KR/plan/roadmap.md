---
source_branch: master
last_sync: 2026-12-10
---

# Momei 프로젝트 로드맵 (요약)

::: warning 번역 안내
이 페이지는 [중국어 원문](../../../plan/roadmap.md)의 **요약 미러**입니다. 차이가 있으면 중국어 원문을 우선합니다. 단계별 상세 기록은 중국어 [todo 아카이브](../../../plan/todo-archive.md)에 있습니다.
:::

중국어 `roadmap.md`는 단계마다 한 줄 요약과 아카이브 인덱스만 유지합니다. 이 페이지도 같은 원칙으로 현재 상황과 참조 경로만 담습니다.

## 1. 프로젝트 개요

Momei는 AI 기반·네이티브 국제화 개발자 블로그 플랫폼입니다. 제작(Markdown 에디터, AI 집필 / 번역 / 음성, 팟캐스트, ASR), 배포(RSS / Atom / JSON Feed, ActivityPub, WeChat 및 다중 플랫폼 동기화, 뉴스레터), 운영(관리자 콘텐츠, 댓글, 구독자, AI 사용량, 설정, 데모 모드, 설치 마법사), 품질 기반(Nuxt 4 SSR, Vitest + Playwright, 시각 parity / 회귀 게이트, 커버리지와 정적 규칙 부채 단언)을 하나의 스택으로 지원합니다.

## 2. 최신 상황

- **95단계는 감사 후 아카이브 완료(2026-12-10)**: 규칙 부채 단언면 마감(`explicit-module-boundary-types` 단언면 11 → **13개 디렉터리**, `no-unsafe-*` 잔여 정리), 거버넌스 인덱스 strict를 weekly / PR 필수로 승격, 브랜치 커버리지 **81.26%**(목표 ≥81.4%는 사용자 지시로 연기), 비스케일 `font-size` **90 → 85**·token **376 / 463(81.21%)**, i18n 중복 그룹 **48 → 40**(90 keys / 17 크로스 모듈). 5개 대항목 중 4개 완료, 95.3 연기.
- **94단계는 감사 후 아카이브 완료(2026-12-09)**: 첫 화면 성능 마감(CLS **0.204 → 0.014**, 데스크톱 Perf **61 → 81**, LCP **2.41s → 1.67s**), `no-unsafe-return`과 `explicit-module-boundary-types` 서버 면 제로화, 브랜치 커버리지 **81.03%**.
- **93단계는 감사 후 아카이브 완료(2026-12-07)**: `caomei-ui` ^1.6.0, `transition: all` 22 → 0, font-size token **80.09%**, functions **88.31%**.
- **진행 중인 단계 없음**: 다음 단계는准入 게이트 대기 중이며 후보는 중국어 [거버넌스 인덱스](../../../design/governance/index.md)에 등록되어 있습니다.

## 3. 참조 경로

| 항목 | 문서 |
| :--- | :--- |
| 단계 요약표와 아카이브 인덱스 | [중국어 roadmap](../../../plan/roadmap.md) |
| 단계 상세·수용 기준·마감 기록 | [todo 아카이브 인덱스](../../../plan/todo-archive.md) |
| 단기 후보와 추적 항목 | [backlog](../../../plan/backlog.md) |
| 장기 메인라인 | [장기 백로그](../../../plan/backlog-long-term.md) |
| 아카이브 정책과 임계값 | [아카이브 거버넌스](../../../plan/archive/index.md) |

> 번역 방침: 이 미러는 `summary-sync`이며 현재 윈도우와 링크만 유지합니다. 단계 이력은 재번역하지 않습니다.
