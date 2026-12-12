---
source_branch: master
last_sync: 2026-12-13
translation_tier: summary-sync
---

# 변수 및 설정 매핑

::: warning 번역 안내
이 페이지는 [중국어 원문](../../../guide/variables.md)을 기준으로 정리했습니다. 차이가 있을 경우 원문을 우선합니다.
:::

이 문서는 환경 변수, `SettingKey`, 노출 등급, 마스킹 규칙이 어떻게 연결되는지를 설명합니다. 배포 설정과 관리자 화면을 함께 다루는 프로젝트이기 때문에 이 매핑을 이해하는 것이 중요합니다.

## 0. 자주 쓰는 설정 (먼저 보기)

| 상황 | 변수 | 설명 |
| :--- | :--- | :--- |
| 인증과 배포 | `AUTH_SECRET` | 운영 환경 필수. 무작위 긴 문자열이며 다중 인스턴스에서 동일해야 합니다 |
| 공개 주소 | `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_AUTH_BASE_URL` | 최종 공개 도메인을 사용하고 프로토콜을 일치시킵니다 |
| 데이터베이스 | `DATABASE_URL` | `sqlite:` / `mysql:` / `postgres:`; Serverless는 외부 데이터베이스 필수 |
| 객체 스토리지 | `STORAGE_TYPE`, `ASSET_PUBLIC_BASE_URL` | Serverless에서 `local` 사용 금지; CDN 전환 시 공개 주소를 동기화합니다 |
| AI 텍스트와 쿼터 | `AI_ENABLED`, `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`, `AI_QUOTA_ENABLED` | 제목, 요약, 태그, 번역과 쿼터 거버넌스 |
| 예약 작업 | `CRON_SECRET`, `TASKS_TOKEN`, `WEBHOOK_SECRET` | 셋 중 하나를 선택하며 트리거 방식과 일치해야 합니다 |
| 메일과 구독 | `EMAIL_*`, `LISTMONK_*` | Newsletter와 알림 발송 |

## 1. 설정 우선순위

모메이는 기본적으로 **환경 변수 우선** 정책을 사용합니다.

1. 환경 변수
2. 데이터베이스 설정
3. 코드 기본값

이미 ENV로 잠긴 항목은 관리자 화면에서 읽기 전용처럼 보일 수 있습니다.

### 1.1 주입 시점 (빌드 타임 vs 런타임)

`nuxt.config.ts`는 **빌드 타임**에만 실행되며, 런타임 주입은 `NUXT_*` 접두사만 인식합니다.

- **런타임 주입 가능**(컨테이너 시작 시 설정하면 충분): `NUXT_PUBLIC_*`, `NUXT_*`, 그리고 서버 코드가 런타임에 읽는 비밀 키(`GITHUB_CLIENT_SECRET`, `AUTH_CAPTCHA_SECRET_KEY`, `CRON_SECRET` 등).
- **빌드 타임 전용**(빌드 환경에 있어야 함): `KV_REST_API_URL`(Nitro 캐시 드라이버), i18n / sitemap 사이트 URL 등 정적 산출물에 기록되는 값.
- 비밀 키에 의존하는 파생 스위치(예: OAuth 사용 가능 여부)는 `public` 설정에 쓰지 말고 서버 플러그인으로 요청마다 주입해야 합니다.

> SSR / 컨테이너 배포 기준이며, `nuxt generate` 정적 산출물은 빌드 타임 값으로 고정됩니다.

## 2. 주요 설정 그룹

### 2.1 기본 핵심

- `NUXT_PUBLIC_APP_NAME`
- `NUXT_PUBLIC_SITE_URL`
- `NUXT_PUBLIC_AUTH_BASE_URL`
- `AUTH_SECRET`
- `NUXT_PUBLIC_CONTACT_EMAIL`

### 2.2 AI 및 멀티모달

- `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`, `AI_API_ENDPOINT`
- `AI_QUOTA_ENABLED`, `AI_QUOTA_POLICIES`, `AI_ALERT_THRESHOLDS`
- `ASR_*`, `TTS_*`, `AI_IMAGE_*`

