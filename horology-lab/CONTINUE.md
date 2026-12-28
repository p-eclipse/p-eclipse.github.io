# HL-G01.2 화면 개발 인수인계

기준 커밋 49d9fe8. 물리 엔진과 CAD 원본은 유지한다. web/scene.js가 cad/design.mjs를 읽고 web/view.jsx에서 M1 상태 또는 M3 Worker가 보낸 프레임을 표시한다. 빌드 대상은 view.js, bench.js, record-worker.js다. 편집은 web/ 소스에서 한다.

- 완료한 작업은 CAD 69개 부품 연결, 부품 선택과 보기 도구, M1 스텝·기록 분기, M3 재생, 모바일 패널이다.
- 다음 작업은 Chrome 상호작용 회귀 시험, README 갱신, Pages 배포 확인이다.
- Node 24 이상에서 npm install 후 npm run build, npm test, npm run verify 순으로 실행한다. 로컬 확인은 python3 -m http.server 8736 --bind 127.0.0.1 로 한다.
- 중단 후 git status와 git log -1로 변경을 확인한다. 이전 물리 검증 수치와 한계는 Assembly-validation.md에 있다.
