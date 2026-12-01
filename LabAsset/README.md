# LabAsset

실험실 페이지에서 함께 사용하는 CSS입니다.

- `base.css`: 기본 여백, 글꼴 적용, `.lab-surface` 패널 규칙
- `light.css`: 밝은 테마 기본값과 기존 실험실별 색상·글꼴·패널 변수
- `dark.css`: 어두운 테마 기본값과 기존 계측 화면별 변수
- 각 실험실의 `style.css` 또는 `compare.css`: 배치, 크기, 반응형 규칙, 고유 요소

## 연결

공통 기본 파일, 테마 파일, 개별 파일 순서로 불러옵니다. `/LabAsset/` 경로는 현재 사용자 GitHub Pages 사이트의 루트를 기준으로 합니다.

```html
<html lang="ko" data-lab-theme="light" data-lab="particle-pressure">
  <head>
    <link rel="stylesheet" href="/LabAsset/base.css" />
    <link rel="stylesheet" href="/LabAsset/light.css" />
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <section class="card lab-surface">...</section>
  </body>
</html>
```

기존 페이지의 `data-lab`은 테마 파일 안의 해당 페이지 변수 묶음을 선택합니다. 새 실험실은 `data-lab-theme`만 지정하면 테마 기본값을 사용합니다.

## 어두운 유리 UI

2D·3D 블랙홀과 주기율표는 `/LabAsset/frosted.css`를 개별 스타일보다 먼저 불러옵니다.

- `.lab-glass`는 주요 패널에 14px 흐림을 적용합니다.
- `.lab-glass-label`은 배지와 작은 탐색 버튼에 8px 흐림을 적용합니다.
- `.lab-glass-overlay`는 큰 오버레이에 18px 흐림을 제공합니다.
- `.lab-glass-button`은 반투명 버튼의 기본·hover·선택 상태를 정의합니다.

패널 위치·크기와 조작에 따른 강조는 개별 CSS에서 관리합니다.

기존 유리 표면 18개의 배경·테두리·그림자·흐림은 `frosted.css`의
`data-lab-frosted` 문서별 규칙에서 관리합니다. 기존 투명도와 흐림 수치를
보존하며, `--lab-frosted-filter` 변수를 공통 흐림 규칙에 전달합니다.
공통 파일은 개별 스타일보다 먼저 불러와 모바일 규칙과 강조선이 적용되도록 합니다.

기존 문서의 일반 버튼에 공통 색을 적용하려면 `<html>`에
`data-lab-buttons="light"` 또는 `data-lab-buttons="dark"`를 추가하고
`frosted.css`를 불러옵니다. 전용 색이나 모양이 필요한 컨트롤에는
`data-lab-button="local"`을 지정할 수 있습니다. 선택 상태와 주요 실행
버튼의 색은 각 페이지에서 관리합니다.

## 수정 위치

- 공통 패널의 속성은 `base.css`의 `.lab-surface`에서 수정합니다. 이 클래스를 붙인 요소에만 적용됩니다.
- 테마 기본 색상과 글꼴은 각 테마 파일의 첫 번째 변수 묶음에서 수정합니다.
- 기존 실험실의 모양을 바꾸려면 해당 `data-lab` 변수 묶음을 수정합니다. 기본값보다 우선하므로, 기본값 변경만으로 모든 기존 페이지의 디자인이 바뀌지는 않습니다.
- 페이지마다 다른 배치·너비·높이·모바일 전환은 개별 CSS에서 관리합니다.
- 공통 파일을 쓰는 새 요소에는 `.lab-surface`를 직접 붙입니다. 같은 클래스 이름을 쓴다는 이유로 모든 `.card`나 `.panel`을 일괄 변경하지 않습니다.

현재 밝은 실험실 7개와 어두운 계측 화면 2개에 연결되어 있습니다. 퀴즈는 `Quiz/assets/quiz.css`를 사용합니다.
