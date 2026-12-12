<h1 align="center">
  <img src="./public/logo.png" alt="모메이 블로그" width="128" />
  <br />
  모메이 블로그
</h1>
<p align="center">
  <img alt="Version" src="https://img.shields.io/github/package-json/v/CaoMeiYouRen/momei.svg" />
  <a href="https://hub.docker.com/r/caomeiyouren/momei" target="_blank">
    <img alt="Docker Pulls" src="https://img.shields.io/docker/pulls/caomeiyouren/momei">
  </a>
  <a href="https://app.codecov.io/gh/CaoMeiYouRen/momei" target="_blank">
    <img alt="Codecov" src="https://img.shields.io/codecov/c/github/CaoMeiYouRen/momei">
  </a>
  <a href="https://github.com/CaoMeiYouRen/momei/actions?query=workflow%3ARelease" target="_blank">
    <img alt="GitHub Workflow Status" src="https://img.shields.io/github/actions/workflow/status/CaoMeiYouRen/momei/release.yml?branch=master">
  </a>
  <img src="https://img.shields.io/badge/node-26.x-blue.svg" />
  <a href="https://docs.momei.app/ko-KR/" target="_blank">
    <img alt="Documentation" src="https://img.shields.io/badge/documentation-yes-brightgreen.svg" />
  </a>
  <a href="https://github.com/CaoMeiYouRen/momei/blob/master/LICENSE" target="_blank">
    <img alt="License: MIT" src="https://img.shields.io/github/license/CaoMeiYouRen/momei?color=yellow" />
  </a>
  <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank">
    <img alt="License: CC BY-NC-SA 4.0" src="https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg" />
  </a>
</p>

<p align="center">
  <a href="./README.md">简体中文</a> |
  <a href="./README.zh-TW.md">繁體中文</a> |
  <a href="./README.en-US.md">English</a> |
  <a href="./README.ko-KR.md">한국어</a> |
  <a href="./README.ja-JP.md">日本語</a>
</p>

<p align="center">
  <a href="https://momei.app/"><strong>🌐 메인 사이트</strong></a> &nbsp;|&nbsp;
  <a href="https://docs.momei.app/ko-KR/"><strong>📚 문서 사이트</strong></a>
</p>

> **모메이 블로그 - AI 기반, 네이티브 국제화 개발자 블로그 플랫폼.**
>
> **AI로 힘을 더하고, 세계를 향해 창작합니다.**

모메이는 Nuxt 4 기반으로 Markdown 창작, AI 번역, 다국어 라우팅, 구독 배포와 운영 백엔드를 하나의 기술 스택에 담았습니다. 기술 창작자와 국경을 넘는 콘텐츠 팀이 직접 배포하기에 적합합니다.

## 🚀 빠른 시작

### 로컬 개발 (설정 없이)

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

<http://localhost:3000>에 접속합니다. 개발 환경은 로컬 SQLite와 임시 `AUTH_SECRET`을 자동으로 사용하므로 먼저 `.env`를 작성할 필요가 없습니다.

### Vercel 원클릭 배포

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

운영 배포에는 최소한 `AUTH_SECRET`, `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_AUTH_BASE_URL`과 외부 `DATABASE_URL`을 채워야 합니다. Serverless 환경에서는 기본 SQLite와 `STORAGE_TYPE=local`을 계속 사용하지 마세요.

### Docker / 자체 호스팅

```bash
docker run -d -p 3000:3000 \
  -e HOST=0.0.0.0 -e NITRO_HOST=0.0.0.0 \
  -e AUTH_SECRET=your-random-secret \
  -e NUXT_PUBLIC_SITE_URL=https://blog.example.com \
  -e NUXT_PUBLIC_AUTH_BASE_URL=https://blog.example.com \
  -v ./database:/app/database -v ./uploads:/app/public/uploads \
  caomeiyouren/momei
```

