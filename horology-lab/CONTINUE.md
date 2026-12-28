# HL-G01.2 화면 개발 재개 지점

기준 물리 커밋 49d9fe8, 3D 작업 첫 커밋 0a27d14. 화면 개편과 아래 로컬 검사를 완료했다. 중단 후에는 git status와 git log -2로 로컬 변경과 마지막 커밋을 확인하고 README.md에서 사용 흐름을 읽는다. 이전 물리 검증 수치와 한계는 Assembly-validation.md에 있다.

## 구성

- web/scene.js는 cad/design.mjs의 69개 단면과 재질을 사용한다. 카메라·분해도·단면은 계산에 반영하지 않는다.
- web/view.jsx는 M1 실시간 제어와 M3 기록 재생을 구분한다. web/bench.js가 12초씩 실행한다. web/archive.js가 .hlab을 관리한다. M3 재개 상태는 마지막 완료 지점이다.
- web/lab.css는 패널과 모바일 레이아웃을 정의한다. 생성된 view.js, bench.js, record-worker.js는 직접 편집하지 않는다.
- 물리 엔진은 이번 변경에서 수정하지 않았다. npm run verify는 기존 8일 기록을 검사한다. 장기 실행을 새로 생성하는 절차는 Assembly-validation.md를 참조한다.

## 재현

Node 24 이상과 Chrome 환경에서 이 폴더를 사용한다.

```sh
npm install
npm install --no-save playwright-core
npm run build
npm test
npm run verify
python3 -m http.server 8736 --bind 127.0.0.1
```

별도 터미널에서 같은 폴더로 이동한다.

```sh
node validation/ui-browser.mjs
```

화면을 기록하려면 마지막 명령에 기존 디렉터리 경로를 인자로 추가한다. LAB_URL 환경 변수에 배포 주소를 지정해 같은 검사를 실행할 수도 있다.

## 확인한 범위와 다음 후보

Chrome 소프트웨어 WebGL에서 1 ms 진행, 다음 잠금과 복원, 검색·격리·분해·단면, PNG/STL/GLB·프로젝트 저장과 열기, 300 g 초기화, M3 CSV, 12초 계산 후 다시 열어 24초까지 복원, 1440·1280·1024·390 px 화면을 확인했다. 결과 화면은 results/ui/에 있다.

후속 후보는 실기기 터치·Safari 성능 측정, D06의 자유 설계 편집·체결 순서에 따른 정비, 접촉 사건별 고해상도 재생이다. 현재 분해도는 Z 좌표를 확대하는 관찰 도구다. 실제 체결을 풀거나 공구와 충돌하는 과정은 계산하지 않는다.
