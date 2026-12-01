# 포켓멍즈 (PocketMungs)

반려인을 위한 **15cm 프리미엄 핸드메이드 강아지 인형** 온라인 스토어 웹 애플리케이션입니다.

## 주요 기능

- **24종 견종 라인업**: 소형견, 중형견, 대형견, 한국 토종견 에디션별 맞춤 SVG 인형 일러스트 및 상세 정보
- **15cm 실물 크기 비교**: 일반 스마트폰(14.7cm)과 15cm 인형 비율을 직관적으로 비교할 수 있는 인터랙티브 가이드
- **검색 · 필터 · 정렬**: 견종명/특징 검색, 카테고리 필터, 인기순·가격순·가나다순 정렬
- **이름표 각인 미리보기**: 상세 모달에서 강아지 이름을 입력하면 인형 목걸이 펜던트에 실시간으로 각인 반영
- **장바구니 및 주문 접수**: 수량 조절, 30,000원 이상 무료배송 계산, 배송 정보 입력 및 주문 확인 영수증 제공

## GitHub Pages 배포 방법 (2가지 중 선택)

### 방법 1: GitHub Actions 자동 배포 (권장)
1. 이 프로젝트를 GitHub 저장소의 `main` 또는 `master` 브랜치에 업로드(푸시)합니다.
2. GitHub 저장소 → **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
3. `.github/workflows/deploy.yml`이 자동으로 빌드 및 배포를 완료합니다.

### 방법 2: 브랜치(`/docs` 폴더)로 바로 게시
이미 정적 빌드 파일이 `/docs` 폴더에 생성되어 있습니다.
1. GitHub 저장소에 전체 파일을 업로드합니다.
2. **Settings → Pages → Build and deployment → Source**에서 **Deploy from a branch**를 선택하고, 브랜치(`main`), 폴더(`/docs`)를 선택한 뒤 **Save**를 누릅니다.
3. 코드를 수정한 경우 아래 명령어로 `/docs` 폴더를 갱신할 수 있습니다.
   ```bash
   npm run build:docs
   ```

## 로컬 실행

```bash
npm install
npm run dev
```
