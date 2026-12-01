# 포켓멍즈 (PocketMungs)

반려인을 위한 **15cm 프리미엄 핸드메이드 강아지 인형** 온라인 스토어 웹 애플리케이션입니다.

## 주요 기능

- **24종 견종 라인업**: 소형견, 중형견, 대형견, 한국 토종견 에디션별 맞춤 SVG 인형 일러스트 및 상세 정보
- **15cm 실물 크기 비교**: 일반 스마트폰(14.7cm)과 15cm 인형 비율을 직관적으로 비교할 수 있는 인터랙티브 가이드
- **검색 · 필터 · 정렬**: 견종명/특징 검색, 카테고리 필터, 인기순·가격순·가나다순 정렬
- **이름표 각인 미리보기**: 상세 모달에서 강아지 이름을 입력하면 인형 목걸이 펜던트에 실시간으로 각인 반영
- **장바구니 및 주문 접수**: 수량 조절, 30,000원 이상 무료배송 계산, 배송 정보 입력 및 주문 확인 영수증 제공

## GitHub Pages 배포 방법

이 저장소에는 `.github/workflows/deploy.yml` 자동 배포 워크플로우가 포함되어 있습니다.

1. GitHub에 새 저장소(Repository)를 생성하고 코드를 `main` 브랜치에 푸시합니다.
   ```bash
   git init
   git add .
   git commit -m "Initial commit: PocketMungs storefront"
   git branch -M main
   git remote add origin https://github.com/<사용자명>/<저장소명>.git
   git push -u origin main
   ```
2. GitHub 저장소의 **Settings → Pages** 메뉴로 이동합니다.
3. **Build and deployment → Source** 항목에서 **GitHub Actions**를 선택합니다.
4. `main` 브랜치에 푸시되면 자동으로 빌드(`npm run lint && npm run build`) 후 `https://<사용자명>.github.io/<저장소명>/` 주소로 배포됩니다.

## 로컬 실행

```bash
npm install
npm run dev
```