데이터베이스, 객체 스토리지, AI, 메일과 예약 작업의 전체 변수는 [배포 가이드](https://docs.momei.app/ko-KR/guide/deploy)와 [환경 및 시스템 설정](https://docs.momei.app/ko-KR/guide/variables)을 참고하세요.

## ✨ 핵심 기능

- **AI 창작 어시스턴트**: 제목 제안, 요약, 태그 지정, Slug, 대표 이미지, 음성 입력과 원클릭 전체 번역으로 아이디어에서 발행까지의 흐름을 지원합니다.
- **네이티브 국제화**: 번역 클러스터 관리, 다국어 라우팅, `hreflang`, 언어 연동 점프를 지원하며 분류와 태그도 다국어를 지원합니다.
- **콘텐츠 워크플로**: Markdown 에디터, 2단 미리보기, 이미지 업로드, 글 고정, 예약 발행과 버전 관리.
- **구독과 배포**: 전역 / 분류 / 태그별 RSS, Atom, JSON Feed, Newsletter, Memos, WechatSync와 원격 저장소 배포.
- **검색과 읽기**: 로컬 전체 검색, `Ctrl+K`, KaTeX, TOC, 몰입형 읽기 모드와 다크 모드.
- **운영과 컴플라이언스**: 관리자 콘텐츠 인사이트, 댓글 심사, CAPTCHA, 법률 약관 템플릿과 다국어 사이트 설정.
- **마이그레이션과 개방형 인터페이스**: Hexo / Hugo / Jekyll / WordPress 가져오기 CLI, 기존 링크 거버넌스, 외부 발행 API와 MCP 서버.
- **명확한 배포 경계**: Vercel, Docker와 자체 호스팅 Node를 지원하며 Cloudflare는 현재 R2, Scheduled Events 등 주변 기능 연동만 권장합니다.

## 🏠 온라인 체험

- **데모 사이트**: [demo.momei.app](https://demo.momei.app/) (관리자 `admin@example.com` / `momei123456`)
- **공식 사이트**: [momei.app](https://momei.app/)
- **문서 사이트**: [docs.momei.app](https://docs.momei.app/ko-KR/)
- **문제 피드백**: [Issues](https://github.com/CaoMeiYouRen/momei/issues) · QQ 그룹 `807530287` · [Discord](https://discord.gg/6bfPevfyr6)

![모메이 블로그 홈](https://oss.cmyr.dev/images/20251221221052130.png)

![모메이 블로그 글 페이지](https://oss.cmyr.dev/images/20251221221240366.png)

## 📚 문서

| 원하는 것 | 진입점 |
| :--- | :--- |
| 먼저 결과 보기 | [기능 소개](https://docs.momei.app/ko-KR/guide/features) · [솔루션 비교](https://docs.momei.app/ko-KR/guide/comparison) · [온라인 데모](https://demo.momei.app/) |
| 배포와 운영 | [빠른 시작](https://docs.momei.app/ko-KR/guide/quick-start) · [배포 가이드](https://docs.momei.app/ko-KR/guide/deploy) · [환경 및 시스템 설정](https://docs.momei.app/ko-KR/guide/variables) |
| 글쓰기와 발행 | [글쓰기와 발행](https://docs.momei.app/guide/authoring) (중국어) · [AI 번역](https://docs.momei.app/guide/ai-translation) (중국어) · [확장 팩](https://docs.momei.app/ko-KR/guide/enhanced-pack) |
| Hexo에서 이전 | [마이그레이션 가이드](https://docs.momei.app/guide/hexo-migration) (중국어) · [CLI README](./packages/cli/README.md) |
| 문제 해결 | [트러블슈팅](https://docs.momei.app/guide/troubleshooting) (중국어) |
| 프로젝트 참여 | [개발 가이드](https://docs.momei.app/ko-KR/guide/development) · [프로젝트 개요](https://docs.momei.app/project/) · [AGENTS.md](./AGENTS.md) |

## 🤝 개발과 기여

기술 스택은 Nuxt 4 / Vue 3 / TypeScript / Nitro이며, 스타일은 SCSS + BEM, 컴포넌트 라이브러리는 caomei-ui입니다. 디렉터리 구조, 빌드 명령과 코드 생성 규칙은 [개발 규범](https://docs.momei.app/ko-KR/standards/development)을 참고하세요.

```bash
pnpm install
pnpm dev
pnpm test
pnpm lint
pnpm typecheck
```

Node.js 26.13.1+ (`.nvmrc` 기준), PNPM. 커밋 전에 [CONTRIBUTING.md](./CONTRIBUTING.md)를 읽어 주세요. AI 에이전트와 인간 개발자는 [AGENTS.md](./AGENTS.md)의 PDTFC+ 흐름을 함께 따르며, AI 협업 진입점은 [AI 협업 개발](https://docs.momei.app/ko-KR/guide/ai-development)을 참고하세요.

## 🔄 Hexo에서 이전

`packages/cli`는 재귀 스캔, Front-matter 파싱, 분류 / 태그 매핑, 이미지 업로드, 이어받기와 dry run을 지원하는 마이그레이션 CLI를 제공합니다.

```bash
cd packages/cli && pnpm install && pnpm build
pnpm start import ./hexo-blog/source/_posts --dry-run --verbose
```

자세한 파라미터와 기존 링크 거버넌스는 [마이그레이션 가이드](https://docs.momei.app/guide/hexo-migration)와 [packages/cli/README.md](./packages/cli/README.md)를 참고하세요.

## 👤 작성자

**CaoMeiYouRen** · [Blog](https://blog.cmyr.ltd/) · [GitHub](https://github.com/CaoMeiYouRen)

## 💰 후원

이 프로젝트가 도움이 되었다면 ⭐️를 남겨 주시거나 [아이파디엔](https://afdian.com/a/CaoMeiYouRen)을 통해 지속적인 유지보수를 후원해 주세요.

<a href="https://afdian.com/@CaoMeiYouRen">
  <img src="https://oss.cmyr.dev/images/202306192324870.png" width="312px" height="78px" alt="아이파디엔에서 후원하기">
</a>

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=CaoMeiYouRen/momei&type=Date)](https://star-history.com/#CaoMeiYouRen/momei&Date)

## 📝 License

Copyright © 2025 [CaoMeiYouRen](https://github.com/CaoMeiYouRen).

- 코드 부분: [MIT](./LICENSE)
- 문서 부분: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ko)

**Logo는 위 라이선스 범위에 포함되지 않으며 이미지 저작권은 프로젝트 소유자가 보유합니다. 상업적 사용 시 Logo를 교체해야 하며, 비상업적 사용은 프로젝트 소유자의 권익을 침해하지 않는 범위에서 허용됩니다.**

---

_This README was generated with ❤️ by [cmyr-template-cli](https://github.com/CaoMeiYouRen/cmyr-template-cli)_
