import { historyBySymbol, historySources } from "./history.js";
import * as THREE from "three";

const app = document.querySelector("#app");
const info = document.querySelector("#info");
const hud = document.querySelector("#hud");
const hudToggleButton = document.querySelector("#hudToggle");
const backToTableButton = document.querySelector("#backToTable");
const prevElementButton = document.querySelector("#prevElement");
const nextElementButton = document.querySelector("#nextElement");
const metricButtons = [...document.querySelectorAll(".metric")];
const WORLD_UP = new THREE.Vector3(0, 1, 0);

const elementSource = `1,H,수소,1,1,0,2.20;2,He,헬륨,18,1,2,;3,Li,리튬,1,2,4,0.98;4,Be,베릴륨,2,2,5,1.57;5,B,붕소,13,2,6,2.04;6,C,탄소,14,2,6,2.55;7,N,질소,15,2,7,3.04;8,O,산소,16,2,8,3.44;9,F,플루오린,17,2,10,3.98;10,Ne,네온,18,2,10,;11,Na,나트륨,1,3,12,0.93;12,Mg,마그네슘,2,3,12,1.31;13,Al,알루미늄,13,3,14,1.61;14,Si,규소,14,3,14,1.90;15,P,인,15,3,16,2.19;16,S,황,16,3,16,2.58;17,Cl,염소,17,3,18,3.16;18,Ar,아르곤,18,3,22,;19,K,칼륨,1,4,20,0.82;20,Ca,칼슘,2,4,20,1.00;21,Sc,스칸듐,3,4,24,1.36;22,Ti,타이타늄,4,4,26,1.54;23,V,바나듐,5,4,28,1.63;24,Cr,크로뮴,6,4,28,1.66;25,Mn,망가니즈,7,4,30,1.55;26,Fe,철,8,4,30,1.83;27,Co,코발트,9,4,32,1.88;28,Ni,니켈,10,4,30,1.91;29,Cu,구리,11,4,34,1.90;30,Zn,아연,12,4,34,1.65;31,Ga,갈륨,13,4,38,1.81;32,Ge,저마늄,14,4,42,2.01;33,As,비소,15,4,42,2.18;34,Se,셀레늄,16,4,46,2.55;35,Br,브로민,17,4,44,2.96;36,Kr,크립톤,18,4,48,3.00;37,Rb,루비듐,1,5,48,0.82;38,Sr,스트론튬,2,5,50,0.95;39,Y,이트륨,3,5,50,1.22;40,Zr,지르코늄,4,5,50,1.33;41,Nb,나이오븀,5,5,52,1.60;42,Mo,몰리브데넘,6,5,56,2.16;43,Tc,테크네튬,7,5,55,1.90;44,Ru,루테늄,8,5,58,2.20;45,Rh,로듐,9,5,58,2.28;46,Pd,팔라듐,10,5,60,2.20;47,Ag,은,11,5,60,1.93;48,Cd,카드뮴,12,5,66,1.69;49,In,인듐,13,5,66,1.78;50,Sn,주석,14,5,70,1.96;51,Sb,안티모니,15,5,70,2.05;52,Te,텔루륨,16,5,78,2.10;53,I,아이오딘,17,5,74,2.66;54,Xe,제논,18,5,78,2.60;55,Cs,세슘,1,6,78,0.79;56,Ba,바륨,2,6,82,0.89;72,Hf,하프늄,4,6,108,1.30;73,Ta,탄탈럼,5,6,108,1.50;74,W,텅스텐,6,6,110,2.36;75,Re,레늄,7,6,112,1.90;76,Os,오스뮴,8,6,116,2.20;77,Ir,이리듐,9,6,116,2.20;78,Pt,백금,10,6,117,2.28;79,Au,금,11,6,118,2.54;80,Hg,수은,12,6,122,2.00;81,Tl,탈륨,13,6,124,1.62;82,Pb,납,14,6,126,2.33;83,Bi,비스무트,15,6,126,2.02;84,Po,폴로늄,16,6,125,2.00;85,At,아스타틴,17,6,125,2.20;86,Rn,라돈,18,6,136,;87,Fr,프랑슘,1,7,136,0.70;88,Ra,라듐,2,7,138,0.90;104,Rf,러더포듐,4,7,163,;105,Db,더브늄,5,7,163,;106,Sg,시보귬,6,7,165,;107,Bh,보륨,7,7,163,;108,Hs,하슘,8,7,169,;109,Mt,마이트너륨,9,7,169,;110,Ds,다름슈타튬,10,7,171,;111,Rg,뢴트게늄,11,7,171,;112,Cn,코페르니슘,12,7,173,;113,Nh,니호늄,13,7,173,;114,Fl,플레로븀,14,7,175,;115,Mc,모스코븀,15,7,175,;116,Lv,리버모륨,16,7,177,;117,Ts,테네신,17,7,177,;118,Og,오가네손,18,7,176,;57,La,란타넘,4,8,82,1.10;58,Ce,세륨,5,8,82,1.12;59,Pr,프라세오디뮴,6,8,82,1.13;60,Nd,네오디뮴,7,8,82,1.14;61,Pm,프로메튬,8,8,84,1.13;62,Sm,사마륨,9,8,90,1.17;63,Eu,유로퓸,10,8,90,1.20;64,Gd,가돌리늄,11,8,94,1.20;65,Tb,터븀,12,8,94,1.20;66,Dy,디스프로슘,13,8,98,1.22;67,Ho,홀뮴,14,8,98,1.23;68,Er,어븀,15,8,98,1.24;69,Tm,툴륨,16,8,100,1.25;70,Yb,이터븀,17,8,104,1.10;71,Lu,루테튬,18,8,104,1.27;89,Ac,악티늄,4,9,138,1.10;90,Th,토륨,5,9,142,1.30;91,Pa,프로트악티늄,6,9,140,1.50;92,U,우라늄,7,9,146,1.38;93,Np,넵투늄,8,9,144,1.36;94,Pu,플루토늄,9,9,150,1.28;95,Am,아메리슘,10,9,148,1.30;96,Cm,퀴륨,11,9,151,1.30;97,Bk,버클륨,12,9,150,1.30;98,Cf,캘리포늄,13,9,153,1.30;99,Es,아인슈타이늄,14,9,153,1.30;100,Fm,페르뮴,15,9,157,1.30;101,Md,멘델레븀,16,9,157,1.30;102,No,노벨륨,17,9,157,1.30;103,Lr,로렌슘,18,9,163,1.30`;

const elements = elementSource.split(";").map(row => {
  const [Z, s, n, g, p, N, en] = row.split(",");
  return { Z: Number(Z), s, n, g: Number(g), p: Number(p), N: Number(N), en: en === "" ? null : Number(en) };
});