### 2.3 저장소와 데이터베이스

- `DATABASE_URL`
- `REDIS_URL`
- `STORAGE_TYPE`
- `LOCAL_STORAGE_*`
- `S3_*`
- `CLOUDFLARE_R2_*`
- `ASSET_PUBLIC_BASE_URL`, `ASSET_OBJECT_PREFIX`
- `BLOB_READ_WRITE_TOKEN`

### 2.4 인증, 작업, 서드파티

- `ALLOW_REGISTRATION`, `ENABLE_CAPTCHA`
- `CRON_SECRET`, `TASKS_TOKEN`, `WEBHOOK_SECRET`
- `MOMEI_INSTALL_TOKEN` (레벨 3, password) — 설치 API 토큰. 설정 시 설치 요청에 `X-Install-Token` 또는 `?token=` 이 필요합니다.
- `MOMEI_ALLOW_PUBLIC_INSTALL` (레벨 3) — 공인 네트워크에서 설치를 허용할지 여부. 기본 `false`(루프백/사설망에서만 설치 가능)입니다.
- `TRUST_PROXY` (레벨 3) — 리버스 프록시가 전달한 `X-Forwarded-For` / `X-Real-IP` 를 신뢰할지 여부. 기본 `false` 입니다.
- `MOMEI_ALLOW_PRIVATE_OUTBOUND` (레벨 3) — 서버가 사설/루프백 주소로 접근하는 것을 허용할지 여부. SSRF 차단을 위해 기본 `false` 입니다.
- `MOMEI_ALLOW_DEMO_IN_PRODUCTION` (레벨 3) — 운영 환경에서 Demo / Test 모드를 허용할지 여부. 기본 `false` 입니다.
- `MEMOS_ENABLED`, `MEMOS_INSTANCE_URL`, `MEMOS_ACCESS_TOKEN`
- `HEXO_SYNC_ENABLED`, `HEXO_SYNC_PROVIDER`, `HEXO_SYNC_OWNER`, `HEXO_SYNC_REPO`
- `HEXO_SYNC_BRANCH`, `HEXO_SYNC_POSTS_DIR`, `HEXO_SYNC_ACCESS_TOKEN`
- `LOG_LEVEL`, `LOGFILES`, `LOG_DIR` — Winston 로그 채널 (개발 `silly` / 운영 `http` 기본값, `LOGFILES` 는 Serverless 환경에서 자동 비활성)
- `AXIOM_DATASET_NAME`, `AXIOM_API_TOKEN` — `@axiomhq/winston` 을 통해 Axiom Dataset 으로 전송. 두 변수가 모두 설정된 경우에만 활성화되며, exceptionHandlers 와 rejectionHandlers 도 함께 Axiom 으로 보고됩니다.

참고: `HEXO_SYNC_*` 는 이제 관리자 화면의 시스템 설정 > 통합 섹션에서 관리할 수 있습니다. `HEXO_SYNC_ACCESS_TOKEN` 은 UI 에서 마스킹되며, 동일한 환경 변수가 배포 계층에 있으면 계속 ENV 잠금 상태로 읽기 전용을 유지합니다.

