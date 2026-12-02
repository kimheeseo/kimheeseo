/* Standalone, storage-free educational PV lab. Uses repository-owned Canvas 3D renderer. */
import * as T from '../native-3d.js';
import {OrbitControls} from '../native-3d.js';
await window.QuizMaterialReady;
const $=id=>document.getElementById(id);
const lab=$('solar-lab'),canvas=$('pv-canvas');
const facility=$('facility');
function visibility(){const on=facility.value==='imha';lab.hidden=!on;$('pv-entry').hidden=!on}
facility.addEventListener('change',visibility);visibility();
if(new URLSearchParams(location.search).get('facility')==='imha'){facility.value='imha';visibility();if(location.hash==='#solar-lab')requestAnimationFrame(()=>lab.scrollIntoView({block:'start'}))}
const rows={
manufacture:[
['실리콘 원료 정제','SiO₂를 환원하고 추가 정제해 태양전지용 고순도 폴리실리콘을 만든다.','석영·환원제·에너지 → 고순도 Si','화학적 정제와 증착으로 불순물을 줄인다.','금속 불순물은 재결합과 효율 저하를 일으킨다.'],
['단결정 잉곳 성장','용융 실리콘에서 단결정 원통을 성장시킨다.','폴리실리콘·종자결정 → 잉곳','CZ법은 종자결정을 회전·인상하며 결정화한다.','성장 온도와 속도, 산소 및 결함 관리가 중요하다.'],
['웨이퍼 절단','다이아몬드 와이어로 잉곳을 얇은 판으로 절단한다.','잉곳 → 웨이퍼·절단 손실','다중 와이어가 재료를 동시에 절단한다.','두께·미세균열·kerf 손실을 관리한다.'],
['셀 가공: 텍스처링','웨이퍼 표면의 미세 요철을 형성한다.','웨이퍼 → 텍스처 표면','표면 반사를 줄이고 빛의 흡수 기회를 늘린다.','결정 방향과 식각 균일도가 중요하다.'],
['셀 가공: 도핑·접합','대표적인 p형 실리콘 셀의 n형 에미터를 형성한다.','p형 웨이퍼·도핑원 → p-n 접합','접합의 내부 전기장이 생성된 전하의 분리를 돕는다.','TOPCon·HJT 등 구조와 공정은 서로 다르다.'],
['셀 가공: 반사방지막·패시베이션','반사 손실과 표면 재결합을 줄인다.','접합 웨이퍼 → 코팅 셀','광학 박막과 표면 결함 패시베이션을 적용한다.','막 두께·균일도·광학 특성을 관리한다.'],
['셀 가공: 전극 형성','앞뒤 접촉 전극으로 전하를 수집한다.','코팅 셀·전극 재료 → 완성 셀','금속 접촉과 집전선으로 외부 회로와 연결한다.','접촉저항·전극 음영·소성 조건을 관리한다.'],
['셀 스트링 연결','셀의 전극을 리본으로 접속해 직렬 스트링을 만든다.','완성 셀·리본 → 스트링','직렬 연결은 전압을 합산하며 병렬 연결은 전류를 합산한다.','미세균열·납땜 품질과 음영 영향을 확인한다.'],
['모듈 적층·라미네이션','유리·봉지재·셀·봉지재·백시트를 적층하고 진공·열로 접합한다.','스트링·유리·EVA/POE·백시트 → 모듈','봉지재가 셀을 밀봉한다. 프레임·정션박스는 후속 조립한다.','유리-유리 모듈은 후면 유리를 사용하기도 한다.'],
['검사 및 출하','EL·I-V·외관 및 안전 검사를 실시한다.','모듈 → 검사·등급 분류·출하','EL 영상은 일부 결함을, I-V는 전기 성능을 확인한다.','정격 출력과 검사 조건을 구별한다.']],
generation:[
['광자 입사','태양광이 반도체에 도달한다.','빛 → 흡수된 광자','에너지가 밴드갭 이상인 흡수 광자가 전자-정공 쌍을 만들 수 있다.','일사량과 온도에 따라 발전량이 달라진다.'],
['전자·정공 생성 및 분리','p-n 접합의 내부 전기장이 전하 분리를 돕는다.','흡수된 빛 → 분리된 전하','전자와 정공이 서로 다른 접촉으로 수집된다.','전자는 n측, 정공은 p측으로 수집되는 대표 모델이다.'],
['외부 회로 DC 발전','전극과 외부 부하를 연결해 직류 전력을 얻는다.','전하 수집 → DC 전력','외부 전자는 n측에서 부하를 거쳐 p측으로 이동하며 관습적 전류는 반대 방향이다.','개방회로에서는 전압만 생기며 지속적인 외부 전류는 흐르지 않는다.'],
['MPPT 및 인버터','태양광 직류를 최대전력점에서 취득해 교류로 변환한다.','PV DC → AC','전력전자 스위칭 및 필터링, 계통 동기화로 교류를 만든다.','일사·온도·음영에 따라 최대전력점이 변한다.']],
storage:[
['발전 및 부하 공급','태양광 전력은 인버터를 거쳐 AC 모선과 부하에 공급된다.','PV DC → AC 부하','수처리 펌프·제어실을 예시 부하로 연결한다.','출력은 kW, 누적 에너지는 kWh로 표시한다.'],
['잉여전력 충전','AC 모선의 잉여 전력으로 PCS가 배터리를 충전한다.','잉여 AC → PCS DC → 배터리','SOC가 증가하며 충전 손실과 용량 한계를 적용한다.','BMS는 셀 전압·온도 등을 감시한다.'],
['저장전력 방전','태양광 부족 시 배터리 전력을 PCS로 AC 변환한다.','배터리 DC → PCS AC → 부하','SOC 하한·PCS 출력 제한·효율을 반영한다.','SOC가 하한이면 추가 부족 전력은 계통에서 수전한다.'],
['계통 연계 및 역송','충전 후 남은 전력은 계통으로 송전하고 부족하면 수전한다.','AC 모선 ↔ 전력계통','가상 계통이 남은 전력 수급 차이를 보상한다.','실제 역송에는 접속 계약·보호계전·계통 조건이 필요하다.']]
};
const componentInfo={
'석영':['석영','실리콘 원료','SiO₂ → 환원 공정','규소를 얻기 위한 원료','정제 전 불순물 관리'],
'정제 장치':['정제 장치','고순도 실리콘 생산','금속급 Si → 폴리실리콘','대표적인 화학적 정제 과정','교육용 장치 개념도'],
'용융로':['용융로','고체 실리콘 용융','폴리실리콘 → 용탕','온도 제어 및 결정 성장','열·결정 결함 관리'],
'종자결정':['종자결정','결정 방향 제공','종자 + 용탕 → 단결정','인상 및 회전','성장속도 관리'],
'와이어':['다이아몬드 와이어','잉곳 절단','잉곳 → 웨이퍼','와이어 연마 절단','kerf·균열 관리'],
'웨이퍼':['웨이퍼','태양전지 기판','Si 잉곳 → 얇은 판','결정질 반도체','두께·결함 관리'],
'전극':['금속 전극','전하 집전','분리 전하 → 외부 회로','전기적 접촉','접촉저항과 차광'],
'유리':['전면 유리','광 투과 및 기계 보호','빛 → 셀','고투과 강화유리','파손·오염 관리'],
'봉지재':['봉지재','셀 밀봉 및 보호','적층재 → 접합체','열·압력으로 접합','수분·열화 관리'],
'백시트':['백시트','후면 보호·절연','모듈 내부 → 외부 보호','후면 절연재','유리-유리 구조도 존재'],
'인버터':['PV 인버터','DC를 AC로 변환','PV DC → AC','MPPT·스위칭·필터','정격과 효율'],
'배터리':['BESS 배터리','전기 에너지를 화학 에너지로 저장','DC ↔ 저장 에너지','충방전 시 전기화학 반응','SOC·온도·BMS'],
'PCS':['PCS','배터리용 양방향 전력변환','AC ↔ DC','양방향 인버터/정류','충방전 한계·효율'],
'펌프·제어실':['펌프·제어실','가상 수처리 AC 부하','AC → 구동·제어','모터 및 전원장치','부하 피크와 필수 부하'],
'전력계통':['전력계통','잔여 전력 송수전','AC ↔ 계통','계통 동기화·보호','연계 허가 및 보호 조건'],
'AC 모선':['AC 모선','전력 연결점','인버터·PCS·부하·계통','전력수지','실제 계통은 보호설비 필요']
};
let renderer;try{renderer=new T.WebGLRenderer({canvas})}catch(e){$('pv-caption').textContent='3D Canvas를 사용할 수 없습니다. 아래 단계와 설명은 열람 가능합니다.'}
const scene=new T.Scene();scene.background=new T.Color(0x10283d);const root=new T.Group();scene.add(root);const cam=new T.PerspectiveCamera(42,1,.1,180);const orbit=new OrbitControls(cam,canvas);orbit.minDistance=8;orbit.maxDistance=85;
const M=(color,opacity=1)=>new T.MeshStandardMaterial({color,opacity,transparent:opacity<1});
const B=(x,y,z,w,h,d,col,parent=root,opacity=1)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),M(col,opacity));o.position.set(x,y,z);parent.add(o);return o};
const Cy=(x,y,z,r,h,col,parent=root)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,h,14),M(col));o.position.set(x,y,z);parent.add(o);return o};
const Ball=(x,y,z,r,col)=>{const o=new T.Mesh(new T.SphereGeometry(r),new T.MeshBasicMaterial({color:col}));o.position.set(x,y,z);root.add(o);return o};
const V=a=>new T.Vector3(...a);
let anchors=[],motion=[],flows=[],tab='manufacture',step=0,selected=null,playing=false,t=0,phase=0,sim=false,soc=50,visible=false,last=0,lastMetrics=0;
const colors={si:0xaabdc9,cell:0x255aa4,metal:0xbcd5de,gold:0xffcf58,dc:0xffc653,ac:0x55c9ff,charge:0x62dca3,discharge:0xe5a7ff};
function mark(name,x,y,z){anchors.push({name,p:V([x,y,z])})}
function wire(a,b,color,r=.045){const v=V(b).sub(V(a));const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),new T.MeshBasicMaterial({color}));o.position.copy(V(a).add(V(b)).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());root.add(o);return o}
function flow(name,pts,color,count=5){const links=[];for(let i=1;i<pts.length;i++)links.push(wire(pts[i-1],pts[i],color,.055));const dots=Array.from({length:count},()=>Ball(0,0,0,.12,color));flows.push({name,pts:pts.map(V),links,dots})}
function panel(x,y,z,w=4,d=2.5,parent=root){const g=new T.Group();g.position.set(x,y,z);parent.add(g);B(0,0,0,w,.18,d,colors.metal,g);B(0,.12,0,w-.14,.08,d-.14,colors.cell,g);for(let i=1;i<6;i++)B(-w/2+i*w/6,.18,0,.025,.025,d-.15,0x9cbfdf,g);for(let i=1;i<4;i++)B(0,.18,-d/2+i*d/4,w-.15,.025,.025,0x9cbfdf,g);return g}
function base(w=18,d=10){B(0,-.3,0,w,.4,d,0x29495e);for(let x=-w/2+1;x<w/2;x+=2)B(x,-.08,0,.025,.02,d,0x436477)}
function chamber(x,y,z,w,h,d){B(x,y,z,w,.25,d,0x62798b);B(x-w/2,y+h/2,z,.18,h,d,0x728a9a);B(x+w/2,y+h/2,z,.18,h,d,0x728a9a);B(x,y+h,z,w,.25,d,0x9bb0bb);B(x,y+h/2,z-d/2,w,h,.12,0x436174)}
function cellLayers(){B(0,.45,0,5,.65,3.5,0x344f87);B(0,.85,0,5,.15,3.5,0x418eab);B(0,1.0,0,5,.1,3.5,0x62b8ce);for(let i=0;i<5;i++)B(-2+i,1.12,0,.055,.07,3.4,colors.metal);B(0,.05,0,5,.1,3.5,colors.metal)}
function machine(x,z,col){B(x,.85,z,2.6,1.7,2.1,col);B(x,1.25,z+1.07,1.35,.6,.07,0x173247);B(x,.35,z+1.08,.7,.12,.07,0x67cfb0)}
function view(){cam.position.set(15,12,19);orbit.target.set(0,1.1,0);orbit.update()}
function clear(){for(const o of [...root.children]){root.remove(o);o.traverse(q=>{q.geometry?.dispose();q.material?.dispose?.()})}anchors=[];motion=[];flows=[]}
function makeManufacture(){
 base();
 if(step===0){for(let i=0;i<12;i++){const o=new T.Mesh(new T.IcosahedronGeometry(.32+(i%3)*.14),M(i%2?0xe6e2d5:0xb8b8ae));o.position.set(-5+(i%4)*.6,.4+Math.floor(i/4)*.22,-1+(i%3)*.7);root.add(o)}chamber(0,.15,0,3,3,3);Cy(0,.9,0,.9,1.2,0x8c9fa8);for(let i=0;i<9;i++)B(4+i%3*.6,.25+Math.floor(i/3)*.2,0,.5,.25,.5,colors.si);flow('material',[[-3,.8,0],[-1.5,.8,0],[2,.8,0],[4,.8,0]],colors.gold);mark('석영',-4,2,0);mark('정제 장치',0,3.6,0);mark('고순도 Si',5,1.8,0)}
 else if(step===1){chamber(0,.15,0,5,4.2,4);Cy(0,.55,0,1.65,.85,0x637888);Cy(0,1.03,0,1.48,.15,0xf3a751);const ing=Cy(0,2.1,0,.83,1.9,colors.si);motion.push(p=>{ing.scale.y=.65+.35*p;ing.position.y=1.75+.45*p;ing.rotation.y=p*3});Cy(0,3.75,0,.15,1.2,colors.metal);mark('용융로',-2.6,2.2,0);mark('종자결정',0,4.5,0);mark('단결정 잉곳',2,2.8,0)}
 else if(step===2){const ing=Cy(-2,1,0,1,4,colors.si);ing.rotation.z=Math.PI/2;for(let i=0;i<7;i++){const w=B(-.8+i*.47,1,0,.055,2.25,2.25,0x91b8d2);motion.push(p=>w.position.x=-.8+i*.47+p*.55)}for(let i=0;i<5;i++){const line=B(-1.4+i*.45,1.1,0,.035,2.7,2.8,0xe8c46d,root,.28);motion.push(p=>line.position.y=1.1+.25*Math.sin(p*6.28))}mark('와이어',-1.5,3,0);mark('웨이퍼',2.9,2.3,0)}
 else if(step>=3&&step<=6){cellLayers();if(step===3){for(let i=0;i<7;i++)for(let j=0;j<5;j++){const o=new T.Mesh(new T.ConeGeometry(.23,.32,4),M(0x75b6d2));o.position.set(-2.1+i*.7,1.26,-1.35+j*.67);root.add(o);motion.push(p=>o.scale.y=.15+.85*p)}mark('미세 요철',0,2,0)}
 if(step===4){for(let i=0;i<7;i++){const o=Ball(-2+i*.65,2.7,0,.12,colors.gold);motion.push(p=>o.position.y=2.7-1.7*p)}mark('n형 에미터',-2.6,1.4,0);mark('p형 기판',2.6,.6,0)}
 if(step===5){const film=B(0,2.6,0,5,.11,3.5,0x5b9ddb,root,.5);motion.push(p=>film.position.y=2.6-1.43*p);mark('반사방지막',0,2.9,0)}
 if(step===6){const head=B(0,2,0,1,.7,3.5,0x8ba1b0);motion.push(p=>head.position.x=-2+4*p);mark('전극',0,2.1,1.8)}mark('웨이퍼',-3,.6,0)}
 else if(step===7){for(let i=0;i<4;i++){const g=panel(-5.4+i*3.6,.3,0,3,2.5);motion.push(p=>g.position.x=-5.4+i*3.6+(1-p)*(i-1.5)*.7)}for(let i=0;i<3;i++)for(let z of [-.6,.6])B(-3.6+i*3.6,.52,z,1.1,.04,.12,colors.gold);mark('셀 스트링',0,1.8,0);mark('전극',-3.6,.9,1.5)}
 else if(step===8){const ys=[.25,.52,.8,1.1,1.4],cols=[0x8095a8,0xaad8bd,colors.cell,0xaad8bd,0x8fdbeb],names=['백시트','봉지재','셀 스트링','봉지재','유리'];for(let i=0;i<5;i++){const g=i===2?panel(0,ys[i],0,5.8,3.6):B(0,ys[i],0,6,.14,3.8,cols[i],root,i===4?.45:1);motion.push(p=>{g.position.y=ys[i]+i*1.0*(1-p)});mark(names[i],-3.6+(i%2)*7.2,ys[i]+i*.8,0)}B(3.6,.4,1.3,.8,.6,.8,0x152c3d);mark('정션박스',4.1,1.4,1.3)}
 else {chamber(-3,.15,0,4,3,4);const g=panel(0,.65,0,4,2.6);motion.push(p=>g.position.x=-3+7*p);const scanner=B(-3,2.4,0,.12,.16,3.5,0x7af0a7);motion.push(p=>scanner.position.x=-4.5+3*p);machine(5,0,0x8da5b0);mark('EL·I-V 검사',-3,3.5,0);mark('출하',5,2.4,0)}
}
function makeGeneration(){
 base(17,10);cellLayers();mark('n형 에미터',-3,1.1,0);mark('p형 기판',3,.5,0);mark('전극',0,1.4,1.8);
 if(step<=2){const sun=Ball(-2,5,-2,.65,colors.gold);mark('입사광',-2,6,-2);for(let i=0;i<5;i++){const x=-2+i;flow('photon',[[x,4.5,-1],[x,1.15,0]],colors.gold,2)}}
 if(step>=1){for(let i=0;i<5;i++){const x=-1.8+i*.9;const e=Ball(x,.68,0,.13,0x55c9ff),h=Ball(x,.68,.35,.13,0xff7390);motion.push(p=>{e.position.y=.65+.48*p;h.position.y=.65-.48*p})}}
 if(step>=2){machine(5,0,0x8199a4);mark(step===2?'외부 부하':'인버터',5,2.4,0);flow('electron',[[2.5,1.1,0],[4,1.1,0],[5,1.1,0],[5,.2,1.8],[-2.5,.2,1.8],[-2.5,.1,0]],colors.ac,10)}
 if(step===3){machine(5,-3,0x536e85);mark('AC 출력',5,2.4,-3);flow('ac',[[5,1.2,0],[5,1.2,-3]],colors.ac)}
}
function makeStorage(){
 base(22,12);for(let i=0;i<2;i++){const g=panel(-8,.75,-1+i*2.8,3.1,2.3);g.rotation.x=-.18}mark('PV 모듈',-8,2.1,0);machine(-4,0,0x758f9b);mark('인버터',-4,2.4,0);
 B(0,.35,0,1.4,.45,6,0x597a8d);mark('AC 모선',0,1.4,0);machine(4,-2.6,0x7e9ba6);mark('PCS',4,2.5,-2.6);B(8,1,-2.6,3.4,2,2.4,0x7b8d98);for(let i=0;i<4;i++)B(6.8+i*.8,1,-1.37,.64,1.5,.05,0x345866);mark('배터리',8,2.8,-2.6);
 machine(5,2.8,0x698e91);Cy(7, .65,2.8,.65,1.3,0x7bb5bc);mark('펌프·제어실',6,2.5,2.8);
 for(let x of [-1,1]){Cy(x,1.85,-4.6,.08,3.7,0xa3bdc3);B(x,3.5,-4.6,1.5,.08,.12,0x9caeb7)}mark('전력계통',0,4.4,-4.6);
 flow('pv',[[-6.4,1,0],[-4,1,0]],colors.dc);
 flow('generation',[[-4,1,0],[0,.8,0]],colors.ac);
 flow('load',[[0,.8,0],[0,.8,2.8],[5,1,2.8]],colors.ac);
 flow('charge',[[0,.8,0],[0,.8,-2.6],[4,1,-2.6],[8,1,-2.6]],colors.charge);
 flow('discharge',[[8,1,-2.6],[4,1,-2.6],[0,.8,-2.6],[0,.8,0]],colors.discharge);
 flow('export',[[0,.8,0],[0,.8,-4.6],[0,3.1,-4.6]],colors.ac);
 flow('import',[[0,3.1,-4.6],[0,.8,-4.6],[0,.8,0]],colors.ac);
}
function info(a){$('pv-info-title').textContent=a[0];$('pv-info').replaceChildren();['역할','입력 / 출력','핵심 원리','실무 포인트'].forEach((x,i)=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=x;dd.textContent=a[i+1];$('pv-info').append(dt,dd)})}
function selectComponent(name){selected=name;info(componentInfo[name]||[name,rows[tab][step][1],rows[tab][step][2],rows[tab][step][3],rows[tab][step][4]]);for(const b of document.querySelectorAll('#pv-labels button,#pv-components button'))b.classList.toggle('active',b.dataset.name===name)}
function button(txt,fn,cl='btn'){const b=document.createElement('button');b.type='button';b.className=cl;b.textContent=txt;b.addEventListener('click',fn);return b}
function build(){clear();selected=null;phase=0;t=0;view();if(tab==='storage'){const preset=[[850,50,50],[850,50,50],[0,45,60],[1000,25,95]][step];$('pv-irr').value=preset[0];$('pv-load').value=preset[1];soc=preset[2];$('pv-soc-input').value=soc;}if(tab==='manufacture')makeManufacture();else if(tab==='generation')makeGeneration();else makeStorage();
 $('pv-progress').textContent=(step+1)+' / '+rows[tab].length+' 단계';info(rows[tab][step]);$('pv-caption').textContent=rows[tab][step][0]+' · '+rows[tab][step][2];
 $('pv-note').textContent=tab==='storage'?'노랑 DC · 하늘색 AC · 초록 충전 · 보라 방전. 입자 방향은 전력 전달 방향을 뜻하며 교류 전자의 순이동을 뜻하지 않습니다.':'교육용 단순화 모형 · 실제 치수, 입자 크기, 공정 시간과 비례하지 않습니다.';
 $('pv-steps').replaceChildren(...rows[tab].map((r,i)=>button((i+1)+'. '+r[0],()=>{step=i;build()},'btn'+(i===step?' active':''))));
 $('pv-labels').replaceChildren();$('pv-components').replaceChildren();
 for(const a of anchors){const b=button(a.name,()=>selectComponent(a.name),'');b.dataset.name=a.name;a.el=b;$('pv-labels').append(b);const c=button(a.name,()=>selectComponent(a.name));c.dataset.name=a.name;$('pv-components').append(c)}
 $('pv-sim').hidden=tab!=='storage';$('pv-prev').disabled=step===0;$('pv-next').disabled=step===rows[tab].length-1;
 if(tab==='storage')updateMetrics();draw();
}
function setTab(v){tab=v;step=0;playing=false;sim=false;syncControls();for(const b of $('pv-tabs').querySelectorAll('button')){b.classList.toggle('active',b.dataset.tab===v);b.setAttribute('aria-pressed',String(b.dataset.tab===v))}build()}
function syncControls(){$('pv-play').textContent=playing?'⏸ 일시정지':'▶ 자동 재생';$('pv-play').classList.toggle('active',playing);$('pv-sim-run').textContent=sim?'⏸ 시간 정지':'▶ 시간 진행'}
function calc(dt=0){const irr=+$('pv-irr').value,load=+$('pv-load').value,pvDC=100*irr/1000,pv=pvDC*.97,delta=pv-load,dtH=dt/60,head=Math.max(0,(95-soc)*215/100),available=Math.max(0,(soc-10)*215/100);const charge=delta>0?Math.min(delta,50,dtH?head/(.95*dtH):head>1e-7?50:0):0,discharge=delta<0?Math.min(-delta,50,dtH?available*.95/dtH:available>1e-7?50:0):0;const grid=delta-charge+discharge;const next=Math.min(95,Math.max(10,soc+(charge*.95-discharge/.95)*dtH/215*100));return{irr,load,pvDC,pv,charge,discharge,grid,next}}
function updateMetrics(){const a=calc();$('pv-irr-value').textContent=a.irr+' W/m²';$('pv-load-value').textContent=a.load+' kW';$('pv-soc-input-value').textContent=$('pv-soc-input').value+'%';const values=[['PV DC',a.pvDC],['PV AC',a.pv],['부하',a.load],['충전 AC',a.charge],['방전 AC',a.discharge],[a.grid>=0?'계통 송전':'계통 수전',Math.abs(a.grid)]];
 $('pv-metrics').replaceChildren(...values.map(([name,n])=>{const d=document.createElement('div'),b=document.createElement('b');d.textContent=name;b.textContent=n.toFixed(1)+' kW';d.append(b);return d}));$('pv-soc-fill').style.width=soc+'%';$('pv-soc-fill').parentElement.setAttribute('aria-valuenow',soc.toFixed(1));$('pv-balance').textContent='SOC '+soc.toFixed(1)+'% · '+(a.pv>0?'발전 중':'발전 없음')+' · '+(a.charge>0?'충전 중':a.discharge>0?'방전 중':'배터리 대기')+' · 부하 '+(a.load>0?'공급 중':'없음')+' · AC 전력수지 오차 '+(a.pv+a.discharge+Math.max(-a.grid,0)-a.load-a.charge-Math.max(a.grid,0)).toFixed(3)+' kW';
 return a}