const categoryLabels = { alkali:"알칼리 금속", alkaline:"알칼리 토금속", transition:"전이 금속", post:"전이후 금속", metalloid:"준금속", nonmetal:"비금속", halogen:"할로젠", noble:"비활성 기체", lanthanide:"란타넘족", actinide:"악티늄족" };
const palette = { alkali:0xff6b6b, alkaline:0xffa94d, transition:0x4dabf7, post:0xadb5bd, metalloid:0xf2c94c, nonmetal:0x69db7c, halogen:0x9775fa, noble:0x66d9e8, lanthanide:0xf783ac, actinide:0xb197fc };
const elementsByZ = [...elements].sort((a,b) => a.Z - b.Z);
const ABSOLUTE_NUCLEON_SCALE_MAX = elementsByZ.at(-1).Z + elementsByZ.at(-1).N;
const curationBySymbol = {
  H: "가장 흔한 수소 원자의 핵에는 양성자 하나만 있고 중성자는 없습니다. 태양 중심에서는 여러 단계를 거쳐 수소 원자핵 네 개가 헬륨 원자핵 하나로 합쳐집니다. 이때 줄어든 질량이 태양이 내는 에너지의 원천입니다.",
  He: "헬륨은 지구에서 분리되기 전에 태양빛의 노란 스펙트럼선으로 먼저 알려졌습니다. 대기압에서 액체 헬륨은 약 −269°C에 끓습니다. 이처럼 낮은 온도에서도 액체로 존재할 수 있어 초전도 자석을 식히는 데 쓰입니다.",
  Li: "리튬은 금속 중 가장 가볍고 원자 하나가 전자 하나를 쉽게 내놓습니다. 리튬 이온 전지가 방전될 때 리튬 이온은 전해질을 지나고 전자는 외부 회로를 따라 이동합니다. 이 전자의 흐름으로 기기가 작동합니다.",
  Be: "베릴륨은 가벼우면서도 잘 휘지 않고 극저온에서 치수가 안정적입니다. 제임스 웹 우주망원경은 이 금속으로 육각형 주거울 18개를 만들고, 적외선을 잘 반사하도록 표면에 금을 얇게 입혔습니다.",
  B: "붕소는 유리의 원자들이 연결되는 방식을 바꿉니다. 산화 붕소를 넣은 붕규산 유리는 보통 유리보다 온도에 따른 팽창과 수축이 작아, 뜨거운 액체를 담는 실험용 플라스크에 잘 맞습니다.",
  C: "연필심의 흑연과 다이아몬드는 모두 탄소로 이루어집니다. 흑연에서는 탄소가 이웃 셋과 결합해 쉽게 미끄러지는 층을 만듭니다. 다이아몬드에서는 이웃 넷과 입체적으로 연결돼 결정 전체가 단단합니다.",
  N: "공기의 약 78%를 차지하는 질소 분자는 두 원자가 강한 삼중 결합으로 묶여 있습니다. 대부분의 식물은 이 질소를 바로 쓰지 못합니다. 콩과식물은 뿌리혹 속 세균이 질소를 암모니아로 바꿔 준 덕분에 단백질을 만들 수 있습니다.",
  O: "우리가 숨 쉬는 산소는 원자 두 개가 짝을 이룬 O₂입니다. 세 개가 모이면 자외선을 잘 흡수하는 오존 O₃가 됩니다. 성층권의 오존층이 태양의 강한 자외선으로부터 지표 생물을 보호하는 이유입니다.",
  F: "플루오린은 결합한 원자 사이에서 전자를 끌어당기는 힘이 가장 큽니다. 탄소와 맺는 결합도 매우 강합니다. 프라이팬 코팅에 쓰이는 테플론에서는 플루오린 원자들이 탄소 사슬을 둘러싸 다른 물질과의 반응을 막아 줍니다.",
  Ne: "순수한 네온을 채운 방전관은 붉은 주황빛을 냅니다. 전자와 충돌해 에너지를 얻은 네온 원자가 낮은 에너지 상태로 돌아오면서 특정 파장의 빛을 내기 때문입니다. 파란색 간판에는 다른 기체나 형광체도 쓰입니다.",
  Na: "소량의 나트륨만 있어도 불꽃은 선명한 노란색을 띱니다. 이 빛을 분광기로 자세히 나누면 약 589nm 부근에 두 줄이 보입니다. 나트륨 원자 안의 전자가 출발하는 두 에너지 준위가 아주 조금 다르기 때문입니다.",
  Mg: "식물의 엽록소 분자 한가운데에는 마그네슘 이온이 자리합니다. 주변의 질소 원자 네 개가 이 이온을 붙잡고 있습니다. 마그네슘이 부족한 식물은 엽록소가 줄어 잎맥 사이부터 노랗게 변하기도 합니다.",
  Al: "알루미늄은 산소와 쉽게 반응하는데도 창틀이나 캔으로 오래 버팁니다. 공기에 닿자마자 표면에 치밀한 산화 알루미늄 막이 생겨 안쪽 금속을 보호합니다. 얕은 흠집이 나도 공기 중에서 막이 다시 생깁니다.",
  Si: "규소 결정에서는 원자마다 이웃 넷과 전자를 공유합니다. 일부 자리에 전자가 하나 더 많은 인을 넣으면 움직일 전자가 늘고, 하나 적은 붕소를 넣으면 전자가 비어 있는 자리인 정공이 늘어납니다. 이 차이를 이용해 반도체 소자를 만듭니다.",
  P: "인은 세포 안에서 인산기 형태로 여러 분자를 연결합니다. DNA에서는 인산기가 당과 번갈아 이어져 긴 가닥의 뼈대를 이룹니다. ATP에서는 끝의 인산기가 다른 분자로 옮겨 가면서 세포의 여러 반응을 돕습니다.",
  S: "노란 황 결정에는 황 원자 여덟 개가 왕관처럼 연결된 고리가 많습니다. 고무를 황과 함께 가열하면 황이 고분자 사슬 사이에 다리를 놓습니다. 덕분에 타이어 고무는 힘을 받고 변형된 뒤에도 제 모양을 잘 되찾습니다.",
  Cl: "염소 원자에는 양성자가 17개 있습니다. 자연계에서 흔한 염소-35와 염소-37은 중성자가 두 개 차이 납니다. 가벼운 쪽이 약 세 배 많아서 평균 원자량은 두 질량수의 중간인 36보다 작은 약 35.45입니다.",
  Ar: "공기의 약 1%는 아르곤입니다. 가장 바깥 전자껍질이 채워져 있어 다른 원소와 좀처럼 반응하지 않습니다. 용접할 때 녹은 금속 주변에 아르곤을 흘려 주면 공기 중 산소가 금속과 반응하는 것을 줄일 수 있습니다.",
  K: "세포 안에는 바깥보다 칼륨 이온이 훨씬 많습니다. 신경세포가 신호를 보낸 뒤 칼륨 통로가 열리면 양전하를 띤 칼륨 이온이 밖으로 빠져나갑니다. 이 과정에서 세포 안쪽의 전압이 다시 낮아집니다.",
  Ca: "뼈와 치아의 단단함은 칼슘과 인산이 들어 있는 미세한 결정에서 나옵니다. 근육에서는 칼슘 이온이 신호 역할을 합니다. 근육세포 안에 저장된 칼슘 이온이 풀려나면 수축에 필요한 단백질들이 서로 맞물릴 수 있습니다.",
  Sc: "스칸듐을 알루미늄에 조금 넣으면 두 금속이 결합한 미세한 결정이 생깁니다. 이 입자들은 금속이 변형될 때 결정 내부의 결함이 이동하는 것을 방해합니다. 가벼운 자전거 프레임에 이런 합금이 쓰입니다.",
  Ti: "타이타늄은 강철보다 가벼우면서 표면에 산화막이 잘 생겨 바닷물 속에서도 부식에 강합니다. 흰색 페인트에는 이 금속의 산화물인 이산화 타이타늄이 들어갑니다. 미세한 입자가 가시광선을 잘 흩뜨려 밑색을 가려 줍니다.",
  V: "바나듐 이온은 전자를 몇 개 잃었는지에 따라 용액에서 보라색, 녹색, 파란색, 노란색을 띱니다. 바나듐 흐름 전지는 양쪽 탱크에 서로 다른 산화 상태의 바나듐 용액을 담아 전기를 저장합니다.",
  Cr: "스테인리스강의 표면에는 크로뮴이 산소와 반응해 만든 얇은 보호막이 있습니다. 보석 속에서는 색을 내기도 합니다. 산화 알루미늄 결정에서 알루미늄 일부를 크로뮴 이온이 대신하면 붉은 루비가 됩니다.",
  Mn: "식물이 빛을 받아 물을 분해하는 곳에는 망가니즈 원자 네 개와 칼슘 원자 하나가 모여 있습니다. 이 구조는 빛을 받을 때마다 전자를 하나씩 뽑아내는 과정을 거쳐 물 두 분자에서 산소 한 분자를 만들어 냅니다.",
  Fe: "적혈구 속 헤모글로빈 한 분자에는 철 이온이 네 개 들어 있습니다. 각 철 이온에는 산소 분자 하나가 붙었다 떨어질 수 있습니다. 덕분에 적혈구는 산소가 풍부한 폐에서 산소를 싣고 산소가 부족한 조직에서 내려놓습니다.",
  Co: "비타민 B₁₂의 다른 이름인 코발라민은 분자 중심의 코발트에서 왔습니다. 일부 효소는 이 비타민 속 코발트와 탄소 사이의 결합을 끊었다가 다시 만들면서 분자 안의 원자 배열을 바꿉니다.",
  Ni: "니켈은 상온에서 철처럼 자석에 강하게 끌리는 몇 안 되는 금속입니다. 다른 금속과 섞으면 열에 따른 팽창도 조절할 수 있습니다. 니켈이 약 36% 든 철 합금 인바는 온도가 변해도 길이가 거의 달라지지 않아 정밀 기기에 쓰입니다.",
  Cu: "구리는 전기가 잘 통하고 가는 선으로 길게 뽑아도 쉽게 끊어지지 않아 전선에 알맞습니다. 구리 지붕이 오랜 세월 뒤 청록색으로 변하는 것은 공기와 빗물에 노출된 표면에 여러 구리 화합물이 쌓이기 때문입니다.",
  Zn: "철판에 입힌 아연은 흠집이 나서 철이 드러나도 보호 효과를 냅니다. 물기가 있을 때 철보다 아연이 먼저 전자를 내놓고 녹아들기 때문입니다. 이렇게 아연이 대신 부식되는 원리를 선박의 강철 선체에도 이용합니다.",
  Ga: "갈륨은 약 29.8°C에서 녹아 따뜻한 방에서도 액체가 될 수 있는 금속입니다. 질소와 결합한 질화 갈륨은 전자가 에너지를 잃을 때 짧은 파장의 빛을 낼 수 있어 청색 LED 개발의 바탕이 됐습니다.",
  Ge: "저마늄은 가시광선에는 불투명하지만 열화상 카메라가 감지하는 적외선은 잘 통과시킵니다. 그래서 검게 보이는 저마늄 렌즈로도 어두운 밤에 물체가 내는 열복사를 모아 영상을 만들 수 있습니다.",
  As: "비소는 갈륨과 일대일로 결합해 비소화 갈륨이라는 반도체를 만듭니다. 이 결정에서는 전자가 높은 에너지 상태에서 낮은 상태로 이동할 때 빛을 효율적으로 내므로 적외선 LED와 레이저에 쓰입니다.",
  Se: "셀레늄은 빛을 받으면 전기가 더 잘 흐르는 광전도성을 보입니다. 초기 복사기는 전하를 띤 셀레늄 표면에 문서의 상을 비췄습니다. 밝은 부분에서 전하가 빠져나가면 남은 전하의 분포를 따라 토너가 붙습니다.",
  Br: "브로민은 상온에서 액체인 유일한 비금속 원소입니다. 붉은 갈색의 액체 속에는 원자 두 개가 짝을 이룬 Br₂ 분자가 있습니다. 바닷물에서는 전자를 하나 더 얻은 무색의 브로민화 이온으로 존재합니다.",
  Kr: "크립톤은 한때 길이의 기준이었습니다. 1960년부터 1983년까지 1미터는 크립톤-86 원자가 내는 주황빛에 가까운 붉은빛의 진공 파장을 기준으로 정했습니다. 같은 동위원소라면 어디서든 같은 파장을 재현할 수 있기 때문입니다.",
  Rb: "루비듐이라는 이름은 짙은 빨강을 뜻하는 라틴어에서 왔습니다. 발견자들은 광물 시료의 불꽃을 분광기로 살피다가 짙은 붉은 선 두 개를 발견했습니다. 오늘날에는 루비듐-87의 일정한 전이 주파수를 원자시계에 이용합니다.",
  Sr: "스트론튬은 칼슘과 화학적 성질이 비슷해 치아가 만들어질 때 함께 들어갑니다. 지역의 암석에 따라 달라지는 스트론튬 동위원소 비율이 음식과 물을 거쳐 치아에 남습니다. 고고학자는 이 비율로 사람이 어린 시절을 보낸 지역을 추정합니다.",
  Y: "이트륨은 스웨덴의 작은 마을 이테르뷔에서 이름을 얻었습니다. 이트륨과 알루미늄이 들어 있는 석류석 결정에 세륨을 조금 넣으면 청색광 일부를 노란빛으로 바꿉니다. 두 빛이 섞이면 흰색으로 보입니다.",
  Zr: "지르코늄이 들어 있는 광물 지르콘은 결정이 자랄 때 우라늄은 받아들이지만 납은 거의 받아들이지 않습니다. 그래서 결정 속에 나중에 생긴 납과 남은 우라늄의 비율을 재면 결정이 만들어진 시기를 알아낼 수 있습니다.",
  Nb: "나이오븀은 약 9.2K 아래에서 전기 저항이 사라지는 초전도체입니다. 입자 가속기에서는 이 금속으로 속이 빈 공진기를 만듭니다. 극저온으로 식히면 입자를 가속하는 전기장을 유지할 때 열로 잃는 에너지가 줄어듭니다.",
  Mo: "몰리브데넘은 콩과식물의 뿌리혹 속 세균이 질소를 이용하는 데 한몫합니다. 대표적인 질소 고정 효소에는 몰리브데넘과 철, 황이 모인 구조가 있습니다. 이곳에서 질소 분자가 전자와 수소 이온을 받아 암모니아로 바뀝니다.",
  Tc: "테크네튬은 안정 동위원소가 없는 원소 중 원자번호가 가장 작습니다. 일부 늙은 별의 대기에서 테크네튬의 흡수선이 발견됐습니다. 별의 나이에 비해 수명이 짧은 이 원소가 보인다는 것은 별 안에서 새로 만들어져 표면으로 올라왔다는 단서입니다.",
  Ru: "루테늄을 중심에 둔 촉매 중에는 탄소 이중 결합의 짝을 바꾸는 것이 있습니다. 두 분자가 서로 일부를 맞바꾸거나 한 분자의 양 끝이 이어져 고리가 됩니다. 화학자들은 이런 반응으로 복잡한 유기 분자를 만듭니다.",
  Rh: "로듐은 자동차 배기가스 정화 장치에서 질소 산화물을 줄이는 촉매로 쓰입니다. 로듐 표면에서 일산화 질소의 질소와 산소가 갈라지고, 남은 질소 원자들이 둘씩 결합해 질소 기체로 빠져나갑니다.",
  Pd: "팔라듐 표면에 닿은 수소 분자는 원자 두 개로 갈라질 수 있습니다. 이 원자들은 금속 결정의 빈틈을 따라 이동한 뒤 반대편에서 다시 분자가 됩니다. 얇은 팔라듐 합금 막으로 혼합 기체에서 수소를 골라내는 원리입니다.",
  Ag: "은은 상온에서 순수한 금속 중 전기가 가장 잘 통합니다. 빛도 잘 반사해 거울 뒷면의 얇은 막으로 쓰입니다. 은 장신구가 거뭇해지는 것은 공기 중의 미량 황 화합물과 반응해 검은 황화 은이 생기기 때문입니다.",
  Cd: "카드뮴과 셀레늄으로 만든 아주 작은 반도체 결정은 크기에 따라 다른 색의 빛을 냅니다. 결정이 작을수록 전자가 움직일 공간이 좁아져 에너지 준위 사이가 벌어집니다. 그래서 작은 양자점일수록 더 짧은 파장의 빛을 냅니다.",
  In: "인듐은 손톱으로도 자국을 낼 수 있을 만큼 무른 금속입니다. 산화 인듐에 주석을 섞어 얇게 입힌 막은 가시광선을 통과시키면서 전기도 전합니다. 터치스크린에서 화면을 가리지 않고 손가락의 위치를 감지하는 전극으로 쓰입니다.",
  Sn: "주석은 같은 원소라도 온도에 따라 안정한 결정 구조가 달라집니다. 약 13.2°C 아래에서는 금속성인 흰주석보다 회색주석이 더 안정합니다. 이 변화가 천천히 진행되면 부피가 늘면서 주석 물체가 부스러질 수 있습니다.",
  Sb: "안티모니의 기호 Sb는 광물 휘안석을 가리키던 라틴어 스티비움에서 왔습니다. 휘안석은 안티모니와 황이 결합한 광물로 길쭉한 결정이 자랍니다. 금속 안티모니는 무른 납에 소량 섞어 합금을 단단하게 만드는 데 쓰입니다.",
  Te: "텔루륨과 비스무트가 결합한 반도체는 온도 차를 전압으로 바꿀 수 있습니다. 반대로 전류를 흘리면 한쪽에서 열을 흡수해 다른 쪽으로 옮깁니다. 소형 전자 냉각 장치가 압축기 없이도 작동하는 원리입니다.",
  I: "아이오딘의 어두운 결정에서는 보라색 증기가 생깁니다. 이름도 보랏빛을 뜻하는 그리스어에서 왔습니다. 녹말과 만나면 전혀 다른 색이 나타납니다. 여러 아이오딘 원자가 이어진 이온이 녹말의 나선 안에 들어가 짙은 청남색을 냅니다.",
  Xe: "제논은 한때 다른 원소와 결합하지 않는다고 여겨졌습니다. 1962년 닐 바틀릿은 산소 분자에서 전자를 빼앗을 수 있는 물질이라면 제논과도 반응할 수 있다고 생각했습니다. 실험에 성공하면서 비활성 기체의 화학이 새롭게 열렸습니다.",
  Cs: "세슘-133 원자의 바닥상태는 원자핵과 전자의 자기적 상호작용 때문에 에너지가 조금 다른 두 상태로 나뉩니다. 두 상태 사이의 전이에 해당하는 전자기파가 정확히 9,192,631,770번 진동하는 시간이 1초입니다.",
  Ba: "바륨이 들어 있는 중정석은 크기에 비해 묵직한 광물입니다. 주성분인 황산 바륨은 물에 거의 녹지 않고 밀도가 높습니다. 지층을 뚫을 때 순환시키는 액체에 이 가루를 섞으면 액체 기둥이 더 큰 압력을 냅니다.",
  La: "란타넘의 이름은 숨어 있다는 뜻의 그리스어에서 왔습니다. 세륨 화합물에 섞여 있어 처음에는 구별하기 어려웠기 때문입니다. 산화 란타넘을 넣은 광학 유리는 빛을 크게 굴절시켜 카메라 렌즈 설계에 쓰입니다.",
  Ce: "세륨은 전자를 하나 주고받으며 주로 +3과 +4 상태를 오갑니다. 덕분에 산화 세륨은 주변의 산소가 풍부하면 산소를 받아들이고 부족하면 내놓습니다. 자동차 촉매 장치에서는 이 성질로 배기가스 속 산소 농도 변화를 완화합니다.",
  Pr: "프라세오디뮴은 녹색 쌍둥이라는 뜻의 이름을 가졌습니다. 한 원소로 여겼던 디디뮴을 분리해 보니 녹색 염을 만드는 프라세오디뮴과 또 다른 원소인 네오디뮴이 나왔습니다. 두 원소의 빛 흡수 패턴이 중요한 구별 단서였습니다.",
  Nd: "네오디뮴과 철, 붕소로 만든 결정은 자화되기 쉬운 방향이 뚜렷합니다. 작은 결정들의 방향을 맞춰 만든 자석은 강한 자기장을 오래 유지합니다. 작은 이어폰 안에서도 코일을 움직여 진동판을 울릴 수 있는 비결입니다.",
  Pm: "프로메튬은 란타넘족 가운데 유일하게 안정 동위원소가 없습니다. 양옆의 네오디뮴과 사마륨은 광물에서 쉽게 찾을 수 있지만 프로메튬은 생겨도 계속 붕괴합니다. 원소의 존재는 1945년 핵분열 생성물을 분석하면서 확인됐습니다.",
  Sm: "사마륨과 코발트로 만든 영구 자석은 뜨거워져도 자성을 비교적 잘 유지합니다. 자석 안에서 자화 방향을 바꾸려면 큰 에너지가 필요하기 때문입니다. 높은 온도에서 작동하는 모터와 센서에 이 자석이 쓰입니다.",
  Eu: "유로퓸 이온은 주변 결정과 전하 상태에 따라 서로 다른 빛을 냅니다. 전자를 세 개 잃은 이온은 선명한 빨간빛을 내는 형광체에 쓰입니다. 두 개 잃은 이온은 주변 원자 배열에 따라 파란빛부터 붉은빛까지 낼 수 있습니다.",
  Gd: "가돌리늄 이온에는 짝을 이루지 않은 전자가 일곱 개나 있어 자기장에 강하게 반응합니다. MRI 조영제에 들어 있는 가돌리늄 착물은 주변 물속 수소 원자핵이 자기장 방향으로 다시 정렬되는 시간을 줄여 영상의 밝기 차이를 만듭니다.",
  Tb: "터븀 이온은 자외선으로 받은 에너지를 선명한 초록빛으로 내놓을 수 있습니다. 형광등 안쪽에 바른 형광체 중에는 이 성질을 이용하는 것이 있습니다. 빨강과 파랑을 내는 형광체와 조합하면 흰빛이 됩니다.",
  Dy: "디스프로슘은 네오디뮴 자석이 높은 온도에서 자성을 잃는 것을 줄여 줍니다. 특히 자석을 이루는 작은 결정의 가장자리에 집중시키면 자화 방향이 뒤집히기 시작하는 곳을 적은 양으로 보강할 수 있습니다.",
  Ho: "홀뮴 이온을 넣은 결정으로 만든 레이저는 파장 약 2.1μm의 적외선을 냅니다. 물은 이 파장의 빛을 잘 흡수합니다. 그래서 물이 많은 물질에 이 빛을 비추면 에너지가 표면 가까이에 집중됩니다.",
  Er: "어븀 이온은 광통신에 쓰이는 파장 약 1.55μm의 빛을 증폭합니다. 다른 파장의 빛으로 미리 에너지를 공급해 두면 지나가는 통신 신호와 같은 빛을 더 내놓습니다. 해저 케이블에서 약해진 신호를 다시 키우는 원리입니다.",
  Tm: "툴륨의 이름은 고대 유럽 사람들이 북쪽 끝의 땅이라 부르던 툴레에서 왔습니다. 툴륨 이온을 넣은 광섬유에서는 한 이온이 흡수한 에너지를 이웃 이온과 나눠 두 이온이 각각 적외선을 내기도 합니다.",
  Yb: "이터븀 원자를 레이저 빛이 만든 격자에 가두면 원자의 움직임 때문에 생기는 측정 오차를 줄일 수 있습니다. 광시계는 이렇게 붙잡은 원자가 매우 정밀하게 정해진 주파수의 빛에 반응하는 성질로 시간을 잽니다.",
  Lu: "루테튬이 들어 있는 고밀도 결정은 감마선을 흡수해 짧은 빛의 섬광으로 바꿀 수 있습니다. 양전자 방출 단층 촬영기에서는 이런 결정을 고리 모양으로 배열해 서로 반대 방향으로 날아온 감마선 한 쌍을 감지합니다.",
  Hf: "하프늄은 지르코늄과 원자 크기가 거의 같아 같은 광물에 섞여 나옵니다. 앞선 란타넘족을 지나며 원자 크기가 조금씩 줄어든 결과입니다. 하프늄의 산화물은 얇은 막으로도 전류 누설을 줄일 수 있어 반도체 소자에 쓰입니다.",
  Ta: "탄탈럼 표면에는 전기가 잘 통하지 않는 산화막이 생깁니다. 탄탈럼 가루를 구워 미세한 구멍이 많은 전극을 만들면 안쪽까지 이 막이 덮입니다. 좁은 부피에 넓은 표면을 확보할 수 있어 작은 축전기에 많은 전하를 저장할 수 있습니다.",
  W: "텅스텐은 약 3,422°C에서 녹아 순수한 금속 중 녹는점이 가장 높습니다. 백열전구의 가느다란 필라멘트가 밝은 빛을 낼 정도로 뜨거워져도 견디는 이유입니다. 기호 W는 또 다른 이름인 볼프람에서 왔습니다.",
  Re: "레늄은 지각에 매우 드물게 흩어져 있어 몰리브데넘 광석을 처리할 때 부산물로 얻습니다. 니켈 합금에 조금 넣으면 높은 온도에서 원자들이 이동하기 어려워집니다. 터빈 날개가 오랜 시간 힘을 받아도 서서히 휘는 현상을 줄여 줍니다.",
  Os: "오스뮴은 밀도가 약 22.6g/cm³로, 한 변이 1cm인 정육면체 하나가 약 23g이나 됩니다. 원자 하나가 무거운 데다 결정 안에서 이웃한 원자 사이의 거리도 짧아 작은 부피에 많은 질량이 들어갑니다.",
  Ir: "이리듐은 지각보다 일부 운석에 훨씬 풍부합니다. 약 6,600만 년 전 쌓인 얇은 지층에서 세계 여러 지역에 걸쳐 이리듐이 유난히 많이 발견됐습니다. 이는 공룡 대멸종 시기에 거대한 천체가 충돌했다는 중요한 증거가 됐습니다.",
  Pt: "백금 표면에는 수소 분자가 달라붙어 원자 두 개로 갈라질 수 있습니다. 수소 연료전지의 전극에서는 백금이 수소를 양성자와 전자로 나누는 반응을 돕습니다. 미세한 입자로 만들면 같은 양으로도 더 넓은 반응 면적을 얻습니다.",
  Au: "금이 노랗게 보이는 것은 가시광선 중 파란빛을 상대적으로 많이 흡수하기 때문입니다. 무거운 금 원자에서는 상대론적 효과가 전자의 에너지 준위 간격을 바꿉니다. 그 결과 전자가 파란빛의 에너지를 받아 더 높은 상태로 옮겨 갈 수 있습니다.",
  Hg: "수은은 상온에서 액체인 유일한 금속입니다. 원자 바깥쪽의 전자 두 개가 원자에 단단히 붙들려 있어 이웃 원자와 맺는 금속 결합이 비교적 약합니다. 온도가 약 −39°C까지 내려가야 고체로 굳습니다.",
  Tl: "탈륨의 이름은 초록빛 새싹을 뜻하는 그리스어에서 나왔습니다. 윌리엄 크룩스는 광석 처리 과정에서 남은 물질을 분광기로 살피다가 예상하지 못한 밝은 녹색 선을 발견했습니다. 이 선이 새 원소를 알아보는 표지가 됐습니다.",
  Pb: "납의 안정 동위원소 중 세 종류는 아주 긴 방사성 붕괴 과정의 종착점입니다. 우라늄-238은 납-206으로, 우라늄-235는 납-207로, 토륨-232는 납-208로 바뀝니다. 암석마다 납의 동위원소 비율이 조금씩 다른 이유입니다.",
  Bi: "비스무트 결정의 계단 모양은 결정의 가장자리가 가운데보다 빠르게 자랄 때 나타납니다. 표면의 무지갯빛은 얇은 산화막의 위아래에서 반사된 빛이 겹쳐 생깁니다. 막 두께가 달라지면 유독 밝게 보이는 색도 바뀝니다.",
  Po: "마리 퀴리와 피에르 퀴리는 우라늄 광석의 방사능이 그 안의 우라늄만으로 설명하기에는 너무 크다는 사실에 주목했습니다. 광석 성분을 나누며 방사능을 추적해 새 원소를 찾아냈고, 마리의 고향 폴란드를 따서 폴로늄이라 불렀습니다.",
  At: "아스타틴의 이름은 불안정하다는 뜻의 그리스어에서 왔습니다. 가장 오래 사는 것으로 알려진 동위원소도 반감기가 약 8시간입니다. 자연에서는 무거운 원자핵이 붕괴하는 도중에 잠시 생겼다가 사라져 한꺼번에 모이는 양이 극히 적습니다.",
  Rn: "라돈은 바위나 흙 속의 라듐이 붕괴할 때 생기는 비활성 기체입니다. 고체인 라듐과 달리 암석의 작은 틈을 따라 이동할 수 있습니다. 지질학자들은 지하수에 녹아 있던 라돈을 측정해 지하수가 하천으로 흘러드는 곳을 찾기도 합니다.",
  Fr: "프랑슘은 1939년 마르그리트 페레가 악티늄의 드문 붕괴 경로를 추적하다 발견했습니다. 악티늄-227이 양성자 두 개와 중성자 두 개로 이루어진 알파 입자를 내보내면 원자번호가 89에서 87로 줄어 프랑슘-223이 됩니다.",
  Ra: "라듐은 칼슘과 같은 2족 원소로 바륨과 화학적 성질이 특히 비슷합니다. 퀴리 부부는 두 원소의 염이 물에 녹는 정도가 조금 다르다는 점을 이용했습니다. 결정을 얻는 과정을 수없이 되풀이해 라듐의 비율을 높였습니다.",
  Ac: "악티늄은 원자번호 89번부터 103번까지 이어지는 악티늄족에 이름을 준 원소입니다. 자연에서 발견되는 악티늄-227은 우라늄-235가 여러 차례 붕괴하는 과정에서 생기며, 대부분 베타 붕괴를 거쳐 토륨-227로 바뀝니다.",
  Th: "토륨-229에는 바닥상태보다 에너지가 조금 높은 특별한 핵 상태가 있습니다. 두 상태의 에너지 차가 워낙 작아 자외선 레이저로 원자핵의 상태를 바꿀 수 있습니다. 이 전이를 시간의 기준으로 삼는 핵시계가 연구되고 있습니다.",
  Pa: "프로트악티늄은 악티늄의 앞선 존재라는 뜻입니다. 프로트악티늄-231이 알파 입자를 내놓으면 악티늄-227이 됩니다. 해양학자들은 해저 퇴적물에 남은 프로트악티늄-231과 토륨-230의 비율로 과거 심해의 물 흐름을 추정합니다.",
  U: "천연 우라늄의 대부분은 반감기가 약 45억 년인 우라늄-238입니다. 함께 들어 있는 우라늄-235는 반감기가 약 7억 년입니다. 두 동위원소가 서로 다른 속도로 납으로 바뀌기 때문에 광물 하나에서 얻은 두 연대 측정값을 대조할 수 있습니다.",
  Np: "넵투늄은 우라늄보다 원자번호가 큰 원소 가운데 처음으로 합성이 확인됐습니다. 천왕성의 이름을 딴 우라늄 바로 다음 자리에 놓여, 천왕성 다음 궤도를 도는 해왕성의 영어 이름 넵튠에서 이름을 따왔습니다.",
  Pu: "플루토늄-238은 알파 붕괴를 하면서 열을 냅니다. 보이저 탐사선은 이 열로 만든 온도 차를 전기로 바꿔 장비를 작동시킵니다. 반감기가 약 88년이라 태양빛이 희미한 먼 우주에서도 수십 년 동안 열을 공급할 수 있습니다.",
  Am: "아메리슘은 주기율표에서 바로 위에 놓인 유로퓸과 이름으로도 이어집니다. 유로퓸이 유럽에서 이름을 얻었듯 아메리슘은 아메리카 대륙에서 이름을 얻었습니다. 두 원소 모두 수용액에서 전자를 세 개 잃은 이온으로 흔히 존재합니다.",
  Cm: "퀴륨은 방사능을 연구한 마리 퀴리와 피에르 퀴리 부부의 이름을 딴 원소입니다. 화성 탐사차의 암석 분석 장비에는 퀴륨-244가 쓰였습니다. 암석에 에너지를 전달한 뒤 각 원소가 내는 고유한 X선을 읽어 암석의 조성을 알아냅니다.",
  Bk: "버클륨은 처음 합성된 미국 캘리포니아주 버클리의 이름을 따왔습니다. 버클륨-249는 약 330일이 지나면 절반이 캘리포늄-249로 바뀝니다. 이 동위원소가 117번 원소 테네신의 발견에 쓰였을 때는 실험 일정도 중요했습니다.",
  Cf: "캘리포늄은 발견된 대학과 그 대학이 자리한 캘리포니아주에서 이름을 얻었습니다. 캘리포늄-252 원자핵 중 일부는 외부 자극 없이 두 조각으로 갈라집니다. 이때 생긴 조각들의 질량 분포는 원자핵이 갈라지는 과정을 연구하는 단서입니다.",
  Es: "아인슈타이늄은 알베르트 아인슈타인의 이름을 딴 원소입니다. 연구자들은 1마이크로그램에도 못 미치는 아인슈타이늄-254를 이용해 화합물 속에서 이 원소가 이웃 원자와 이루는 결합 길이를 측정했습니다. 극미량으로도 원자의 주변 구조를 읽어 낸 사례입니다.",
  Fm: "페르뮴의 이름은 물리학자 엔리코 페르미에서 왔습니다. 페르뮴-258이 둘로 갈라질 때는 질량이 비슷한 두 조각이 자주 생깁니다. 중성자가 조금 적은 페르뮴 동위원소와 비교하면 원자핵 내부 구조가 분열 방식에 미치는 영향이 드러납니다.",
  Md: "멘델레븀은 주기율표를 만든 드미트리 멘델레예프의 이름을 기립니다. 발견 당시 연구진이 다룬 원자는 겨우 17개였습니다. 원자 하나가 붕괴할 때 남기는 신호를 개별적으로 세는 방식이 새 원소 발견에 쓰였습니다.",
  No: "노벨륨은 악티늄족에서 드물게 수용액에서 +2 상태가 특히 안정합니다. 전자 두 개를 잃으면 안쪽의 5f 오비탈에 전자 14개가 가득 차기 때문입니다. 대부분 +3 이온을 이루는 이웃 원소들과 구별되는 특징입니다.",
  Lr: "로렌슘은 악티늄족의 마지막 원소입니다. 가장 바깥 전자 하나를 떼는 데 필요한 에너지가 이웃 노벨륨보다 훨씬 작습니다. 측정값은 마지막 전자가 6d 대신 7p 오비탈에 들어간다는 상대론적 계산과 잘 맞습니다.",
  Rf: "러더포듐은 악티늄족 다음에 등장하는 첫 원소입니다. 연구자들은 극소수의 원자가 용액과 고체 표면 사이에서 어떻게 이동하는지 관찰했습니다. 그 결과 주기율표의 같은 4족에 놓인 지르코늄과 하프늄처럼 +4 상태의 화합물을 만든다는 점을 확인했습니다.",
  Db: "더브늄은 러시아의 핵 연구 도시 두브나에서 이름을 얻었습니다. 같은 5족의 나이오븀과 탄탈럼처럼 +5 상태를 보입니다. 그러나 일부 용액에서 다른 물질과 결합하는 방식은 바로 위의 탄탈럼보다 나이오븀에 더 가깝습니다.",
  Sg: "시보귬은 살아 있던 과학자 글렌 시보그의 이름을 따서 명명됐습니다. 연구자들은 시보귬 원자 한 개에 일산화 탄소 분자 여섯 개가 결합한 화합물을 확인했습니다. 같은 6족의 몰리브데넘과 텅스텐도 이런 구조를 만듭니다.",
  Bh: "보륨의 이름은 원자 모형으로 잘 알려진 닐스 보어에서 왔습니다. 보륨이 산소 및 염소와 결합해 만든 화합물이 기체 상태로 얼마나 잘 이동하는지 측정한 결과, 같은 7족인 레늄과 비슷한 화학적 성질이 드러났습니다.",
  Hs: "하슘은 독일 헤센주의 라틴어 이름에서 유래했습니다. 하슘 원자 하나에 산소 원자 네 개가 붙은 산화물은 기체로 쉽게 이동합니다. 연구자들은 이 분자가 차가운 표면에 달라붙는 온도를 측정해 같은 8족의 오스뮴 산화물과 비교했습니다.",
  Mt: "마이트너륨은 핵분열을 이론적으로 설명한 물리학자 리제 마이트너를 기립니다. 1982년 독일 연구진은 원자핵 하나가 남긴 연속적인 붕괴 신호를 포착했습니다. 신호의 에너지와 시간 간격이 109번 원소를 알아보는 단서가 됐습니다.",
  Ds: "다름슈타튬은 1994년 처음 합성된 독일 도시 다름슈타트에서 이름을 얻었습니다. 니켈, 팔라듐, 백금 아래에 놓인 10족 원소입니다. 원자가 너무 적고 빠르게 붕괴해 백금처럼 광택이 나는지조차 직접 관찰하기 어렵습니다.",
  Rg: "뢴트게늄은 X선을 발견한 빌헬름 뢴트겐의 이름을 딴 원소입니다. 구리, 은, 금과 같은 11족이지만 무거운 원자핵의 영향으로 전자들의 에너지 순서가 달라질 수 있습니다. 금과 화학적으로 얼마나 닮았는지는 아직 연구 과제입니다.",
  Cn: "코페르니슘은 천문학자 니콜라우스 코페르니쿠스를 기립니다. 연구자들은 낱개의 원자가 금 표면의 어느 온도 구간에 달라붙는지 측정했습니다. 실험 결과는 코페르니슘이 같은 12족의 수은보다도 쉽게 휘발한다는 해석을 뒷받침합니다.",
  Nh: "니호늄의 이름은 일본을 뜻하는 니혼에서 왔습니다. 일본 연구진은 니호늄-278에서 시작한 연속적인 알파 붕괴를 이미 알려진 원자핵까지 추적했습니다. 사슬의 끝에서 출발점을 거슬러 올라가 원자번호 113을 확인했습니다.",
  Fl: "플레로븀은 러시아 두브나의 플레로프 핵반응연구소에서 이름을 얻었습니다. 같은 14족인 납과 달리 원자가 표면에 약하게 붙어 쉽게 이동하는 성질이 관찰됐습니다. 금 표면과 상호작용하는 정도를 놓고 금속으로서의 성질을 연구하고 있습니다.",
  Mc: "모스코븀은 두브나 연구소가 있는 러시아 모스크바주에서 이름을 얻었습니다. 모스코븀 원자핵이 알파 입자를 내보내면 양성자가 두 개 줄어 니호늄이 됩니다. 주기율표에서 두 칸 떨어진 원소가 하나의 붕괴 사슬로 이어집니다.",
  Lv: "리버모륨은 미국 로런스 리버모어 국립연구소의 이름을 땄습니다. 처음에는 칼슘과 퀴륨의 원자핵을 합쳐 발견했습니다. 2024년에는 타이타늄과 플루토늄의 조합으로도 만들어 서로 다른 출발점에서 116번 원소에 도달할 수 있음을 보였습니다.",
  Ts: "테네신은 미국 테네시주의 이름을 딴 원소로 17족의 맨 아래에 있습니다. 이론 계산에 따르면 무거운 원자핵의 영향으로 바깥쪽 전자들의 에너지가 크게 갈라집니다. 전자를 하나 받아들이는 경향도 위쪽의 할로젠 원소들보다 약할 것으로 예상됩니다.",
  Og: "오가네손은 양성자 118개를 가진 원소로 주기율표의 일곱 번째 주기를 마무리합니다. 헬륨이나 네온과 같은 18족이지만 전자 구름이 쉽게 변형돼 원자 사이의 인력이 클 것으로 계산됩니다. 상온에서 고체일 수 있다는 예측은 아직 직접 확인되지 않았습니다.",
};

