# 포켓멍즈 (PocketMungs)

반려인을 위한 **15cm 프리미엄 핸드메이드 강아지 인형** 온라인 스토어 웹 애플리케이션입니다.

## GitHub Pages 게시 방법 (3가지 중 편한 방법 1개 선택)

> **참고**: AI Studio 환경에서는 사용자 개인 GitHub 계정으로 직접 푸시할 수 없으므로, 아래 방법 중 하나로 GitHub 저장소에 파일을 올려주시면 바로 게시됩니다.

### 방법 1: 파일 1개(`index.html`)만 올려서 바로 게시 (가장 쉬움)
1. `docs/standalone.html` 파일의 전체 내용을 복사하거나 다운로드합니다.
2. GitHub 새 저장소에 파일 이름을 **`index.html`** 로 저장(업로드)합니다.
3. 저장소 **Settings → Pages → Build and deployment → Source**에서 **Deploy from a branch** 선택 후 브랜치 `main`, 폴더 `/ (root)` 를 저장합니다.

### 방법 2: `/docs` 폴더로 게시
1. 이 프로젝트 전체 파일(또는 `docs` 폴더)을 GitHub 저장소에 업로드합니다.
2. **Settings → Pages → Build and deployment → Source**에서 **Deploy from a branch** → 브랜치 `main`, 폴더 `/docs` 선택 후 **Save**를 누릅니다.

### 방법 3: GitHub Actions 자동 배포
1. 전체 프로젝트를 GitHub 저장소의 `main` 또는 `master` 브랜치에 푸시합니다.
2. **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택하면 `.github/workflows/deploy.yml`이 자동 빌드 및 배포를 진행합니다.

## 로컬 개발 및 재빌드

```bash
npm install
npm run dev         # 개발 서버 실행
npm run build:docs  # docs/ 및 docs/standalone.html 재생성
```