function project(p,w,h){const fw=orbit.target.clone().sub(cam.position).normalize(),rt=new T.Vector3(-fw.z,0,fw.x).normalize(),up=new T.Vector3(rt.y*fw.z-rt.z*fw.y,rt.z*fw.x-rt.x*fw.z,rt.x*fw.y-rt.y*fw.x);const d=p.clone().sub(cam.position),dot=(x,y)=>x.x*y.x+x.y*y.y+x.z*y.z,z=dot(d,fw),f=h/(2*Math.tan(cam.fov*Math.PI/360));return z>.1?[w/2+dot(d,rt)*f/z,h/2-dot(d,up)*f/z]:null}
function draw(){if(!renderer||lab.hidden)return;const r=canvas.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height);if(w<2||h<2)return;if(canvas.width!==w||canvas.height!==h){renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}orbit.update();renderer.render(scene,cam);for(const a of anchors){const p=project(a.p,w,h);a.el.hidden=!p||p[0]<0||p[0]>w||p[1]<0||p[1]>h;if(p){a.el.style.left=p[0]+'px';a.el.style.top=p[1]+'px'}}}
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.1,(now-(last||now))/1000);last=now;if(lab.hidden||!visible||document.hidden)return;const speed=+$('pv-speed').value; if(playing){t+=dt*speed;phase+=dt*speed;if(phase>=8){if(step<rows[tab].length-1){step++;build()}else{playing=false;syncControls()}}}if(tab==='storage'&&sim){soc=calc(dt*speed).next}
 const a=tab==='storage'?calc():null;const active=a?{pv:a.pvDC,generation:a.pv,load:a.load,charge:a.charge,discharge:a.discharge,export:Math.max(0,a.grid),import:Math.max(0,-a.grid)}:null;
 for(const f of flows){const on=!active||active[f.name]>1e-6;for(const o of f.links)o.visible=on;f.dots.forEach((d,i)=>{d.visible=on;const pos=((t*.35+i/f.dots.length)%1)*(f.pts.length-1),j=Math.min(f.pts.length-2,Math.floor(pos));d.position.lerpVectors(f.pts[j],f.pts[j+1],pos-j)})}
 if(tab==='storage'&&sim&&!playing)t+=dt*speed;
 motion.forEach(fn=>fn((Math.sin(t*1.3-Math.PI/2)+1)/2));if(tab==='storage'&&now-lastMetrics>250){updateMetrics();lastMetrics=now}draw()
}
for(const b of $('pv-tabs').querySelectorAll('button'))b.onclick=()=>setTab(b.dataset.tab);
$('pv-prev').onclick=()=>{if(step>0){step--;build()}};$('pv-next').onclick=()=>{if(step<rows[tab].length-1){step++;build()}};$('pv-play').onclick=()=>{playing=!playing;syncControls()};$('pv-reset-view').onclick=()=>{view();draw()};$('pv-speed').oninput=()=>{$('pv-speed-label').textContent=$('pv-speed').value+'×'};
for(const id of ['pv-irr','pv-load'])$(id).oninput=()=>updateMetrics();$('pv-soc-input').oninput=()=>{soc=+$('pv-soc-input').value;updateMetrics()};$('pv-sim-run').onclick=()=>{sim=!sim;syncControls()};$('pv-sim-reset').onclick=()=>{sim=false;soc=50;$('pv-soc-input').value=50;$('pv-irr').value=850;$('pv-load').value=50;syncControls();updateMetrics()};
for(const b of document.querySelectorAll('[data-scenario]'))b.onclick=()=>{const p={sun:[850,50],cloud:[250,60],night:[0,45]}[b.dataset.scenario];$('pv-irr').value=p[0];$('pv-load').value=p[1];updateMetrics()};
if('IntersectionObserver'in window){new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)draw()},{rootMargin:'80px'}).observe(lab)}else visible=true;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){playing=false;sim=false}syncControls();build();requestAnimationFrame(tick);