const TILE_W = 1.2, TILE_D = 1.2, GAP = 1.43, BASE_H = 0.16, MAX_H = 5.4;
const DEFAULT_CAMERA_DISTANCE = 36;
const MAX_VIEW_TILT = THREE.MathUtils.degToRad(78);
const DRAG_TILT_SPEED = 0.0065;
const FULL_VIEW_YAW_SPEED = 0.0065;
const FULL_VIEW_INERTIA_DAMPING = 0.925;
const FULL_VIEW_INERTIA_STOP = 0.00005;
const FULL_VIEW_YAW_STOP = 0.00005;
const ATOM_DRAG_YAW_SPEED = 0.0075;
const INITIAL_ATOM_YAW_SPEED = -0.15; // radians per second

const ATOM_DRAG_THETA_SPEED = 0.0065;
const ATOM_THETA_MIN = 0.001;
const ATOM_THETA_MAX = Math.PI / 2;

const ATOM_BAR_GAP = 0.16;

let currentMetric = "protons";
let selectedElement = null;
let atomGroup = null;
let focusTween = null;
let infoPanelMinimized = false;
let tableYaw = 0, tableYawVelocity = 0, atomYawVelocity = 0, atomThetaVelocity = 0;
const viewTilt = new THREE.Vector2(0, 0);
const viewTiltVelocity = new THREE.Vector2(0, 0);
let orbitGroups = [];
let electronMeshes = [];
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x07101f, 0.014);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
app.appendChild(renderer.domElement);

