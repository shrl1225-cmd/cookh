# CookLog — 개인용 웹 레시피북

`data/` 폴더에 `.md` 레시피 파일만 추가하면 GitHub Pages로 자동 배포되는 모바일(아이폰 PWA) 웹 레시피북입니다.

## 1. GitHub Pages 무료 배포 방법 (최초 1회)

1. GitHub에서 새 **Public** 저장소 생성 (예: `cooklog`)
2. 이 폴더의 모든 파일을 저장소 `main` 브랜치에 업로드(Push)
3. GitHub 저장소 상단 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 변경
4. 약 1분 뒤 `https://<본인아이디>.github.io/<저장소이름>/` 주소로 자동 배포 완료
5. 아이폰 Safari에서 해당 주소를 열고 **공유 버튼 → 홈 화면에 추가**하면 앱처럼 실행됩니다.

## 2. 새 레시피 추가 방법

`data/` 폴더 안에 `요리이름.md` 파일을 추가하고 커밋하면 약 30초 뒤 사이트에 자동 반영됩니다. (코드는 수정할 필요 없습니다.)

```markdown
# 소갈비 브레이징
@양식 @메인 @오븐
@오븐: 160°C · 컨벡션 · 예열 20분

[썰기] 큐브 · 5cm
- 소갈비 600g

[드라이 브라이닝] 12시간 · 냉장 개방(식힘망)
- 소금 9g (1.5%)
- 설탕 3g (0.5%)

[시어링] 강불 · 겉면 갈색 · 4분
- 올리브오일 20g
```

## 3. 로컬 테스트 (선택)

```bash
npm install
npm run dev
```
