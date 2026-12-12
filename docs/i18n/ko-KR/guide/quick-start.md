---
source_branch: master
last_sync: 2026-12-13
translation_tier: summary-sync
---

# 빠른 시작

::: warning 번역 안내
이 페이지는 [중국어 원문](../../../guide/quick-start.md)을 기준으로 정리했습니다. 차이가 있을 경우 원문을 우선합니다.
:::

이 페이지는 한 가지 일만 합니다. 최소 설정으로 모메이를 실행하거나 배포하는 것입니다. 전체 변수는 [환경 및 시스템 설정](./variables.md), 플랫폼 세부 사항과 트러블슈팅은 [배포 가이드](./deploy.md)를 참고하세요.

## 0. 먼저 경로를 선택

| 경로 | 언제 선택할까 | 첫 실행 전 최소 확인 |
| :--- | :--- | :--- |
| 로컬 개발 | 먼저 결과를 보고 코드를 수정하거나 기능을 검증하고 싶을 때 | `pnpm install`, `pnpm dev`; 개발 환경은 임시 `AUTH_SECRET`을 자동 생성하고 데이터베이스는 기본적으로 로컬 SQLite로 폴백합니다 |
| Vercel | 가장 빠르게 접근 가능한 사이트를 올리고 싶을 때 | `AUTH_SECRET`, `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_AUTH_BASE_URL`, 외부 `DATABASE_URL` |
| Docker / 자체 호스팅 Node | 더 강한 제어, 로컬 디스크 또는 사용자 정의 운영이 필요할 때 | 위와 동일; SQLite는 `./database`와 `./uploads`를 마운트해야 하며 Serverless 경로에서는 `STORAGE_TYPE=local`을 사용하지 않습니다 |

## 1. 로컬 개발 (설정 없이)

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

<http://localhost:3000>에 접속합니다. 개발 환경은 로컬 SQLite와 개발용 `AUTH_SECRET`을 자동으로 사용하므로 먼저 `.env`를 작성할 필요가 없습니다.

> 이 "설정 없이"는 로컬 개발에만 적용됩니다. 운영 배포, OAuth 연동 또는 공개 링크 생성 전에는 위 표로 돌아가 핵심 변수를 반드시 채워야 합니다.

## 2. Vercel 배포 (권장)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

1. 위 버튼을 클릭하고 Vercel 안내에 따라 GitHub 저장소를 생성하거나 선택합니다.
2. 최소한 `AUTH_SECRET`, `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_AUTH_BASE_URL`과 외부 `DATABASE_URL`을 채웁니다.
3. **Deploy**를 클릭합니다. 첫 실행 후 설치 마법사에서 관리자 계정을 생성한 뒤 `/admin`에 로그인합니다.

## 3. Docker / 자체 호스팅

```yaml
services:
    momei:
        image: caomeiyouren/momei
        ports:
            - "3000:3000"
        environment:
            - NODE_ENV=production
            - HOST=0.0.0.0
            - NITRO_HOST=0.0.0.0
            - AUTH_SECRET=your-random-secret
            - NUXT_PUBLIC_SITE_URL=https://blog.example.com
            - NUXT_PUBLIC_AUTH_BASE_URL=https://blog.example.com
        volumes:
            - ./database:/app/database
            - ./uploads:/app/public/uploads
```

`docker-compose.yml`로 저장한 뒤 `docker compose up -d`를 실행합니다. 리버스 프록시, 아웃바운드 보안과 예약 작업이 필요하면 [배포 가이드](./deploy.md)를 이어서 읽으세요.

## 4. 배포 전 필수

- `AUTH_SECRET`: 인증 서명 키이며 운영 환경에서는 무작위 긴 문자열을 사용해야 합니다.
- `NUXT_PUBLIC_SITE_URL` / `NUXT_PUBLIC_AUTH_BASE_URL`: 최종 공개 도메인을 사용하고 프로토콜을 일치시킵니다.
- `DATABASE_URL`: Vercel / Netlify 등 Serverless 경로에서는 외부 MySQL 또는 PostgreSQL을 사용해야 합니다.
- `STORAGE_TYPE`: Serverless 경로에서는 `local`을 남기지 말고 S3 / R2 등 객체 스토리지와 공개 주소를 설정합니다.

Cloudflare는 현재 R2, Scheduled Events 등 주변 기능 연동만 권장하며 전체 사이트 본체 배포는 지원하지 않습니다. 경계는 [배포 가이드](./deploy.md)를 참고하세요.

## 5. 다음 단계

- **관리자 화면 접속**: 첫 실행 후 설치 마법사에서 관리자 계정을 생성한 뒤 `/admin`에 로그인합니다.
- **첫 글 작성**: [글쓰기와 발행](../../../guide/authoring.md).
- **AI 켜기**: `AI_API_KEY`를 설정한 뒤 제목, 요약과 번역을 활성화합니다. [AI 번역](../../../guide/ai-translation.md)을 참고하세요.
- **Hexo에서 이전**: [마이그레이션 가이드](../../../guide/hexo-migration.md).
- **오류 발생 시**: [트러블슈팅](../../../guide/troubleshooting.md).
- **전체 기능 체험**: `.env.full.example`을 기준으로 설정하고 설정 서비스 매핑을 따릅니다. [환경 및 시스템 설정](./variables.md)이 전체 변수의 단일 기준입니다.

::: tip 팁
플랫폼 구성, 데이터베이스 선택과 배포 트러블슈팅은 [배포 가이드](./deploy.md), 기능 전반은 [기능 소개](./features.md)를 참고하세요.
:::