const frustum = 21;
const camera = new THREE.OrthographicCamera(-frustum * window.innerWidth / window.innerHeight / 2, frustum * window.innerWidth / window.innerHeight / 2, frustum / 2, -frustum / 2, 0.1, 1000);
camera.position.set(0, DEFAULT_CAMERA_DISTANCE, 0);
camera.up.set(0, 0, -1);
camera.lookAt(0, 0, 0);

const controlsTarget = new THREE.Vector3(0, 0, 0);
const tiles = [], guideObjects = [], rayTargets = [];
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDown = null;
let activePointers = new Map();
let multiTouchInProgress = false;
let touchGesture = null;

function categoryOf(e) {
  if (e.p === 8) return "lanthanide";
  if (e.p === 9) return "actinide";
  if (e.g === 18) return "noble";
  if (e.g === 17) return "halogen";
  if (e.g === 1 && e.Z !== 1) return "alkali";
  if (e.g === 2) return "alkaline";
  if (e.g >= 3 && e.g <= 12) return "transition";
  if ([5, 14, 32, 33, 51, 52, 84].includes(e.Z)) return "metalloid";
  if ([1, 6, 7, 8, 15, 16, 34].includes(e.Z)) return "nonmetal";
  return "post";
}

function metricValue(e, metric = currentMetric) {
  if (metric === "protons") return e.Z;
  if (metric === "neutrons") return e.N;
  if (metric === "massNumber") return e.Z + e.N;
  if (metric === "electronegativity") return e.en ?? 0;
  return e.Z;
}

function maxMetric(metric) {
  return metric === "electronegativity" ? 4.0 : Math.max(...elements.map(e => metricValue(e, metric)));
}

function heightFor(e, metric = currentMetric) {
  const value = metricValue(e, metric);
  if (metric === "electronegativity") {
    if (!e.en) return BASE_H + 0.04;
    return BASE_H + MAX_H * Math.pow(value / maxMetric(metric), 0.82);
  }
  return BASE_H + MAX_H * THREE.MathUtils.clamp(value / ABSOLUTE_NUCLEON_SCALE_MAX, 0, 1);
}

function tilePosition(e) {
  return new THREE.Vector3((e.g - 9.5) * GAP, 0, (e.p - 5.05) * GAP);
}