로그와 Axiom: Docker / 자가 호스팅에서는 `LOGFILES=true`, Vercel / Serverless 에서는 반드시 `false` 로 유지하고, 운영 환경에서는 `LOG_LEVEL` 을 `info` 또는 `warn` 으로 고정해 섭취량 폭주를 방지하는 것을 권장합니다. 상세 필드 설명과 조회 예시는 [중국어 원문 §2.5.1](../../../guide/variables.md#251-日志与-axiom-集成-logging-and-axiom-integration) 을 참조하세요.

#### 2.4.1 배포 및 아웃바운드 보안 제약

- **설치 API**: `/api/install/*`(`status` 제외)는 설치 완료 전까지 가드로 보호됩니다. `MOMEI_INSTALL_TOKEN` 설정 시 `X-Install-Token` 이 필수이며, 미설정 시 루프백/사설망만 허용됩니다. 공인 설치에는 `MOMEI_ALLOW_PUBLIC_INSTALL=true` 를 명시해야 합니다.
- **리버스 프록시**: 신뢰할 수 있는 프록시가 `X-Forwarded-For` 를 덮어쓸 때만 `TRUST_PROXY=true` 를 설정하세요. 그렇지 않으면 클라이언트가 출발지 IP를 위조해 속도 제한을 우회할 수 있습니다. 비활성화 시 socket 주소를 사용합니다.
- **속도 제한**: 버킷은 pathname 단위로 집계하며 query string 은 키에 포함하지 않습니다. `TRUST_PROXY` 가 출발지 IP 산정 방식을 결정합니다.
- **업로드**: 경로 접두사에서 `.` / `..` 와 허용되지 않은 문자를 거부합니다. HTML / SVG / JS / PHP / Shell 등 위험한 확장자는 항상 거부하며, 이미지와 오디오는 별도 확장자 허용 목록을 사용합니다.
- **아웃바운드 요청**: 링크 검사, 외부 Feed, AI 이미지 가져오기, 오디오 프로브, Web Push 는 SSRF 검증을 거치며 루프백·사설·링크 로컬·CGNAT·멀티캐스트·클라우드 메타데이터 주소를 거부합니다. 사내 접근이 필요할 때만 `MOMEI_ALLOW_PRIVATE_OUTBOUND` 를 켜세요.
- **스케줄 작업**: 운영 환경에서 `/_scheduled` 또는 `/api/tasks/run-scheduled` 에 접근하려면 `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN` 중 하나가 필수입니다.
- **Demo / Test 모드**: 운영 환경에서는 기본 비활성화이며, `MOMEI_ALLOW_DEMO_IN_PRODUCTION=true` 가 필요하고 Demo 비밀번호의 기본값은 제공되지 않습니다.

### 2.5 API 속도 제한

속도 제한 규칙은 `server/utils/rate-limit-config.ts` 에 정의되어 있으며, 환경 변수로 덮어쓸 수 있습니다.

| 환경 변수 | 기본값 | 설명 |
| :--- | :--- | :--- |
| `NUXT_RATE_LIMIT_EXTERNAL_MAX` | 300 | 외부 API (CLI/MCP 가져오기/내보내기) 분당 최대 요청 수 |
| `NUXT_RATE_LIMIT_EXTERNAL_WINDOW` | 60 | 외부 API 제한 시간(초) |
| `NUXT_RATE_LIMIT_AI_MAX` | 10 | AI API 분당 최대 요청 수 |
| `NUXT_RATE_LIMIT_AI_STATUS_MAX` | 30 | AI 작업 폴링 분당 최대 요청 수 |
| `NUXT_RATE_LIMIT_SEARCH_MAX` | 5 | 검색 분당 최대 요청 수 |
| `NUXT_RATE_LIMIT_DEFAULT_POST_MAX` | 20 | 일반 쓰기(POST/PATCH/PUT/DELETE) 분당 최대 요청 수 |
| `NUXT_RATE_LIMIT_DEFAULT_GET_MAX` | 60 | 일반 읽기(GET) 분당 최대 요청 수 |

이름 규칙: `NUXT_RATE_LIMIT_<RULE_NAME>_MAX` (최대 요청 수) / `NUXT_RATE_LIMIT_<RULE_NAME>_WINDOW` (시간 창, 초)

## 3. 운영 시 유의점

- `AUTH_SECRET`, `DATABASE_URL`, `REDIS_URL`, `HEXO_SYNC_ACCESS_TOKEN` 같은 항목은 항상 배포 계층에서 관리해야 합니다.
- 일부 항목은 관리자 화면에서 수정 가능하지만, 저장소 드라이버처럼 재시작이 필요한 경우도 있습니다.
- 다국어, AI, 알림, 예약 작업과 엮인 설정은 관련 설계 문서를 함께 읽어야 합니다.
