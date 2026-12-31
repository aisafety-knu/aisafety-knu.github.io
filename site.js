"use strict";
const $=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
const svg=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pages={members:'Members',projects:'Research Projects',publications:'Publications',patents:'Patents',awards:'Awards'};
const labels={projects:'Project',awards:'Award',patents:'Patent',publications:'Publication'};
const kinds={projects:['Ongoing','Completed'],publications:['Journal','Conference'],patents:['Domestic','International'],awards:['Award','Certificate']};
const patentStatuses=['Granted','Application'];
const publicationGroups={Journal:['KCI','SCI','BK21 Conference'],Conference:['Domestic','International']};
const classification=r=>r.index==='BK21 Conference'?r.index:r.index?r.index+' Journal':r.scope?r.scope+' Conference':r.type;
const workTitle=s=>/[가-힣]/.test(s)?'<span lang="ko">'+esc(s)+'</span>':esc(s);
const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function date(value,long=false){
  const [y,m,d]=value.split('-');
  return monthNames[Number(m)-1]+' '+(d&&long?Number(d)+', ':'')+y;
}
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
$('#year').textContent=today.slice(0,4);
const list=[];
const fundingText=r=>r.fundingThousandKRW==null?'':r.fundingThousandKRW.toLocaleString('ko-KR')+'천원';
function normalize(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ')}
for(const [category,items] of Object.entries(records)){
  for(const item of items){
    item.category=category;
    if(category==='projects'&&!item.type)item.type=today>item.end?'Completed':today<item.date?'Upcoming':'Ongoing';
    item.search=normalize([pages[category],item.title,item.searchTitle,item.keywords,item.authors,item.authorsKo,item.correspondingAuthor,item.role,item.type,item.index,item.scope,item.jurisdiction,item.work,item.institution,item.agency,item.fundingThousandKRW,fundingText(item),item.applicant,item.summary,item.application,item.grant,item.venue,item.venueKo,item.detail,item.printISSN,item.onlineISSN,item.organizer,item.region,item.date,item.end,item.filed,item.doi].join(' '));
    list.push(item);
  }
}
list.sort((a,b)=>b.date.localeCompare(a.date));
const find=id=>list.find(r=>r.id===id);
const matches=(r,term)=>normalize(term).trim().split(/ +/).every(t=>r.search.includes(t));
const page=$('#page'),home=$('#home-view'),finder=$('#finder'),details=$('#details');
const news=[
 {id:'publication-47',copy:'김동휘·류권상 연구팀은 VR 리듬 게임 속 아바타의 움직임을 분석해 등록된 사용자 중 누가 게임을 하고 있는지 식별하는 방법을 정보보호학회논문지에 발표했습니다.'},
 {id:'publication-48',copy:'유하늘·류권상 연구팀은 개인을 구별하는 얼굴 특징을 선택적으로 교란해 딥페이크 얼굴 교체를 막는 기법을 정보보호학회논문지에 발표했습니다.'},
 {id:'patent-25',copy:'윤태준·이재웅·임성우·류권상 연구팀은 입력 이미지와 복원 이미지의 차이를 이용해 변조된 영역을 찾는 기술을 개발했습니다. 출원인은 국립공주대학교 산학협력단입니다.'},
 {id:'patent-24',copy:'서채은·류권상이 개발한 확산 모델 학습 장치와 이미지 생성 장치에 대해 국립공주대학교 산학협력단이 특허를 출원했습니다.'},
 {id:'patent-23',copy:'유하늘·류권상이 발명한 보호 이미지 생성 장치와 방법에 대해 국립공주대학교 산학협력단이 특허를 출원했습니다.'},
 {id:'publication-1',copy:'강현성·윤태준·이재웅·류권상 연구팀이 학습 데이터의 구성이 처음 보는 AI 생성 이미지의 탐지 성능에 미치는 영향을 분석해 정보보호학회논문지에 발표했습니다.'},
 {id:'award-7',copy:'유하늘·류권상 연구팀이 사전 학습된 인코더를 활용해 딥페이크 얼굴 교체를 방어하는 기법인 FoundDef로 정보보호학회장상을 받았습니다.'},
 {id:'patent-7',headline:'디노이징 네트워크와 심층신경망을 동시에 훈련하는 적대적 학습 기술 특허 등록',copy:'류권상·최대선이 발명한 적대적 학습 장치와 방법, 프로그램 기록매체에 관한 특허가 숭실대학교 산학협력단 명의로 등록됐습니다.'},
 {id:'award-6',copy:'유하늘·류권상 연구팀이 「최적화 기반 신원 특징 집중 교란을 통한 딥페이크 얼굴 교체 능동 방어 기법」으로 장려상을 받았습니다.'},
 {id:'patent-22',headline:'U.S. patent application filed for a method of processing embeddings for image generation',copy:'The application names Gwonsang Ryu and Chaeun Seo as inventors. It was filed on September 9, 2026, under application number 19/801,290.'},
 {id:'publication-10',copy:'김동휘·류권상 연구팀이 메타버스에서 아바타가 서명할 때 나타나는 동작 특성으로 사용자를 인증하는 연구를 정보보호학회논문지에 발표했습니다.'},
 {id:'award-5',copy:'강현성·윤태준·이재웅·류권상 연구팀이 「학습 도메인 구성에 따른 AI 생성 이미지 탐지 일반화 성능 분석」으로 정보보호학회장상을 받았습니다.'},
 {id:'project-17',scope:'Domestic',headline:'개인정보보호위원회 지원으로 실시간 딥페이크 억제 기술 개발 착수',copy:'국립공주대학교 연구팀이 개인정보의 무단 도용을 막기 위해 이미지에 미세한 노이즈를 넣어 딥페이크 생성을 억제하는 기술을 연구합니다.'},
 {id:'publication-18',headline:'Study tests language models for backdoors in federated learning',copy:'The study examines the robustness of language models trained across multiple participants.'},
 {id:'publication-32',headline:'Study on passkey registration published in the IFIP SEC 2024 proceedings',copy:'Donghyun Kim, Seungmin Kim, Gwonsang Ryu and Daeseon Choi examined the security of passkey registration.'}
];
const domesticLabels={publications:'논문',patents:'특허',awards:'수상',projects:'연구과제'};
function newsBadge(r,label){
  if(r.category==='publications'){
    if(r.index==='KCI')return 'KCI 논문';
    if(r.index)return classification(r);
    if(r.scope)return r.scope==='Domestic'?'국내 학술대회':classification(r);
  }
  if(r.category==='patents'){
    if(r.jurisdiction==='Domestic'){
      const status={Application:'출원',Granted:'등록'}[r.type];
      return status?'국내 특허 '+status:'국내 특허';
    }
    if(r.jurisdiction==='International'){
      const status={Application:'Application',Granted:'Granted'}[r.type];
      return status?'International Patent '+status:'International Patent';
    }
  }
  return label;
}
function domesticHeadline(r){
  if(r.category==='awards')return r.venue+' '+r.title+' 수상';
  if(r.category==='patents')return '「'+r.title+'」 특허 '+(r.type==='Granted'?'등록':'출원');
  if(r.category==='publications')return '「'+r.title+'」 '+(r.type==='Conference'?'발표':'게재');
  return r.title;
}
function newsRows(){
  $('#news-items').innerHTML=news.map((story,i)=>{
    const r=find(story.id),k=r.category;
    const scope=story.scope||r.jurisdiction||r.scope||(r.paper&&find(r.paper)?.scope);
    const ko=scope?scope==='Domestic':r.index==='KCI';
    const label=(ko?domesticLabels:labels)[k];
    const stamp=ko?r.date.slice(0,4)+'년 '+Number(r.date.slice(5,7))+'월':date(r.date);
    const headline=story.headline||(ko?domesticHeadline(r):r.title);
    const action=ko?label+' 상세 보기':'View '+label.toLowerCase()+' details';
    return '<article lang="'+(ko?'ko':'en')+'"'+(i>=4?' hidden':'')+'>'+
      '<button class="news-item" aria-controls="story-'+i+'" aria-expanded="false">'+
      '<time datetime="'+r.date+'">'+stamp+'</time><span class="tag '+k+(k==='patents'&&r.type==='Granted'?' issued':'')+'">'+esc(newsBadge(r,label))+'</span>'+
      '<strong>'+esc(headline)+'</strong>'+svg('chevron')+'</button>'+
      '<div class="news-body" id="story-'+i+'" hidden><p>'+esc(story.copy)+'</p>'+
      '<button class="link" data-record="'+r.id+'">'+action+'</button></div></article>';
  }).join('');
}
newsRows();
$('#all-news').onclick=e=>{
  const b=e.currentTarget,open=b.getAttribute('aria-expanded')==='false';
  b.setAttribute('aria-expanded',open);
  b.innerHTML=(open?'Show less':'View all news')+svg(open?'chevron':'more');
  all('#news-items article').slice(4).forEach(el=>el.hidden=!open);
};
function setMenu(open){
  $('#nav').classList.toggle('open',open);
  const btn=$('#hamburger');
  btn.setAttribute('aria-expanded',open);
  btn.setAttribute('aria-label',open?'Close menu':'Open menu');
  btn.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
$('#hamburger').onclick=()=>setMenu(!$('#nav').classList.contains('open'));
$('.skip').onclick=e=>{e.preventDefault();$('#content').focus()};
function header(key){
  return '<section class="page-hero"><div class="wrap"><div class="crumb"><a href="#home">Home</a><i>/</i>'+pages[key]+'</div><h1>'+pages[key]+'</h1></div></section>';
}
const faculty={
  name:'Gwonsang Ryu',nameKo:'류권상',role:'Assistant Professor',department:'Department of Artificial Intelligence',
  degree:'Ph.D. in Engineering',email:'gsryu@kongju.ac.kr',
  bio:'I study AI security and safety. My research focuses on preventing the misuse of personal images in deepfakes and making generative AI systems more resilient to attacks.'
};
const researchers=[
  {name:'Hyeonseong Kang',nameKo:'강현성',role:'Incoming Master’s Student'},
  {name:'Taejun Yun',nameKo:'윤태준',role:'Undergraduate Researcher'},
  {name:'Haneul Yu',nameKo:'유하늘',role:'Undergraduate Researcher'},
  {name:'Dongmin Park',nameKo:'박동민',role:'Undergraduate Researcher'},
  {name:'Hyunjun Lee',role:'Undergraduate Researcher'}
];
const members=[faculty,...researchers];
for(const person of members){
  person.slug=person.name.toLowerCase().replaceAll(' ','-');
  person.group=person===faculty?'Faculty':'Researchers';
  person.search=normalize(['Members',person.group,person.name,person.nameKo,person.role,person.department,person.degree,person.email,person.bio].join(' '));
}
function showMembers(){
  page.innerHTML=header('members')+'<div class="wrap directory">'+
    '<section aria-labelledby="faculty-heading"><h2 id="faculty-heading">Faculty</h2>'+
    '<article class="member faculty-profile" id="member-'+faculty.slug+'">'+
    '<div class="faculty-identity"><h3>'+esc(faculty.name)+'</h3><p class="member-role">'+esc(faculty.role)+'</p>'+
    '<p>'+esc(faculty.department)+'</p><p>'+esc(faculty.degree)+'</p></div>'+
    '<div class="faculty-intro"><p>'+esc(faculty.bio)+'</p>'+
    '<a class="link" href="mailto:'+esc(faculty.email)+'">'+svg('mail')+esc(faculty.email)+'</a></div></article></section>'+
    '<section aria-labelledby="researchers-heading"><h2 id="researchers-heading">Researchers</h2>'+
    '<ul class="researchers">'+researchers.map(person=>
      '<li class="member" id="member-'+person.slug+'"><h3>'+esc(person.name)+'</h3><p>'+esc(person.role)+'</p></li>'
    ).join('')+'</ul></section></div>';
}
function status(r){
  return '<span class="tag '+(r.type==='Granted'||r.type==='Ongoing'?'granted':r.type==='Conference'?'conference':r.category==='awards'?'awards':r.type==='Review Article'?'review':'')+'">'+classification(r)+'</span>';
}
const projectFields=r=>[['수행기관',r.institution],['지원기관',r.agency],['역할 (류권상)',r.role],['총 연구비',fundingText(r)]];
const showDoi=paper=>!(paper.type==='Conference'&&paper.scope==='Domestic');
function doiValue(paper){
  if(!paper.doi)return '<span class="doi-missing">Not listed</span>';
  const id=paper.doi.replace('https://doi.org/','');
  const destination=paper.publisherUrl||paper.doi;
  return '<a class="doi-link" href="'+esc(destination)+'" target="_blank" rel="noopener noreferrer" aria-label="DOI '+esc(id)+' (opens in a new tab)">'+esc(id)+'<span aria-hidden="true">↗</span></a>';
}
function renderRow(r){
  let first,second,stamp=date(r.date);
  if(r.category==='publications'){
    return '<article class="row paper-row">'+
      '<div class="side">'+status(r)+'<time>'+stamp+'</time></div>'+
      '<div class="main-copy"><h3><button class="paper-title" data-record="'+r.id+'" aria-haspopup="dialog">'+workTitle(r.title)+'</button></h3>'+
      '<p>'+workTitle(r.authors)+'</p><p class="secondary">'+workTitle(r.venue)+'</p>'+
      (showDoi(r)?'<p class="doi-line"><span class="doi-label">DOI</span>'+doiValue(r)+'</p>':'')+'</div>'+
      '<span class="row-icon">'+svg('more')+'</span></article>';
  }else if(r.category==='projects'){
    stamp=r.date.slice(0,4)===r.end.slice(0,4)?date(r.date).split(' ')[0]+' – '+date(r.end):r.date.slice(0,4)+' – '+r.end.slice(0,4);
  }else if(r.category==='patents'){
    first=r.authors;second=r.jurisdiction+' · '+(r.region==='International (PCT)'?'PCT':r.region)+' · '+(r.grant||r.application);
  }else{
    first=r.work;second=r.venue;
  }
  const info=r.category==='projects'
    ? '<span class="project-info" lang="ko">'+projectFields(r).map(([label,value])=>'<span><span class="project-label">'+label+'</span>'+esc(value)+'</span>').join('')+'</span>'
    : '<p>'+workTitle(first)+'</p><p class="secondary">'+workTitle(second)+'</p>';
  return '<button class="row" data-record="'+r.id+'" aria-haspopup="dialog"><span class="side">'+status(r)+'<time>'+stamp+'</time></span><span class="main-copy"><h3>'+workTitle(r.title)+'</h3>'+info+'</span><span class="row-icon">'+svg('more')+'</span></button>';
}
function archive(key,params){
  const data=records[key];
  const patents=key==='patents',projects=key==='projects';
  const options=projects?kinds.projects:['All',...kinds[key].filter(k=>data.some(r=>(patents?r.jurisdiction:r.type)===k))];
  const type=options.includes(params.get('type'))?params.get('type'):options[0];
  let chosen=type,limit=10;
  const yearLabel=key==='projects'?'Start year':key==='patents'?'Filing or grant year':'Year';
  page.innerHTML=header(key)+'<section class="archive wrap"><div class="toolbar"><div class="tabs" role="group" aria-label="Filter by type">'+options.map(t=>'<button class="tab" data-type="'+t+'" aria-pressed="'+(t===type)+'">'+(t==='Application'?'Applications':t)+'</button>').join('')+'</div><div class="filters"><label class="select"><select id="year-filter" aria-label="'+yearLabel+'"></select>'+svg('chevron')+'</label><label class="field">'+svg('search')+'<input type="search" id="keyword" aria-label="Search '+pages[key]+'" placeholder="Search '+(key==='projects'?'projects':key)+'" autocomplete="off"></label></div></div><div class="found"><span id="count" role="status"></span><button class="link" id="reset" hidden>Reset filters</button></div><div class="result-list"></div><button class="btn subtle" id="load">Show more</button></section>';
  const query=$('#keyword'),year=$('#year-filter');
  if(key==='awards'&&options.length===2){
    $('.tabs').remove();
    $('.toolbar').prepend($('.found'));
    $('.archive').classList.add('award-list');
  }
  const papers=key==='publications';
  const groups=()=>patents?patentStatuses:papers?publicationGroups[chosen]||[]:[];
  const initialGroup=params.get('group')||(patents?params.get('type'):'');
  let sub=groups().includes(initialGroup)?initialGroup:'';
  if(papers||patents){
    if(papers)$('.archive').classList.add('papers');
    if(patents)$('.tabs').setAttribute('aria-label','Patent jurisdiction');
    $('.toolbar').insertAdjacentHTML('afterend','<div id="subgroups" role="group" aria-label="'+(patents?'Patent status':'Publication category')+'" hidden></div>');
  }
  function drawFilters(selectedYear=year.value){
    const rows=papers&&chosen==='Conference'?data.filter(r=>r.type==='Conference'):data;
    const years=[...new Set(rows.map(r=>r.date.slice(0,4)))];
    year.replaceChildren(new Option('All years',''),...years.map(y=>new Option(y,y)));
    if(years.includes(selectedYear))year.value=selectedYear;
    if(!papers&&!patents)return;
    const panel=$('#subgroups');
    panel.hidden=!groups().length;
    panel.innerHTML=['',...groups()].map(v=>'<button class="subtab" data-group="'+v+'" aria-pressed="'+(v===sub)+'">'+(v==='Application'?'Applications':v||(patents?'All statuses':'All'))+'</button>').join('');
    panel.querySelectorAll('button').forEach(b=>b.onclick=()=>{sub=b.dataset.group;refresh()});
  }
  if(papers)query.placeholder='Search papers';
  if(matchMedia('(max-width: 420px)').matches)query.placeholder='Search';
  query.value=params.get('q')||'';
  function refresh(more=false){
    if(!more)limit=10;
    const q=query.value.trim();
    const filtered=data.filter(r=>{
      if(!r.date.startsWith(year.value)||!matches(r,q))return false;
      if(patents)return (chosen==='All'||r.jurisdiction===chosen)&&(!sub||sub===r.type);
      if(chosen==='All')return true;
      if(!papers)return chosen===r.type;
      const group=chosen==='Journal'?r.index:r.scope;
      return groups().includes(group)&&(!sub||sub===group);
    });
    const url=new URLSearchParams();
    if(q)url.set('q',q);
    if(chosen!=='All')url.set('type',chosen);
    if(sub)url.set('group',sub);
    if(year.value)url.set('year',year.value);
    history.replaceState(null,'','#'+key+(url.size?'?'+url:''));
    all('.tab').forEach(t=>t.setAttribute('aria-pressed',chosen===t.dataset.type));
    all('.subtab').forEach(t=>t.setAttribute('aria-pressed',sub===t.dataset.group));
    const n=filtered.length;
    $('#count').textContent=n+' '+(n===1?'result':'results');
    $('#reset').hidden=projects ? !q&&!year.value : !url.size;
    $('#load').hidden=limit>=n;
    $('.result-list').innerHTML=n?filtered.slice(0,limit).map(renderRow).join(''):'<div class="empty">'+svg('search')+'<h3>No matching results</h3><p>Try another keyword or reset the filters.</p></div>';
    if(more)all('button.row,.paper-title')[limit-10]?.focus({preventScroll:true});
  }
  $('#load').onclick=()=>{limit+=10;refresh(true)};
  $('#reset').onclick=()=>{
    year.value='';query.value='';sub='';
    if(!projects)chosen=options[0];
    drawFilters();refresh();query.focus();
  };
  query.oninput=year.onchange=()=>refresh();
  all('.tab').forEach(b=>b.onclick=()=>{chosen=b.dataset.type;if(!patents)sub='';drawFilters();refresh()});
  drawFilters(params.get('year'));
  refresh();
}
function route(){
  const [key,options]=location.hash.slice(1).split('?');
  const isHome=!Object.hasOwn(pages,key);
  home.hidden=!isHome;
  page.hidden=isHome;
  page.replaceChildren();
  setMenu(false);
  for(const dialog of [finder,details])if(dialog.open)dialog.close();
  document.title=isHome?'AISafetyLab | Kongju National University':pages[key]+' | AISafetyLab';
  all('nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(!isHome){
    const params=new URLSearchParams(options);
    if(key==='members'){
      showMembers();
      const match=members.find(m=>m.slug===params.get('focus'));
      if(match){
        const entry=document.getElementById('member-'+match.slug);
        entry.tabIndex=-1;
        entry.addEventListener('blur',()=>entry.removeAttribute('tabindex'),{once:true});
        entry.focus({preventScroll:true});
        entry.scrollIntoView({block:'center',behavior:'instant'});
        return;
      }
      if(options)history.replaceState(null,'','#members');
    }else archive(key,params);
  }
  window.scrollTo({top:0,left:0,behavior:'instant'});
}
window.addEventListener('hashchange',()=>{route();if(!page.contains(document.activeElement))$('#content').focus({preventScroll:true})});
route();

function showMatches(){
 const q=$('#query').value.trim();
 const hits=list.filter(r=>matches(r,q));
 const people=members.filter(person=>matches(person,q));
 const total=people.length+hits.length;
 $('#matches').innerHTML=!q?'<p>Browse by section</p><div class="quicklinks">'+Object.entries(pages).map(([key,title])=>'<a href="#'+key+'">'+title+'</a>').join('')+'</div>':
 '<p role="status">'+(total?total+(total===1?' result':' results'):'No matching results. Try a different topic or name.')+'</p>'+
 people.map(person=>'<a class="hit" href="#members?focus='+person.slug+'"><small>'+person.group+' · '+esc(person.role)+'</small>'+esc(person.name)+'</a>').join('')+
 hits.map(r=>'<button class="hit" data-record="'+r.id+'"><small>'+(r.category==='publications'?classification(r):r.jurisdiction?r.jurisdiction+' Patent':pages[r.category])+' · '+date(r.date)+'</small>'+workTitle(r.title)+(r.work?' — '+workTitle(r.work):'')+'</button>').join('');
 $('#matches').scrollTop=0;
}
function openSearch(){
  setMenu(false);$('#query').value='';showMatches();
  finder.showModal();$('#query').focus();
}
$('#query').oninput=showMatches;
$('#open-search').onclick=openSearch;
function citation(p){
  return p.authors+' ('+p.date.slice(0,4)+'). '+p.title+(/[?.!]$/.test(p.title)?' ':'. ')+p.venue+(p.detail?', '+p.detail:'')+'.'+(p.doi?' '+p.doi:'');
}
function showDetails(id){
  const r=find(id);
  if(!r)return;
  const k=r.category;
  const rows=[],extra=[];
  if(k==='publications'){
    if(r.scope&&r.index)rows.push(['Scope',r.scope+' Conference']);
    const localNames=r.authorsKo?.split(', ')||[];
    const names=r.authors.split(', ').map((name,i)=>localNames[i]?name+' ('+localNames[i]+')':name);
    const corresponding=names[localNames.indexOf(r.correspondingAuthor)]||r.correspondingAuthor;
    const venue=r.venueKo?r.venueKo+' · '+r.venue:r.venue;
    rows.push([r.authorCount?'Authors ('+r.authorCount+')':'Authors',names.join(', ')],
      ['Corresponding author',corresponding],['Institution',r.institution],
      ['Venue',venue],['Details',r.detail],['Date',date(r.date,true)],
      ['ISSN',r.printISSN&&r.printISSN+' (print) · '+r.onlineISSN+' (online)']);
    if(showDoi(r))rows.push(['DOI',doiValue(r)]);
    if(showDoi(r)&&r.doi)extra.push('<a href="'+esc(r.publisherUrl||r.doi)+'" class="btn primary" target="_blank" rel="noopener">'+svg('book')+'View paper</a>');
    extra.push('<button class="btn subtle" id="copy">'+svg('copy')+'Copy citation</button>');
  }else if(k==='projects'){
    rows.push(['Period',date(r.date,true)+' – '+date(r.end,true)],...projectFields(r));
  }else if(k==='patents'){
    rows.push(['Inventors',r.authors],['Institution',r.institution],['Applicant',r.applicant],['Jurisdiction',r.jurisdiction+' ('+(r.region==='International (PCT)'?'PCT':r.region)+')'],['Filed',date(r.filed,true)],['Application no.',r.application]);
    if(r.grant)rows.push(['Granted',date(r.date,true)],['Patent no.',r.grant]);
  }else{
    rows.push([r.type==='Award'?'Paper':'Talk',r.work],['Authors',r.authors],['Event',r.venue],['Organizer',r.organizer],['Institution',r.institution],['Date',date(r.date)]);
    if(r.paper)extra.push('<button class="btn subtle" data-record="'+r.paper+'">'+svg('book')+'Paper details</button>');
  }
  if(k==='projects'){
    const tab=kinds.projects.includes(r.type)?r.type:kinds.projects[0];
    extra.push('<a href="#projects?type='+tab+'" class="btn subtle">'+svg('list')+tab+' projects</a>');
  }else{
    extra.push('<a href="#'+k+'" class="btn subtle">'+svg('list')+'All '+k+'</a>');
  }
  details.innerHTML='<div class="dialog-head"><span class="meta">'+status(r)+pages[k]+'</span><button class="icon-btn" aria-label="Close details" data-dismiss autofocus>'+svg('close')+'</button></div><h2 id="detail-title">'+workTitle(r.title)+'</h2>'+(r.summary?'<p>'+esc(r.summary)+'</p>':'')+'<dl class="facts">'+rows.filter(pair=>pair[1]).map(([a,b])=>'<div><dt>'+workTitle(a)+'</dt><dd>'+(a==='DOI'?b:workTitle(b))+'</dd></div>').join('')+'</dl><div class="actions">'+extra.join('')+'</div>';
  if(!details.open)details.showModal();
  details.scrollTop=0;
  details.querySelector('button').focus({preventScroll:true});
  if($('#copy'))$('#copy').onclick=async e=>{
    const button=e.currentTarget;
    try{
      await navigator.clipboard.writeText(citation(r));
      button.textContent='Citation copied';
      setTimeout(()=>button.innerHTML=svg('copy')+'Copy citation',2300);
    }catch{
      if(!$('#copy-text'))details.insertAdjacentHTML('beforeend','<textarea readonly aria-label="Citation" id="copy-text"></textarea>');
      $('#copy-text').value=citation(r);$('#copy-text').select();
    }
  };
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 const a=e.target.closest('a');
 if(!e.composedPath().includes($('header'))&&$('#nav').classList.contains('open'))setMenu(false);
 if(btn?.hasAttribute('data-dismiss'))btn.closest('dialog').close();
 if(btn?.dataset.record)showDetails(btn.dataset.record);
 if(btn?.classList.contains('news-item')){
   const next=btn.getAttribute('aria-expanded')==='false';
   btn.setAttribute('aria-expanded',next);btn.nextElementSibling.hidden=!next;
 }
 if(a?.hash?.startsWith('#')&&a.getAttribute('href').startsWith('#')&&!a.classList.contains('skip')){
    if(finder.open)finder.close();
    if(details.open)details.close();
    setMenu(false);
    if(a.hash===location.hash){e.preventDefault();route()}
 }
 if(e.target.tagName==='DIALOG'){
  const b=e.target.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close();
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav').classList.contains('open')){setMenu(false);$('#hamburger').focus()}
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!details.open&&!finder.open&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){
   e.preventDefault();openSearch();
 }
});