function makeLabelTexture(e, categoryColor) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(0,0,0,0.92)";
  ctx.font = "900 168px system-ui, sans-serif";
  ctx.fillText(e.s, 256, 256);
  ctx.fillStyle = "rgba(0,0,0,0.72)";
  ctx.font = "700 72px system-ui, sans-serif";
  ctx.fillText(e.Z, 256, 148);
  ctx.font = "700 64px system-ui, sans-serif";
  ctx.fillText(e.n, 256, 376);
  //ctx.fillStyle = `#${categoryColor.toString(16).padStart(6, "0")}`;
  //ctx.fillRect(104, 404, 304, 12);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function clampViewTilt() {
  viewTilt.x = 0;
  viewTilt.y = THREE.MathUtils.clamp(viewTilt.y, -MAX_VIEW_TILT, MAX_VIEW_TILT);
}

function applyViewFromTilt(distance = camera.position.distanceTo(controlsTarget)) {
  clampViewTilt();
  const pitch = viewTilt.y;
  const theta = Math.abs(pitch);
  const y = Math.cos(theta) * distance;
  const horizontal = Math.sin(theta) * distance;
  const pitchSign = Math.sign(pitch) || -1;
  const horizontalDir = new THREE.Vector3(0, 0, pitchSign).applyAxisAngle(WORLD_UP, tableYaw);
  const screenUp = new THREE.Vector3(0, 0, -1).applyAxisAngle(WORLD_UP, tableYaw);
  camera.position.set(controlsTarget.x + horizontal * horizontalDir.x, controlsTarget.y + y, controlsTarget.z + horizontal * horizontalDir.z);
  camera.up.copy(screenUp);
  camera.lookAt(controlsTarget);
  camera.updateProjectionMatrix();
}

function syncViewTiltFromCamera() {
  const offset = camera.position.clone().sub(controlsTarget);
  const distance = Math.max(0.0001, offset.length());
  const theta = Math.acos(THREE.MathUtils.clamp(offset.y / distance, -1, 1));
  const horizontal = Math.hypot(offset.x, offset.z);
  if (horizontal < 0.0001 || theta < 0.0001) viewTilt.set(0, 0);
  else {
    tableYaw = Math.atan2(offset.x, offset.z);
    viewTilt.set(0, theta);
  }
  clampViewTilt();
}

function createLightsAndFloor() {
  scene.add(new THREE.HemisphereLight(0xcfe4ff, 0x06101f, 0.72));
  const key = new THREE.DirectionalLight(0xfff3d0, 2.45);
  key.position.set(6, 30, -14);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 70;
  key.shadow.camera.left = -18;
  key.shadow.camera.right = 18;
  key.shadow.camera.top = 18;
  key.shadow.camera.bottom = -18;
  key.target.position.set(0, 0, 0);
  scene.add(key, key.target);
  const fill = new THREE.PointLight(0x5b8dff, 0.35, 42);
  fill.position.set(-8, 8, 10);
  scene.add(fill);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 20), new THREE.MeshStandardMaterial({ color: 0x071221, roughness: 0.94, metalness: 0.04, transparent: true, opacity: 0.96 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.035;
  floor.receiveShadow = true;
  scene.add(floor);
  const tableBase = new THREE.Mesh(new THREE.PlaneGeometry(27.2, 14.4), new THREE.MeshStandardMaterial({ color: 0x0a1829, roughness: 0.9, metalness: 0.03, transparent: true, opacity: 0.82 }));
  tableBase.rotation.x = -Math.PI / 2;
  tableBase.position.y = -0.018;
  tableBase.receiveShadow = true;
  scene.add(tableBase);
  const grid = new THREE.GridHelper(34, 34, 0x243b55, 0x132238);
  grid.position.y = -0.012;
  scene.add(grid);
}

function createTiles() {
  for (const e of elements) {
    const cat = categoryOf(e);
    const color = palette[cat];
    e.category = cat;
    e.protons = e.Z;
    e.neutrons = e.N;
    e.massNumber = e.Z + e.N;
    const h = heightFor(e);
    const pos = tilePosition(e);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(TILE_W, 1, TILE_D, 2, 2, 2), new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.18, emissive: color, emissiveIntensity: 0.06, side: THREE.FrontSide }));
    mesh.scale.y = h;
    mesh.position.set(pos.x, h / 2, pos.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.element = e;
    mesh.userData.baseColor = color;
    scene.add(mesh);
    rayTargets.push(mesh);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(TILE_W * 0.96, TILE_D * 0.96), new THREE.MeshBasicMaterial({ map: makeLabelTexture(e, color), transparent: true, depthWrite: false, opacity: 1.0 }));
    label.rotation.x = -Math.PI / 2;
    label.position.set(pos.x, h + 0.012, pos.z);
    label.renderOrder = 3;
    scene.add(label);
    tiles.push({ e, mesh, label, currentHeight: h, targetHeight: h });
  }
}

function createPrintedBlock(width, depth, height, x, z, texture, baseColor = 0x0c1a2b) {
  const sideMat = new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.72, metalness: 0.08 });
  const topMat = new THREE.MeshBasicMaterial({ map: texture });
  const printedBlock = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]
  );
  printedBlock.position.set(x, height / 2, z);
  printedBlock.receiveShadow = true;
  printedBlock.castShadow = true;
  scene.add(printedBlock);
  guideObjects.push(printedBlock);
  return printedBlock;
}

function createSeriesGuide(labelText, row, color) {
  const c = document.createElement("canvas");
  c.width = 1560;
  c.height = 360;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0a1829";
  ctx.fillRect(0, 0, c.width, c.height);
  const hex = `#${color.toString(16).padStart(6, "0")}`;
  ctx.fillStyle = hex;
  ctx.fillRect(78, 322, 1244, 34);
  ctx.lineWidth = 14;
  ctx.strokeStyle = "rgba(0,0,0,0.62)";
  ctx.font = "950 128px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.strokeText(labelText, 700, 190);
  ctx.fillStyle = "rgba(238,245,255,0.98)";
  ctx.fillText(labelText, 700, 190);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  createPrintedBlock(4.85, 1.12, 0.16, (2.7 - 9.5) * GAP, (row - 5.05) * GAP, tex, 0x0a1829);
}

function createSeriesPlaceholder(group, period, dotCount) {
  const color = group === "lanthanide" ? palette.lanthanide : palette.actinide;
  const h = heightFor(elementsByZ[0], "protons");
  const pos = tilePosition({ g: 3, p: period });
  const sideMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.42,
    metalness: 0.18,
    emissive: color,
    emissiveIntensity: 0.08,
    side: THREE.FrontSide
  });
  const marker = new THREE.Mesh(new THREE.BoxGeometry(TILE_W, 1, TILE_D, 2, 2, 2), sideMat);
  marker.scale.y = h;
  marker.position.set(pos.x, h / 2, pos.z);
  marker.castShadow = true;
  marker.receiveShadow = true;
  marker.userData.seriesPlaceholder = group;
  scene.add(marker);
  guideObjects.push(marker);

  const dotMat = new THREE.MeshBasicMaterial({ color: 0x08101c, depthWrite: true, depthTest: true });
  const dotGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.018, 32);
  const offsets = dotCount === 1 ? [0] : [-0.135, 0.135];
  for (const dx of offsets) {
    const dot = new THREE.Mesh(dotGeo, dotMat.clone());
    dot.position.set(pos.x + dx, h + 0.014, pos.z);
    dot.castShadow = false;
    dot.receiveShadow = false;
    scene.add(dot);
    guideObjects.push(dot);
  }
}

