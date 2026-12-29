# Horology Lab · 무브먼트 조립 테스터

[테스터 실행](https://p-eclipse.github.io/mechanics/horology-lab/) · [계산 범위와 재개 지점](TESTER.md)

현재 첫 화면은 index.html의 수동 기계식·쿼츠·스프링 드라이브 조립 테스터다. 기존 교육용 모델 5종은 models.html, 진자 실험실은 pendulum.html로 분리했다.

# Horology Lab 개발 재개

기존 손목시계 스튜디오는 models.html에 있다. [WATCHES.md](WATCHES.md)를 먼저 읽는다. 기존 진자 모델은 pendulum.html로 옮겼다.

- dynamics/watches.mjs에 프리셋·운동 모델·조작이 있다. web/watch3d.js는 3D 표현, web/studio.jsx와 web/studio.css는 조작과 화면을 담당한다. studio.js는 생성물이다.
- 아래 설치·빌드 절차를 그대로 사용한다. npm test에 validation/watches.mjs가 포함된다. 로컬 서버를 실행한 뒤 node validation/studio-browser.mjs로 손목시계를, node validation/ui-browser.mjs로 진자 모델을 확인한다.
- 다섯 교육용 모델, 조작, 정비, 비교, 자동 저장까지 구현했다. 다음 정밀화 우선순위는 칼리버별 치수·축 배치 확보, 개별 윤열 및 탈진기 반력 검증, 감기와 발전 회로의 실측 보정이다. 이후 NH36·9015·크로노그래프 등으로 확장한다. 진자 시험과 손목시계 검증을 분리한다.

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
