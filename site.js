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
const yearMonth=value=>value.slice(0,7).replace('-','.');
const recordDate=r=>r.category==='projects'?yearMonth(r.date)+' – '+yearMonth(r.end):yearMonth(r.date);
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
$('#year').textContent=today.slice(0,4);
const byId=new Map();
const fundingText=r=>r.fundingThousandKRW==null?'':r.fundingThousandKRW.toLocaleString('ko-KR')+'천원';
for(const [category,items] of Object.entries(records)){
  for(const item of items){
    item.category=category;
    if(category==='projects'&&!item.type)item.type=today>item.end?'Completed':today<item.date?'Upcoming':'Ongoing';
    byId.set(item.id,item);
  }
}
const find=id=>byId.get(id);
const page=$('#page'),home=$('#home-view');
const newsPreviewCount=5;
const news=[
 {id:'publication-47'},
 {id:'publication-48'},
 {id:'patent-25'},
 {id:'patent-24'},
 {id:'patent-23'},
 {id:'publication-1'},
 {id:'award-7'},
 {id:'patent-7',headline:'디노이징 네트워크와 심층신경망을 동시에 훈련하는 적대적 학습 기술 특허 등록'},
 {id:'award-6'},
 {id:'patent-22',headline:'U.S. patent application filed for a method of processing embeddings for image generation'},
 {id:'publication-10'},
 {id:'award-5'},
 {id:'project-17',scope:'Domestic',headline:find('project-17').agency+' 지원으로 실시간 딥페이크 억제 기술 개발 착수'},
 {id:'publication-18',headline:'Study tests language models for backdoors in federated learning'},
 {id:'publication-32',headline:'Study on passkey registration published in the IFIP SEC 2024 proceedings'}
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
    const stamp=yearMonth(r.date);
    const headline=story.headline||(ko?domesticHeadline(r):r.title);
    return '<article lang="'+(ko?'ko':'en')+'"'+(i>=newsPreviewCount?' hidden':'')+'>'+
      '<a class="news-item" href="#'+k+'?record='+r.id+'">'+
      '<time datetime="'+r.date+'">'+stamp+'</time><span class="tag '+k+(k==='patents'&&r.type==='Granted'?' issued':'')+'">'+esc(newsBadge(r,label))+'</span>'+
      '<strong>'+esc(headline)+'</strong>'+svg('chevron')+'</a></article>';
  }).join('');
}
newsRows();
$('#all-news').onclick=e=>{
  const b=e.currentTarget,open=b.getAttribute('aria-expanded')==='false';
  b.setAttribute('aria-expanded',open);
  b.innerHTML=(open?'Show less':'View all news')+svg(open?'chevron':'more');
  all('#news-items article').slice(newsPreviewCount).forEach(el=>el.hidden=!open);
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
function authorLine(paper){
  return paper.authors.split(/,\s*/).map((name,index)=>{
    let marks='';
    if(index===0||paper.coFirstAuthors?.includes(name)){
      const role=paper.coFirstAuthors?.length?'Co-first author':'First author';
      marks+='<span class="author-mark" aria-label="'+role+'">(1)</span>';
    }
    if(paper.correspondingAuthors?.includes(name))marks+='<span class="author-mark" aria-label="Corresponding author">(*)</span>';
    return marks?'<span class="marked-author">'+workTitle(name)+marks+'</span>':workTitle(name);
  }).join(', ');
}
function awardAuthors(award){
  return award.authors.split(/,\s*/).map(name=>'<span class="award-author">'+esc(name)+'</span>').join(', ');
}
function renderRow(r){
  let info;
  if(r.category==='publications'){
    info='<p class="authors">'+authorLine(r)+'</p><p class="secondary">'+workTitle(r.venue)+'</p>'+
      (showDoi(r)?'<p class="doi-line"><span class="doi-label">DOI</span>'+doiValue(r)+'</p>':'');
  }else if(r.category==='projects'){
    info='<div class="project-info" lang="ko">'+projectFields(r).map(([label,value])=>'<span><span class="project-label">'+label+'</span>'+esc(value)+'</span>').join('')+'</div>';
  }else if(r.category==='patents'){
    const region=r.region==='International (PCT)'?'PCT':r.region;
    info='<p>'+workTitle(r.authors)+'</p><p class="secondary">'+esc([r.jurisdiction,region,r.grant||r.application].join(' · '))+'</p>';
  }else{
    info=(r.authors?'<p class="award-authors">'+awardAuthors(r)+'</p>':'')+
      '<p>'+workTitle(r.work)+'</p><p class="secondary">'+workTitle(r.venue)+'</p>';
  }
  return '<article class="row" id="'+r.id+'" tabindex="-1" aria-labelledby="title-'+r.id+'">'+
    '<div class="side">'+status(r)+'<span class="record-date">'+recordDate(r)+'</span></div>'+
    '<div class="main-copy"><h3 id="title-'+r.id+'">'+workTitle(r.title)+'</h3>'+info+'</div></article>';
}
const relatedPapers={
  deepfake:{label:'Deepfake Defense',ids:['publication-48','publication-4','publication-3','publication-2','publication-9','publication-7','publication-11']},
  diffusion:{label:'Generative AI Security',ids:['publication-5','publication-13','publication-17']},
  authentication:{label:'Privacy & Authentication',ids:['publication-47','publication-10','publication-14','publication-27','publication-29']}
};
function archive(key,params,linkedRecord){
  const data=records[key];
  const patents=key==='patents',projects=key==='projects';
  const options=projects?kinds.projects:['All',...kinds[key].filter(k=>data.some(r=>(patents?r.jurisdiction:r.type)===k))];
  const type=options.includes(params.get('type'))?params.get('type'):options[0];
  let chosen=type,limit=10;
  const yearLabel=key==='projects'?'Start year':key==='patents'?'Filing or grant year':'Year';
  page.innerHTML=header(key)+'<section class="archive wrap"><div class="toolbar"><div class="tabs" role="group" aria-label="Filter by type">'+options.map(t=>'<button class="tab" data-type="'+t+'" aria-pressed="'+(t===type)+'">'+(t==='Application'?'Applications':t)+'</button>').join('')+'</div><label class="select"><select id="year-filter" aria-label="'+yearLabel+'"></select>'+svg('chevron')+'</label></div><div class="found"><span id="count" role="status"></span><button class="link" id="reset" hidden>Reset filters</button></div><div class="result-list"></div><button class="btn subtle" id="load">Show more</button></section>';
  const year=$('#year-filter');
  if(key==='awards'&&options.length===2){
    $('.tabs').remove();
    $('.toolbar').prepend($('.found'));
    $('.archive').classList.add('award-list');
  }
  const papers=key==='publications';
  let area=papers&&Object.hasOwn(relatedPapers,params.get('area'))?params.get('area'):'';
  const groups=()=>patents?patentStatuses:papers?publicationGroups[chosen]||[]:[];
  const initialGroup=params.get('group')||(patents?params.get('type'):'');
  let sub=groups().includes(initialGroup)?initialGroup:'';
  if(papers||patents){
    if(papers){
      $('.archive').classList.add('papers');
      $('#count').insertAdjacentHTML('afterend','<span class="author-key"><span class="author-mark">(1)</span> First or co-first author</span><span class="author-key"><span class="author-mark">(*)</span> Corresponding author</span>');
    }
    if(patents)$('.tabs').setAttribute('aria-label','Patent jurisdiction');
    $('.toolbar').insertAdjacentHTML('afterend','<div id="subgroups" role="group" aria-label="'+(patents?'Patent status':'Publication category')+'" hidden></div>');
  }
  function drawFilters(selectedYear=year.value){
    const rows=data.filter(r=>(!area||relatedPapers[area].ids.includes(r.id))&&(!papers||chosen!=='Conference'||r.type==='Conference'));
    const years=[...new Set(rows.map(r=>r.date.slice(0,4)))];
    year.replaceChildren(new Option('All years',''),...years.map(y=>new Option(y,y)));
    if(years.includes(selectedYear))year.value=selectedYear;
    if(!papers&&!patents)return;
    const panel=$('#subgroups');
    panel.hidden=!groups().length;
    panel.innerHTML=['',...groups()].map(v=>'<button class="subtab" data-group="'+v+'" aria-pressed="'+(v===sub)+'">'+(v==='Application'?'Applications':v||(patents?'All statuses':'All'))+'</button>').join('');
    panel.querySelectorAll('button').forEach(b=>b.onclick=()=>{sub=b.dataset.group;refresh()});
  }
  function refresh(more=false,initialRecord){
    if(!more)limit=10;
    const filtered=data.filter(r=>{
      if(!r.date.startsWith(year.value))return false;
      if(area&&!relatedPapers[area].ids.includes(r.id))return false;
      if(patents)return (chosen==='All'||r.jurisdiction===chosen)&&(!sub||sub===r.type);
      if(chosen==='All')return true;
      if(!papers)return chosen===r.type;
      const group=chosen==='Journal'?r.index:r.scope;
      return groups().includes(group)&&(!sub||sub===group);
    });
    const url=new URLSearchParams();
    if(area)url.set('area',area);
    if(chosen!=='All')url.set('type',chosen);
    if(sub)url.set('group',sub);
    if(year.value)url.set('year',year.value);
    if(!initialRecord)history.replaceState(null,'','#'+key+(url.size?'?'+url:''));
    all('.tab').forEach(t=>t.setAttribute('aria-pressed',chosen===t.dataset.type));
    all('.subtab').forEach(t=>t.setAttribute('aria-pressed',sub===t.dataset.group));
    const n=filtered.length;
    if(initialRecord)limit=Math.max(limit,10*Math.ceil((filtered.indexOf(initialRecord)+1)/10));
    $('#count').textContent=n+' '+(n===1?'result':'results')+(area?' · '+relatedPapers[area].label:'');
    $('#reset').hidden=projects ? !year.value : !url.size;
    $('#load').hidden=limit>=n;
    $('.result-list').innerHTML=n?filtered.slice(0,limit).map(renderRow).join(''):'<div class="empty"><h3>No matching results</h3><p>Try a different year or reset the filters.</p></div>';
    if(papers)all('.author-key').forEach(note=>note.hidden=!n);
    if(more)all('.result-list .row')[limit-10]?.focus({preventScroll:true});
  }
  $('#load').onclick=()=>{limit+=10;refresh(true)};
  $('#reset').onclick=()=>{
    year.value='';area='';sub='';
    if(!projects)chosen=options[0];
    drawFilters();refresh();year.focus();
  };
  year.onchange=()=>refresh();
  all('.tab').forEach(b=>b.onclick=()=>{chosen=b.dataset.type;if(!patents)sub='';drawFilters();refresh()});
  drawFilters(params.get('year'));
  refresh(false,linkedRecord);
}
function openLinkedRecord(record){
  const filters=new URLSearchParams();
  if(record.category==='projects')filters.set('type',record.type);
  if(record.category==='patents')filters.set('type',record.jurisdiction);
  if(record.category==='publications'&&record.index){
    filters.set('type','Journal');
    filters.set('group',record.index);
  }else if(record.category==='publications'&&record.scope){
    filters.set('type','Conference');
    filters.set('group',record.scope);
  }
  archive(record.category,filters,record);
  const entry=document.getElementById(record.id);
  if(entry){
    entry.classList.add('linked-record');
    entry.focus({preventScroll:true});
    entry.scrollIntoView({block:'center',behavior:'instant'});
  }
}
function route(){
  const [key,options]=location.hash.slice(1).split('?');
  const isHome=!Object.hasOwn(pages,key);
  home.hidden=!isHome;
  page.hidden=isHome;
  page.replaceChildren();
  setMenu(false);
  document.title=isHome?'AISafetyLab | Kongju National University':pages[key]+' | AISafetyLab';
  all('nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(!isHome){
    const params=new URLSearchParams(options);
    const target=find(params.get('record'));
    if(target?.category===key){
      openLinkedRecord(target);
      return;
    }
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

document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!e.composedPath().includes($('header'))&&$('#nav').classList.contains('open'))setMenu(false);
 if(a?.hash?.startsWith('#')&&a.getAttribute('href').startsWith('#')&&!a.classList.contains('skip')){
    setMenu(false);
    if(a.hash===location.hash){e.preventDefault();route()}
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav').classList.contains('open')){setMenu(false);$('#hamburger').focus()}
});