function createCategoryLegendOnTable() {
  const items = [
    ["알칼리금속", palette.alkali],
    ["알칼리토금속", palette.alkaline],
    ["전이금속", palette.transition],
    ["전이후금속", palette.post],
    ["준금속", palette.metalloid],
    ["비금속", palette.nonmetal],
    ["할로젠", palette.halogen],
    ["비활성기체", palette.noble],
    ["란타넘족", palette.lanthanide],
    ["악티늄족", palette.actinide]
  ];

  const c = document.createElement("canvas");
  c.width = 2620;
  c.height = 600;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0a1829";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.font = "950 64px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  const colW = 510;
  const rowH = 260;
  const startX = 120;
  const startY = 220;

  for (let i = 0; i < items.length; i++) {
    const [label, color] = items[i];
    const col = i % 5;
    const row = Math.floor(i / 5);
    const x = startX + col * colW;
    const y = startY + row * rowH;
    const hex = `#${color.toString(16).padStart(6, "0")}`;

    ctx.fillStyle = hex;
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 9;
    ctx.strokeStyle = "rgba(0,0,0,0.52)";
    ctx.stroke();

    ctx.lineWidth = 10;
    ctx.strokeStyle = "rgba(0,0,0,0.62)";
    ctx.strokeText(label, x + 78, y + 2);
    ctx.fillStyle = "rgba(238,245,255,0.98)";
    ctx.fillText(label, x + 78, y + 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  createPrintedBlock(11.8, 2.7, 0.16, (7.45 - 9.5) * GAP, (2.52 - 5.05) * GAP, tex, 0x0a1829);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function shellDistribution(Z) {
  const orbitals = [[1,2],[2,2],[2,6],[3,2],[3,6],[4,2],[3,10],[4,6],[5,2],[4,10],[5,6],[6,2],[4,14],[5,10],[6,6],[7,2],[5,14],[6,10],[7,6]];
  const shells = [0,0,0,0,0,0,0];
  let left = Z;
  for (const [n, cap] of orbitals) {
    if (left <= 0) break;
    const count = Math.min(cap, left);
    shells[n - 1] += count;
    left -= count;
  }
  return shells.filter(count => count > 0);
}

function atomScaleFor(e) {
  return THREE.MathUtils.clamp(1.05 + Math.log10(e.Z + 1) * 0.12, 1.08, 1.34);
}

function atomOuterBoundaryRadiusFor(e) {
  const shells = shellDistribution(e.Z);
  return 0.78 + Math.max(0, shells.length - 1) * 0.32 + 0.22;
}

function atomCenterYFor(e, tileHeight) {
  return tileHeight + atomOuterBoundaryRadiusFor(e) * atomScaleFor(e) + ATOM_BAR_GAP;
}

function seededRandom(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffledNucleonKinds(Z, N) {
  const kinds = [...Array.from({ length: Z }, () => "proton"), ...Array.from({ length: N }, () => "neutron")];
  const random = seededRandom(Z * 1009 + N * 9176 + 41);
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
  }
  return kinds;
}

function nucleonPositions(total, seed = 1) {
  const positions = [];
  if (total <= 1) return [new THREE.Vector3(0,0,0)];
  const random = seededRandom(seed);
  const maxR = THREE.MathUtils.clamp(0.050 * Math.cbrt(total), 0.12, 0.42);
  const minDist = 0.105;
  let attempts = 0;
  while (positions.length < total && attempts < total * 90) {
    attempts++;
    const r = maxR * Math.pow(random(), 0.55);
    const cosTheta = random() * 2 - 1;
    const sinTheta = Math.sqrt(Math.max(0, 1 - cosTheta * cosTheta));
    const phi = random() * Math.PI * 2;
    const candidate = new THREE.Vector3(r * sinTheta * Math.cos(phi), r * cosTheta, r * sinTheta * Math.sin(phi));
    let tooClose = false;
    for (const p of positions) {
      if (candidate.distanceToSquared(p) < minDist * minDist) {
        tooClose = true;
        break;
      }
    }
    if (!tooClose || positions.length > total * 0.72) positions.push(candidate);
  }
  while (positions.length < total) positions.push(new THREE.Vector3((random()-0.5)*maxR, (random()-0.5)*maxR, (random()-0.5)*maxR));
  const center = positions.reduce((sum, p) => sum.add(p), new THREE.Vector3()).multiplyScalar(1 / positions.length);
  for (const p of positions) p.sub(center);
  return positions;
}

/*function clearAtom() {
  if (!atomGroup) return;
  scene.remove(atomGroup);
  atomGroup.traverse(obj => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) Array.isArray(obj.material) ? obj.material.forEach(m => m.dispose()) : obj.material.dispose();
  });
  atomGroup = null;
}*/
function clearAtom() {
  if (!atomGroup) return;

  scene.remove(atomGroup);

  atomGroup.traverse(obj => {
    if (obj.geometry) obj.geometry.dispose();

    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach(m => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });

  atomGroup = null;
  orbitGroups = [];
  electronMeshes = [];
}

/*function createElectronOrbit(shellIndex, radius, count, electronMat, electronGeo, orbitMat) {
  const group = new THREE.Group();
  group.rotation.set(Math.PI / 2 + (shellIndex % 2 === 0 ? 0.42 : -0.42), shellIndex * 0.38, shellIndex * 0.71);
  group.userData.isOrbitGroup = true;
  group.userData.speed = 0.0045 + shellIndex * 0.0012;
  group.add(new THREE.Mesh(new THREE.TorusGeometry(radius, 0.008, 8, 192), orbitMat.clone()));
  const electronHaloGeo = new THREE.SphereGeometry(0.092, 20, 14);
  const electronHaloMat = new THREE.MeshBasicMaterial({ color: 0x8edfff, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false });
  for (let i = 0; i < count; i++) {
    const theta = (i / count) * Math.PI * 2;
    const electron = new THREE.Mesh(electronGeo, electronMat);
    electron.position.set(Math.cos(theta) * radius, Math.sin(theta) * radius, 0);
    electron.userData = { isElectron: true, radius, theta, speed: 0.018 + shellIndex * 0.0026 };
    electron.castShadow = false;
    const halo = new THREE.Mesh(electronHaloGeo, electronHaloMat);
    halo.renderOrder = 5;
    electron.add(halo);
    group.add(electron);
  }
  return group;
}*/
function createElectronOrbit(shellIndex, radius, count, electronMat, electronGeo, orbitMat) {
  const group = new THREE.Group();

  /*group.rotation.set(
    Math.PI / 2 + (shellIndex % 2 === 0 ? 0.42 : -0.42),
    shellIndex * 0.38,
    shellIndex * 0.71
  );

  group.userData.isOrbitGroup = true;
  group.userData.speed = 0.0045 + shellIndex * 0.0012;*/

  const orbitDirection = -1;
  const orbitSpeedScale = 0.04;
  
  const baseX = Math.PI / 2 + (shellIndex % 2 === 0 ? 0.42 : -0.42);
  const baseY = shellIndex * 0.38;
  const baseZ = shellIndex * 0.71;
  
  group.rotation.set(baseX, baseY, baseZ);
  
  group.userData.isOrbitGroup = true;
  group.userData.speed = orbitDirection * orbitSpeedScale * (0.0045 + shellIndex * 0.0012);
  group.userData.baseX = baseX;
  group.userData.baseY = baseY;

  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.008, 6, 96),
    orbitMat.clone()
  );

  group.add(orbit);

  for (let i = 0; i < count; i++) {
    const theta = (i / count) * Math.PI * 2;
    const electron = new THREE.Mesh(electronGeo, electronMat);

    electron.position.set(
      Math.cos(theta) * radius,
      Math.sin(theta) * radius,
      0
    );

    electron.userData = {
      isElectron: true,
      radius,
      theta,
      speed: orbitDirection * orbitSpeedScale * (0.018 + shellIndex * 0.0026)
    };

    electron.castShadow = false;
    group.add(electron);
    electronMeshes.push(electron);
  }

  orbitGroups.push(group);
  return group;
}

function createAtomModel(e, basePos, tileHeight) {
  clearAtom();
  atomGroup = new THREE.Group();
  atomGroup.position.set(basePos.x, atomCenterYFor(e, tileHeight), basePos.z);
  scene.add(atomGroup);
  const nucleus = new THREE.Group();
  atomGroup.add(nucleus);
  const protonMat = new THREE.MeshStandardMaterial({ color: 0xff4f66, emissive: 0xff1e38, emissiveIntensity: 0.45, roughness: 0.28, metalness: 0.08 });
  const neutronMat = new THREE.MeshStandardMaterial({ color: 0xdbe7f6, emissive: 0x53677f, emissiveIntensity: 0.22, roughness: 0.48, metalness: 0.03 });
  const nucleonGeo = new THREE.SphereGeometry(0.083, 22, 16);
  /*const totalNucleons = e.Z + e.N;
  const nucleonKinds = shuffledNucleonKinds(e.Z, e.N);
  const positions = nucleonPositions(totalNucleons, e.Z * 7919 + e.N * 104729);
  const random = seededRandom(e.Z * 57 + e.N * 131);
  for (let i = 0; i < totalNucleons; i++) {
    const isProton = nucleonKinds[i] === "proton";
    const particle = new THREE.Mesh(nucleonGeo, isProton ? protonMat : neutronMat);
    particle.position.copy(positions[i]);
    particle.rotation.set(random() * Math.PI, random() * Math.PI, random() * Math.PI);
    particle.castShadow = true;
    nucleus.add(particle);
  }*/

  const totalNucleons = e.Z + e.N;
  const nucleonKinds = shuffledNucleonKinds(e.Z, e.N);
  const positions = nucleonPositions(totalNucleons, e.Z * 7919 + e.N * 104729);
  const random = seededRandom(e.Z * 57 + e.N * 131);
  
  const protonMesh = new THREE.InstancedMesh(nucleonGeo, protonMat, e.Z);
  const neutronMesh = new THREE.InstancedMesh(nucleonGeo, neutronMat, e.N);
  
  protonMesh.castShadow = false;
  protonMesh.receiveShadow = false;
  neutronMesh.castShadow = false;
  neutronMesh.receiveShadow = false;
  
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3(1, 1, 1);
  
  let protonIndex = 0;
  let neutronIndex = 0;
  
  for (let i = 0; i < totalNucleons; i++) {
    const position = positions[i];
  
    quaternion.setFromEuler(
      new THREE.Euler(
        random() * Math.PI,
        random() * Math.PI,
        random() * Math.PI
      )
    );
  
    matrix.compose(position, quaternion, scale);
  
    if (nucleonKinds[i] === "proton") {
      protonMesh.setMatrixAt(protonIndex, matrix);
      protonIndex++;
    } else {
      neutronMesh.setMatrixAt(neutronIndex, matrix);
      neutronIndex++;
    }
  }
  
  protonMesh.instanceMatrix.needsUpdate = true;
  neutronMesh.instanceMatrix.needsUpdate = true;
  
  nucleus.add(protonMesh);
  nucleus.add(neutronMesh);
  
  const coreGlow = new THREE.PointLight(0xffb0ba, 1.25, 4.5);
  coreGlow.position.set(0, 0.2, 0);
  atomGroup.add(coreGlow);
  const electronMat = new THREE.MeshStandardMaterial({ color: 0xfbfdff, emissive: 0x86ddff, emissiveIntensity: 2.35, roughness: 0.05, metalness: 0.0 });
  const electronGeo = new THREE.SphereGeometry(0.034, 18, 12);
  const orbitMat = new THREE.MeshBasicMaterial({ color: 0x8ddcff, transparent: true, opacity: 0.32 });
  const shells = shellDistribution(e.Z);
  const outerElectronRadius = 0.78 + Math.max(0, shells.length - 1) * 0.32;
  const atomBoundary = new THREE.Mesh(new THREE.IcosahedronGeometry(outerElectronRadius + 0.22, 3), new THREE.MeshBasicMaterial({ color: 0xbfeeff, transparent: true, opacity: 0.052, wireframe: true, depthWrite: false }));
  atomBoundary.renderOrder = 1;
  atomGroup.add(atomBoundary);
  shells.forEach((count, shellIndex) => atomGroup.add(createElectronOrbit(shellIndex, 0.78 + shellIndex * 0.32, count, electronMat, electronGeo, orbitMat)));
  atomGroup.scale.setScalar(atomScaleFor(e));
}

function showInfo(e) {
  selectedElement = e;
  const story = curationBySymbol[e.s];
  const [headline, historyText] = historyBySymbol[e.s];
  const source = historySources[e.s];
  info.innerHTML = `
    <button
      class="info-minimize"
      type="button"
      aria-label="${infoPanelMinimized ? "원소 설명 펼치기" : "원소 설명 최소화"}"
      title="${infoPanelMinimized ? "원소 설명 펼치기" : "원소 설명 최소화"}"
    >${infoPanelMinimized ? "+" : "−"}</button>
    <div class="symbol-row">
      <div class="big-symbol">${e.s}</div>
      <div>
        <div class="name">${e.n}</div>
        <div class="category">${categoryLabels[e.category]} · ${e.p <= 7 ? `${e.p}주기 ${e.g}족` : categoryLabels[e.category]}</div>
      </div>
    </div>
    <div class="info-body" tabindex="0" aria-label="${e.n} 설명과 역사">
      <div class="facts">
        <div class="fact"><div class="k">양성자수 Z</div><div class="v">${e.Z}</div></div>
        <div class="fact"><div class="k">중성자수 N</div><div class="v">${e.N}</div></div>
        <div class="fact"><div class="k">질량수 A</div><div class="v">${e.Z + e.N}</div></div>
        <div class="fact"><div class="k">전기음성도</div><div class="v">${e.en ? e.en.toFixed(2) : "미정"}</div></div>
      </div>
      <div class="curation">
        <p class="curation-item">${story}</p>
        <section class="history">
          <div class="history-label">역사 속의 ${e.n}</div>
          <h3>${headline}</h3>
          <p class="curation-item">${historyText}</p>
          ${source ? `<a href="${source[1]}" target="_blank" rel="noopener noreferrer">${source[0]} ↗</a>` : ""}
        </section>
      </div>
    </div>
  `;
  setInfoPanelMinimized(infoPanelMinimized);
}


function setInfoPanelMinimized(minimized) {
  infoPanelMinimized = minimized;
  info.classList.toggle("minimized", minimized);

  const button = info.querySelector(".info-minimize");
  if (button) {
    button.setAttribute("aria-expanded", String(!minimized));
    button.textContent = minimized ? "설명·역사 +" : "−";
    button.setAttribute(
      "aria-label",
      minimized ? "원소 설명과 역사 펼치기" : "원소 설명 최소화"
    );
    button.setAttribute(
      "title",
      minimized ? "원소 설명과 역사 펼치기" : "원소 설명 최소화"
    );
  }
}

function showAtomInfoControls() {
  info.classList.add("visible");
}

/*function hideAtomInfoControls() {
  info.classList.remove("visible");
  info.innerHTML = "";
}*/
function hideAtomInfoControls() {
  info.classList.remove("visible");
  info.classList.remove("minimized");
  infoPanelMinimized = false;
  info.innerHTML = "";
}

function applySelectionDim(selectedElementForDim) {
  for (const t of tiles) {
    const selected = t.e === selectedElementForDim;
    const baseColor = t.mesh.userData.baseColor;
    t.mesh.visible = selected;
    t.label.visible = selected;
    t.mesh.material.color.setHex(baseColor);
    t.mesh.material.emissive.setHex(baseColor);
    t.mesh.material.emissiveIntensity = selected ? 0.48 : 0.0;
    t.mesh.material.opacity = selected ? 1.0 : 0.0;
    t.mesh.material.transparent = true;
    t.mesh.castShadow = selected;
    t.mesh.receiveShadow = selected;
    t.label.material.opacity = selected ? 1.0 : 0.0;
  }
  for (const obj of guideObjects) obj.visible = false;
}

function restoreTileBrightness() {
  for (const t of tiles) {
    t.mesh.visible = true;
    t.label.visible = true;
    t.mesh.material.opacity = 1.0;
    t.mesh.material.transparent = true;
    t.mesh.material.emissiveIntensity = 0.06;
    t.mesh.castShadow = true;
    t.mesh.receiveShadow = true;
    t.label.material.opacity = 1.0;
  }
  for (const obj of guideObjects) obj.visible = true;
}

function centerCameraOnAtom(e, tileHeight, animate = true) {
  const pos = tilePosition(e);
  const atomCenter = new THREE.Vector3(pos.x, atomCenterYFor(e, tileHeight), pos.z);
  const endTarget = atomCenter;
  const endPos = atomCenter.clone().add(new THREE.Vector3(5.8, 4.2, -9.2));
  if (!animate) {
    controlsTarget.copy(endTarget);
    camera.position.copy(endPos);
    camera.up.copy(WORLD_UP);
    camera.lookAt(controlsTarget);
    camera.updateProjectionMatrix();
    return;
  }
  focusTween = { t: 0, startPos: camera.position.clone(), startTarget: controlsTarget.clone(), endPos, endTarget, endZoom: 3.35, startZoom: camera.zoom, upStart: camera.up.clone(), upEnd: WORLD_UP.clone(), mode: "atomFrontSide" };
}

function setAtomNavVisible(visible) {
  prevElementButton.classList.toggle("visible", visible);
  nextElementButton.classList.toggle("visible", visible);
}

function focusElement(e) {
  viewTiltVelocity.set(0, 0);
  tableYawVelocity = 0;
  atomYawVelocity = INITIAL_ATOM_YAW_SPEED;
  atomThetaVelocity = 0;
  backToTableButton.classList.add("visible");
  setAtomNavVisible(true);
  if (!selectedElement) infoPanelMinimized = window.innerWidth <= 860;
  showAtomInfoControls();
  const pos = tilePosition(e);
  const tile = tiles.find(t => t.e === e);
  const h = tile?.currentHeight ?? heightFor(e);
  createAtomModel(e, pos, h);
  showInfo(e);
  applySelectionDim(e);
  centerCameraOnAtom(e, h, true);
}

function focusAdjacentElement(delta) {
  if (!selectedElement) return;
  const currentIndex = elementsByZ.findIndex(e => e.Z === selectedElement.Z);
  if (currentIndex < 0) return;
  focusElement(elementsByZ[(currentIndex + delta + elementsByZ.length) % elementsByZ.length]);
}

function isAtomViewActive() {
  return !!selectedElement && !!atomGroup;
}

/*function rotateAtomCamera(deltaYaw) {
  if (!isAtomViewActive()) return;
  const offset = camera.position.clone().sub(controlsTarget);
  offset.applyAxisAngle(WORLD_UP, deltaYaw);
  camera.position.copy(controlsTarget).add(offset);
  camera.up.copy(WORLD_UP);
  camera.lookAt(controlsTarget);
  camera.updateProjectionMatrix();
}*/
function getAtomCameraSpherical() {
  const offset = camera.position.clone().sub(controlsTarget);
  const radius = Math.max(0.001, offset.length());

  return {
    radius,
    theta: Math.acos(THREE.MathUtils.clamp(offset.y / radius, -1, 1)),
    phi: Math.atan2(offset.x, offset.z)
  };
}

function setAtomCameraFromSpherical(radius, theta, phi) {
  const clampedTheta = THREE.MathUtils.clamp(
    theta,
    ATOM_THETA_MIN,
    ATOM_THETA_MAX
  );

  const sinTheta = Math.sin(clampedTheta);

  camera.position.set(
    controlsTarget.x + radius * sinTheta * Math.sin(phi),
    controlsTarget.y + radius * Math.cos(clampedTheta),
    controlsTarget.z + radius * sinTheta * Math.cos(phi)
  );

  camera.up.copy(WORLD_UP);
  camera.lookAt(controlsTarget);
  camera.updateProjectionMatrix();
}

function rotateAtomCamera(deltaYaw, deltaTheta = 0) {
  if (!isAtomViewActive()) return;

  const spherical = getAtomCameraSpherical();

  setAtomCameraFromSpherical(
    spherical.radius,
    spherical.theta + deltaTheta,
    spherical.phi + deltaYaw
  );
}

function changeMetric(metric) {
  currentMetric = metric;
  metricButtons.forEach(b => b.classList.toggle("active", b.dataset.metric === metric));
  for (const t of tiles) t.targetHeight = heightFor(t.e, metric);
  if (selectedElement) {
    showInfo(selectedElement);
    const selectedTile = tiles.find(t => t.e === selectedElement);
    if (selectedTile) {
      const pos = tilePosition(selectedElement);
      createAtomModel(selectedElement, pos, selectedTile.currentHeight);
      centerCameraOnAtom(selectedElement, selectedTile.currentHeight, false);
    }
  }
}

function setHudCollapsed(collapsed) {
  hud.classList.toggle("collapsed", collapsed);
  const icon = hudToggleButton.querySelector(".chevron");
  if (icon) icon.className = `chevron ${collapsed ? "down" : "up"}`;
  hudToggleButton.setAttribute("aria-label", collapsed ? "설정 펼치기" : "설정 접기");
  hudToggleButton.setAttribute("title", collapsed ? "설정 펼치기" : "설정 접기");
}

/*function updateTileHeights() {
  for (const t of tiles) {
    if (!t.mesh.visible && t.e !== selectedElement) continue;
    t.currentHeight += (t.targetHeight - t.currentHeight) * 0.12;
    const h = Math.max(BASE_H, t.currentHeight);
    const pos = tilePosition(t.e);
    t.mesh.scale.y = h;
    t.mesh.position.set(pos.x, h / 2, pos.z);
    t.label.position.set(pos.x, h + 0.014, pos.z);
  }
  if (selectedElement && atomGroup && !focusTween) {
    const selectedTile = tiles.find(t => t.e === selectedElement);
    if (selectedTile) {
      const pos = tilePosition(selectedElement);
      const atomCenterY = atomCenterYFor(selectedElement, selectedTile.currentHeight);
      atomGroup.position.set(pos.x, atomCenterY, pos.z);
      controlsTarget.lerp(new THREE.Vector3(pos.x, atomCenterY, pos.z), 0.16);
    }
  }
}*/
function updateOneTileHeight(t) {
  t.currentHeight += (t.targetHeight - t.currentHeight) * 0.12;

  const h = Math.max(BASE_H, t.currentHeight);
  const pos = tilePosition(t.e);

  t.mesh.scale.y = h;
  t.mesh.position.set(pos.x, h / 2, pos.z);
  t.label.position.set(pos.x, h + 0.014, pos.z);
}

function updateTileHeights() {
  if (selectedElement) {
    const selectedTile = tiles.find(t => t.e === selectedElement);

    if (selectedTile) {
      updateOneTileHeight(selectedTile);

      if (atomGroup && !focusTween) {
        const pos = tilePosition(selectedElement);
        const atomCenterY = atomCenterYFor(selectedElement, selectedTile.currentHeight);

        atomGroup.position.set(pos.x, atomCenterY, pos.z);

        controlsTarget.lerp(
          new THREE.Vector3(pos.x, atomCenterY, pos.z),
          0.16
        );
      }
    }

    return;
  }

  for (const t of tiles) {
    updateOneTileHeight(t);
  }
}

function stopAtomCamera() {
  atomYawVelocity = 0;
  atomThetaVelocity = 0;
}

function updateAtomCameraInertia(dt) {
  if (!isAtomViewActive() || focusTween || activePointers.size) return;
  if (!atomYawVelocity && !atomThetaVelocity) return;

  const { radius, theta, phi } = getAtomCameraSpherical();
  const nextTheta = theta + atomThetaVelocity * dt;
  setAtomCameraFromSpherical(radius, nextTheta, phi + atomYawVelocity * dt);
  if (nextTheta <= ATOM_THETA_MIN || nextTheta >= ATOM_THETA_MAX) {
    atomThetaVelocity = 0;
  }
}

function updateFullViewCameraInertia() {
  if (isAtomViewActive() || focusTween || pointerDown?.dragged) return;
  const pitchMoving = viewTiltVelocity.lengthSq() >= FULL_VIEW_INERTIA_STOP * FULL_VIEW_INERTIA_STOP;
  const yawMoving = Math.abs(tableYawVelocity) >= FULL_VIEW_YAW_STOP;
  if (!pitchMoving && !yawMoving) {
    viewTiltVelocity.set(0, 0);
    tableYawVelocity = 0;
    return;
  }
  tableYaw += tableYawVelocity;
  viewTilt.y += viewTiltVelocity.y;
  applyViewFromTilt();
  tableYawVelocity *= FULL_VIEW_INERTIA_DAMPING;
  viewTiltVelocity.multiplyScalar(FULL_VIEW_INERTIA_DAMPING);
}

function smoothstep(edge0, edge1, x) {
  const t = THREE.MathUtils.clamp(
    (x - edge0) / (edge1 - edge0),
    0,
    1
  );

  return t * t * (3 - 2 * t);
}

function updateOrbitTilt(northBlend) {

  for (const orbit of orbitGroups) {
    const baseX = orbit.userData.baseX ?? orbit.rotation.x;
    const baseY = orbit.userData.baseY ?? orbit.rotation.y;

    orbit.rotation.x = THREE.MathUtils.lerp(
      baseX,
      Math.PI / 2,
      northBlend
    );

    orbit.rotation.y = THREE.MathUtils.lerp(
      baseY,
      0,
      northBlend
    );
  }
}

function animateAtom() {
  if (!atomGroup) return;

  const { theta } = getAtomCameraSpherical();
  // Allow for rounding when recovering the top angle from the camera offset.
  const speedScale = smoothstep(ATOM_THETA_MIN + 1e-9, ATOM_THETA_MAX, theta);
  updateOrbitTilt(1 - speedScale);

  for (const orbit of orbitGroups) {
    orbit.rotation.z += orbit.userData.speed * speedScale;
  }

  for (const electron of electronMeshes) {
    const u = electron.userData;
    u.theta += u.speed * speedScale;

    electron.position.set(
      Math.cos(u.theta) * u.radius,
      Math.sin(u.theta) * u.radius,
      0
    );
  }
}

function getIntersect(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  return raycaster.intersectObjects(rayTargets, false)[0] ?? null;
}

function panCameraByScreenDelta(dx, dy) {
  const rect = renderer.domElement.getBoundingClientRect();
  const worldUnitsPerPixel = (frustum / camera.zoom) / Math.max(1, rect.height);

  const right = new THREE.Vector3()
    .setFromMatrixColumn(camera.matrixWorld, 0)
    .normalize();

  const up = new THREE.Vector3()
    .copy(camera.up)
    .normalize();

  const pan = new THREE.Vector3()
    .addScaledVector(right, -dx * worldUnitsPerPixel)
    .addScaledVector(up, dy * worldUnitsPerPixel);

  camera.position.add(pan);
  controlsTarget.add(pan);
  camera.lookAt(controlsTarget);
  camera.updateProjectionMatrix();
}

function zoomCameraByRatio(ratio) {
  if (!Number.isFinite(ratio) || ratio <= 0) return;

  camera.zoom = THREE.MathUtils.clamp(
    camera.zoom * ratio,
    0.55,
    5.0
  );

  camera.updateProjectionMatrix();
}

function getTwoPointerGestureState() {
  const points = [...activePointers.values()];
  if (points.length < 2) return null;

  const a = points[0];
  const b = points[1];

  const center = {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2
  };

  const distance = Math.max(
    1,
    Math.hypot(a.x - b.x, a.y - b.y)
  );

  return { center, distance };
}

function beginTwoPointerGesture() {
  const state = getTwoPointerGestureState();

  touchGesture = state
    ? {
        prevCenter: state.center,
        prevDistance: state.distance
      }
    : null;
}

function updateTwoPointerGesture() {
  const state = getTwoPointerGestureState();
  if (!state) return;

  if (!touchGesture) {
    beginTwoPointerGesture();
    return;
  }

  stopInteractionTween();

  atomYawVelocity = 0;
  atomThetaVelocity = 0;
  viewTiltVelocity.set(0, 0);
  tableYawVelocity = 0;

  const dx = state.center.x - touchGesture.prevCenter.x;
  const dy = state.center.y - touchGesture.prevCenter.y;

  panCameraByScreenDelta(dx, dy);
  zoomCameraByRatio(state.distance / touchGesture.prevDistance);

  touchGesture.prevCenter = state.center;
  touchGesture.prevDistance = state.distance;
}

function stopInteractionTween() {
  if (focusTween?.mode !== "reset") focusTween = null;
}

function finishPointer(event) {
 /* const wasMultiTouch = multiTouchInProgress || activePointers.size > 1;
  activePointers.delete(event.pointerId);
  if (activePointers.size === 0) multiTouchInProgress = false;*/

    const wasMultiTouch = multiTouchInProgress || activePointers.size > 1;

  activePointers.delete(event.pointerId);

  if (activePointers.size < 2) {
    touchGesture = null;
  }

  if (activePointers.size === 0) {
    multiTouchInProgress = false;
  }
  
  if (!pointerDown || pointerDown.id !== event.pointerId || wasMultiTouch) {
    pointerDown = null;
    return;
  }
  const dx = event.clientX - pointerDown.x;
  const dy = event.clientY - pointerDown.y;
  const dist = Math.hypot(dx, dy);
  const elapsed = performance.now() - pointerDown.time;
  const tapLimit = pointerDown.pointerType === "touch" ? 14 : 7;
  const timeLimit = pointerDown.pointerType === "touch" ? 750 : 600;
  const wasDragged = !!pointerDown.dragged;
  if (isAtomViewActive() && wasDragged && performance.now() - pointerDown.lastTime > 80) stopAtomCamera();
  pointerDown = null;
  if (wasDragged || dist > tapLimit || elapsed > timeLimit) return;
  const hit = getIntersect(event);
  const element = hit?.object?.userData?.element;
  if (hit?.object?.visible && element && element !== selectedElement) focusElement(element);
}

function normalizedWheelDelta(event) {
  const modeScale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 120 : 1;
  return {
    x: THREE.MathUtils.clamp(event.deltaX * modeScale, -180, 180),
    y: THREE.MathUtils.clamp(event.deltaY * modeScale, -180, 180)
  };
}

function handleWheel(event) {
  event.preventDefault();
  event.stopPropagation();
  if (focusTween?.mode === "reset") return;
  focusTween = null;

  const { x, y } = normalizedWheelDelta(event);
  const dominantHorizontal = Math.abs(x) > Math.abs(y) * 0.72;

  if (dominantHorizontal) {
    if (isAtomViewActive()) {
      const deltaYaw = -x * ATOM_DRAG_YAW_SPEED * 0.38;
      rotateAtomCamera(deltaYaw);
      atomYawVelocity = THREE.MathUtils.clamp(deltaYaw * 54, -2, 2);
      return;
    }

    const deltaYaw = -x * FULL_VIEW_YAW_SPEED * 0.32;
    tableYaw += deltaYaw;
    applyViewFromTilt();
    tableYawVelocity = THREE.MathUtils.clamp(deltaYaw * 0.82, -0.08, 0.08);
    viewTiltVelocity.set(0, 0);
    return;
  }

  const zoomFactor = Math.exp(y * 0.0018);
  camera.zoom = THREE.MathUtils.clamp(camera.zoom * zoomFactor, 0.55, 5.0);
  camera.updateProjectionMatrix();
}

function resetInfoPanel() {
  info.style.removeProperty("--accent");
  hideAtomInfoControls();
}

function startSmoothReset() {
  clearAtom();
  selectedElement = null;
  viewTiltVelocity.set(0, 0);
  tableYawVelocity = 0;
  atomYawVelocity = 0;
  atomThetaVelocity = 0;
  backToTableButton.classList.remove("visible");
  setAtomNavVisible(false);
  pointerDown = null;
  activePointers.clear();
  multiTouchInProgress = false;
  restoreTileBrightness();
  resetInfoPanel();
  focusTween = {
    t: 0,
    speed: 0.026,
    mode: "reset",
    startPos: camera.position.clone(),
    startTarget: controlsTarget.clone(),
    endPos: new THREE.Vector3(0, DEFAULT_CAMERA_DISTANCE, 0),
    endTarget: new THREE.Vector3(0, 0, 0),
    endZoom: 1,
    startZoom: camera.zoom,
    upStart: camera.up.clone(),
    upEnd: new THREE.Vector3(0, 0, -1)
  };
}

function updateFocusTween() {
  if (!focusTween) return;
  focusTween.t += focusTween.speed ?? 0.035;
  const t = Math.min(1, focusTween.t);
  const ease = 1 - Math.pow(1 - t, 3);
  camera.position.lerpVectors(focusTween.startPos, focusTween.endPos, ease);
  controlsTarget.lerpVectors(focusTween.startTarget, focusTween.endTarget, ease);
  camera.zoom = THREE.MathUtils.lerp(focusTween.startZoom, focusTween.endZoom, ease);
  if (focusTween.upStart && focusTween.upEnd) camera.up.copy(focusTween.upStart).lerp(focusTween.upEnd, ease).normalize();
  else camera.up.set(0, 0, -1);
  camera.lookAt(controlsTarget);
  camera.updateProjectionMatrix();
  if (t >= 1) {
    const finishedMode = focusTween.mode;
    focusTween = null;
    if (finishedMode === "reset") {
      atomYawVelocity = 0;
      viewTiltVelocity.set(0, 0);
      tableYawVelocity = 0;
      tableYaw = 0;
      clearAtom();
      controlsTarget.set(0, 0, 0);
      viewTilt.set(0, 0);
      camera.position.set(0, DEFAULT_CAMERA_DISTANCE, 0);
      camera.zoom = 1;
      camera.up.set(0, 0, -1);
      camera.lookAt(controlsTarget);
      camera.updateProjectionMatrix();
    } else {
      syncViewTiltFromCamera();
    }
  }
}

let lastFrameTime = performance.now();
function animate(now = performance.now()) {
  const dt = THREE.MathUtils.clamp((now - lastFrameTime) / 1000, 0, 0.05);
  lastFrameTime = now;
  requestAnimationFrame(animate);
  updateTileHeights();
  updateFocusTween();
  updateFullViewCameraInertia();
  updateAtomCameraInertia(dt);
  animateAtom();
  renderer.render(scene, camera);
}

function runSelfTests() {
  console.assert(WORLD_UP instanceof THREE.Vector3, "WORLD_UP initialized");
  console.assert(elements.every(e => curationBySymbol[e.s] && historyBySymbol[e.s]?.every(Boolean)), "element descriptions and histories");
  console.assert(elements.length === 118, "118 elements loaded");
  console.assert(new Set(elements.map(e => e.Z)).size === 118, "unique atomic numbers");
  console.assert(elementsByZ[0].Z === 1 && elementsByZ.at(-1).Z === 118, "atomic range valid");
  console.assert(shellDistribution(1).join(",") === "1", "hydrogen shell distribution");
  console.assert(shellDistribution(10).join(",") === "2,8", "neon shell distribution");
  console.assert(shuffledNucleonKinds(6, 6).filter(v => v === "proton").length === 6, "proton count preserved");
  console.assert(shuffledNucleonKinds(6, 6).filter(v => v === "neutron").length === 6, "neutron count preserved");
  console.assert(ABSOLUTE_NUCLEON_SCALE_MAX === 294, "absolute nucleon scale uses Og mass number");
  console.assert(heightFor(elementsByZ.at(-1), "massNumber") === BASE_H + MAX_H, "Og mass number reaches maximum height");
}

info.addEventListener("click", event => {
  const button = event.target.closest(".info-minimize");
  if (!button) return;

  event.stopPropagation();
  setInfoPanelMinimized(!infoPanelMinimized);
});

metricButtons.forEach(btn => btn.addEventListener("click", () => changeMetric(btn.dataset.metric)));
hudToggleButton.addEventListener("click", () => setHudCollapsed(!hud.classList.contains("collapsed")));
prevElementButton.addEventListener("click", () => focusAdjacentElement(-1));
nextElementButton.addEventListener("click", () => focusAdjacentElement(1));
backToTableButton.addEventListener("click", () => startSmoothReset());
window.addEventListener("keydown", event => {
  if (event.key.toLowerCase() === "r") startSmoothReset();
});

renderer.domElement.addEventListener("contextmenu", event => {
  event.preventDefault();
});

/*renderer.domElement.addEventListener("pointerdown", event => {
  activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  multiTouchInProgress = activePointers.size > 1;
  if (activePointers.size === 1) {
    if (isAtomViewActive()) atomYawVelocity = 0;
    else {
      viewTiltVelocity.set(0, 0);
      tableYawVelocity = 0;
    }
    pointerDown = { id: event.pointerId, x: event.clientX, y: event.clientY, time: performance.now(), pointerType: event.pointerType };
  } else {
    pointerDown = null;
  }
}, { passive: true });*/

renderer.domElement.addEventListener("pointerdown", event => {
  activePointers.set(event.pointerId, {
    x: event.clientX,
    y: event.clientY
  });

  if (event.pointerType === "touch" && activePointers.size === 2) {
    multiTouchInProgress = true;
    pointerDown = null;
    beginTwoPointerGesture();
    return;
  }

  multiTouchInProgress = activePointers.size > 1;

  if (activePointers.size === 1) {
    if (isAtomViewActive()) {
      stopAtomCamera();
      renderer.domElement.setPointerCapture(event.pointerId);
    } else {
      viewTiltVelocity.set(0, 0);
      tableYawVelocity = 0;
    }

    const isRightMouse = event.pointerType === "mouse" && event.button === 2;

    pointerDown = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
      pointerType: event.pointerType,
      button: event.button ?? 0,
      mode: isRightMouse ? "pan" : "orbit"
    };
  } else {
    pointerDown = null;
  }
}, { passive: true });

/*renderer.domElement.addEventListener("pointermove", event => {
  if (activePointers.has(event.pointerId)) activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (!pointerDown || pointerDown.id !== event.pointerId || activePointers.size !== 1 || multiTouchInProgress) return;
  const dxTotal = event.clientX - pointerDown.x;
  const dyTotal = event.clientY - pointerDown.y;
  if (Math.hypot(dxTotal, dyTotal) <= 2) return;
  const dx = event.clientX - (pointerDown.lastX ?? pointerDown.x);
  const dy = event.clientY - (pointerDown.lastY ?? pointerDown.y);
  const now = performance.now();
  const dt = Math.max(12, now - (pointerDown.lastTime ?? pointerDown.time));
  pointerDown.lastX = event.clientX;
  pointerDown.lastY = event.clientY;
  pointerDown.lastTime = now;
  pointerDown.dragged = true;
  stopInteractionTween();
  const speedBoost = THREE.MathUtils.clamp(16 / dt, 0.45, 1.9);
  if (isAtomViewActive()) {
    const deltaYaw = -dx * ATOM_DRAG_YAW_SPEED;
    rotateAtomCamera(deltaYaw);
    atomYawVelocity = THREE.MathUtils.clamp(deltaYaw * speedBoost, -0.13, 0.13);
    return;
  }
  const deltaYaw = -dx * FULL_VIEW_YAW_SPEED;
  const deltaPitch = -dy * DRAG_TILT_SPEED;
  tableYaw += deltaYaw;
  viewTilt.y += deltaPitch;
  applyViewFromTilt();
  tableYawVelocity = THREE.MathUtils.clamp(deltaYaw * speedBoost, -0.12, 0.12);
  viewTiltVelocity.set(0, THREE.MathUtils.clamp(deltaPitch * speedBoost, -0.12, 0.12));
}, { passive: true });*/

renderer.domElement.addEventListener("pointermove", event => {
  if (activePointers.has(event.pointerId)) {
    activePointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });
  }

  if (event.pointerType === "touch" && activePointers.size >= 2) {
    multiTouchInProgress = true;
    updateTwoPointerGesture();
    return;
  }

  if (
    !pointerDown ||
    pointerDown.id !== event.pointerId ||
    activePointers.size !== 1 ||
    multiTouchInProgress
  ) {
    return;
  }

  const dxTotal = event.clientX - pointerDown.x;
  const dyTotal = event.clientY - pointerDown.y;

  if (Math.hypot(dxTotal, dyTotal) <= 2) return;

  const dx = event.clientX - (pointerDown.lastX ?? pointerDown.x);
  const dy = event.clientY - (pointerDown.lastY ?? pointerDown.y);

  const now = performance.now();
  const dt = Math.max(12, now - (pointerDown.lastTime ?? pointerDown.time));

  pointerDown.lastX = event.clientX;
  pointerDown.lastY = event.clientY;
  pointerDown.lastTime = now;
  pointerDown.dragged = true;

  stopInteractionTween();

  if (pointerDown.mode === "pan") {
    atomYawVelocity = 0;
    viewTiltVelocity.set(0, 0);
    tableYawVelocity = 0;
    panCameraByScreenDelta(dx, dy);
    return;
  }

  const speedBoost = THREE.MathUtils.clamp(16 / dt, 0.45, 1.9);

  if (isAtomViewActive()) {
    const deltaYaw = -dx * ATOM_DRAG_YAW_SPEED;
    const deltaTheta = -dy * ATOM_DRAG_THETA_SPEED;
    rotateAtomCamera(deltaYaw, deltaTheta);

    // Store radians per second, limiting fast flicks for continuous rotation.
    atomYawVelocity = THREE.MathUtils.clamp(deltaYaw * 1000 / dt, -2, 2);
    atomThetaVelocity = THREE.MathUtils.clamp(deltaTheta * 1000 / dt, -2, 2);
    return;
  }

  const deltaYaw = -dx * FULL_VIEW_YAW_SPEED;
  const deltaPitch = -dy * DRAG_TILT_SPEED;

  tableYaw += deltaYaw;
  viewTilt.y += deltaPitch;
  applyViewFromTilt();

  tableYawVelocity = THREE.MathUtils.clamp(deltaYaw * speedBoost, -0.12, 0.12);
  viewTiltVelocity.set(0, THREE.MathUtils.clamp(deltaPitch * speedBoost, -0.12, 0.12));
}, { passive: true });

renderer.domElement.addEventListener("pointerup", finishPointer, { passive: true });
/*renderer.domElement.addEventListener("pointercancel", event => {
  activePointers.delete(event.pointerId);
  pointerDown = null;
  if (activePointers.size === 0) multiTouchInProgress = false;
}, { passive: true });*/

renderer.domElement.addEventListener("pointercancel", event => {
  if (isAtomViewActive()) stopAtomCamera();
  activePointers.delete(event.pointerId);
  pointerDown = null;

  if (activePointers.size < 2) {
    touchGesture = null;
  }

  if (activePointers.size === 0) {
    multiTouchInProgress = false;
  }
}, { passive: true });

renderer.domElement.addEventListener("wheel", handleWheel, { passive: false });

window.addEventListener("gesturestart", event => event.preventDefault(), { passive: false });
window.addEventListener("gesturechange", event => event.preventDefault(), { passive: false });
window.addEventListener("gestureend", event => event.preventDefault(), { passive: false });
window.addEventListener("resize", () => {
  const aspect = window.innerWidth / window.innerHeight;
  camera.left = -frustum * aspect / 2;
  camera.right = frustum * aspect / 2;
  camera.top = frustum / 2;
  camera.bottom = -frustum / 2;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

applyViewFromTilt(DEFAULT_CAMERA_DISTANCE);
createLightsAndFloor();
createTiles();
createSeriesPlaceholder("lanthanide", 6, 1);
createSeriesPlaceholder("actinide", 7, 2);
createCategoryLegendOnTable();
createSeriesGuide("란타넘족", 8, palette.lanthanide);
createSeriesGuide("악티늄족", 9, palette.actinide);
runSelfTests();
animate();
