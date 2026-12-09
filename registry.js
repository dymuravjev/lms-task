/* LMS task registry — interactive, locally simulated data. */
(()=>{
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons=window.RegistryAssets||{};
const roles={admin:'Администратор',teacher:'Преподаватель',expert:'Проверяющий эксперт',student:'Ученик'};
const tabs={school:'Школа',learn:'Учусь',statistics:'Статистика',catalog:'Каталог'};
const permitted={admin:['school','learn','statistics','catalog'],teacher:['school','learn','statistics'],expert:['school'],student:['learn']};
const courseTree=[
 ['all','Все'],
 ['clients','Обучение клиентов',[
  ['staff','Обучение сотрудников'],['onboarding','Адаптация']
 ]],
 ['languages','Иностранные языки',[
  ['english','Английский язык',[
   ['intro','English Introductory'],['beginner','English Beginner'],
   ['practice','Английский язык для продолжающих'],['basic','English Basic Course']
  ]],
  ['chinese','Китайский язык',[['chinese1','Китайский с нуля']]]
 ]],
 ['sport','Спорт',[['fitness','Фитнес']]]
];
const introGroups=[['morning','Утренняя группа'],['group1','Группа 1'],['sep','1 - 10 сен ’26']];
const practiceGroups=[['practice1','Группа 1']];
const groupCourses=new Map([
 ...introGroups.map(([id,label])=>[id,{course:'intro',label}]),
 ...practiceGroups.map(([id,label])=>[id,{course:'practice',label}])
]);
const teacherTree=[
 ['all','Все'],['intro','English Introductory',introGroups],
 ['practice','Английский язык для продолжающих',practiceGroups],
 ['chinese','Китайский язык'],['program','Программирование и разработка']
];
const drillTree=[
 ['all','Все'],['english','Английский язык',[
  ['intro','English Introductory',introGroups],['beginner','English Beginner'],
  ['practice','Английский язык для продолжающих'],['basic','English Basic Course']
 ]],
 ['chinese','Китайский язык',[['chinese1','Китайский с нуля']]]
];
const learnTree=[
 ['all','Все'],['intro','English Introductory'],['practice','Английский язык для продолжающих'],
 ['chinese','Китайский язык'],['program','Программирование и разработка']
];
const studentTree=[
 ['all','Все'],['beginner','English Beginner'],['practice','Английский язык для продолжающих'],
 ['intro','English File - Beginner'],['french','Французский язык для начинающих'],['chinese','Китайский с нуля']
];
const topics=['Английский язык','Экзаменационные билеты','Тесты и опросы','Испанский язык','Контрольные работы','Викторины и опросы','Учебные материалы','Французский язык','Подготовка к экзаменам','Практические задания','Вопросы и ответы','Обратная связь'].map((name,i)=>['topic'+i,name,[['sub'+i,'Все '+name.toLowerCase()]]]);
const teachers=[['abram','Семенова Ирина'],['fedor','Климов Петр'],['ustin','Прохоров Николай'],['simon','Белов Иван'],['kart','Лебедева Ангелина'],['svir','Михайлова Наталья']];
const people=[
 ['abram','Семенова Ирина','Преподаватель математики в онлайн-школе',42,37,5,3,2],
 ['kuznetsov','Смолин Алексей','Преподаватель английского языка в онлайн-школе',37,36,1,0,0],
 ['vasil','Андреева Марина','Преподаватель программирования для начинающих',64,53,9,8,1],
 ['petrova','Новикова Елена','Преподаватель дизайна и графики онлайн',13,8,5,9,4],
 ['smirnov','Титов Иван','Преподаватель истории в дистанционной школе',43,24,23,8,5],
 ['ivanov','Борисов Сергей','Преподаватель биологии в онлайн-формате',72,53,13,9,2],
 ['sokolov','Орехов Дмитрий','Преподаватель музыки для детей онлайн',46,37,9,4,1],
 ['nikolaeva','Голубева Ольга','Преподаватель иностранных языков',96,46,34,8,2]
];
const past='Past Simple в реальных ситуациях',active='Активная лексика общения',listen='Вопросы и ответы на слух',directions='Предлоги места и направления',dialog='Короткие диалоги для практики';
const englishSchoolRows=[
 ['mur','Мельников Дмитрий',past,1,'English Basics','Дневная группа','abram','10:36','31 дек','issued','basic'],
 ['anna','Воронцова-Соколова Анна-Александровна',past,4,'English Starter','15 апр - 25 мая','abram','6 авг','28 ноя','review','beginner'],
 ['olga','Леонова Ольга',active,1,'English Foundations','10 мая - 1 дек','fedor','28 июл','','accepted','practice'],
 ['maria','Романова Мария',listen,1,'English Launch','15 апр - 25 мая','kart','20 июл','15 ноя','issued','intro'],
 ['maria','Романова Мария',listen,2,'English Freshman','15 апр - 25 мая','kart','18 июл','12 ноя','issued','intro'],
 ['artem','Крылов Артем',directions,1,'English Primer','10 мая - 1 дек','kart','16 июл','','accepted','beginner'],
 ['pavel','Захаров Павел',dialog,1,'English Start','15 апр - 25 мая','kart','25 июн','24 окт','review','intro'],
 ['mur','Мельников Дмитрий',past,1,'English Introductory','Утренняя группа','abram','20 июн','19 окт','issued','intro'],
 ['anna','Воронцова-Соколова Анна-Александровна',past,4,'English Level 1','Дневная группа','abram','18 июн','','accepted','beginner'],
 ['pavel','Захаров Павел',past,3,'English Basic Course','10 мая - 1 дек','abram','5 июн','6 окт','issued','basic'],
 ['irina','Орлова Ирина','Активная лексика повседневного общения',1,'English Beginner','Дневная группа','fedor','10 мая','1 окт','issued','beginner']
].map((r,i)=>({id:'s'+i,avatar:r[0],name:r[1],title:r[2],variant:r[3],courseName:r[4],group:r[5],teacher:r[6],date:r[7],due:r[8],kind:r[9],course:r[10],late:[6,10].includes(i),points:19,dueBucket:['month','week','all','month','next','all','overdue','next','all','next','overdue'][i]}));
const otherSchoolRows=[
 {id:'client-staff-1',avatar:'mur',name:'Мельников Дмитрий',title:'Проверка знаний по продукту',variant:1,course:'staff',courseName:'Обучение сотрудников',group:'Группа 1',teacher:'abram',date:'28 ноя',due:'3 дек',kind:'review',dueBucket:'overdue'},
 {id:'client-staff-2',avatar:'anna',name:'Воронцова-Соколова Анна-Александровна',title:'Ответы на вопросы клиентов',variant:1,course:'staff',courseName:'Обучение сотрудников',group:'Группа 1',teacher:'fedor',date:'1 дек',due:'31 дек',kind:'issued',dueBucket:'month'},
 {id:'client-onboarding-1',avatar:'olga',name:'Леонова Ольга',title:'Знакомство с рабочими процессами',variant:1,course:'onboarding',courseName:'Адаптация',group:'Дневная группа',teacher:'abram',date:'2 дек',due:'18 дек',kind:'issued',dueBucket:'month'},
 {id:'client-onboarding-2',avatar:'pavel',name:'Захаров Павел',title:'Итоги вводного курса',variant:2,course:'onboarding',courseName:'Адаптация',group:'Дневная группа',teacher:'svir',date:'4 дек',due:'',kind:'accepted',dueBucket:'all'},
 {id:'chinese-basics-1',avatar:'maria',name:'Романова Мария',title:'Приветствия и знакомство',variant:1,course:'chinese1',courseName:'Китайский с нуля',group:'Дневная группа',teacher:'kart',date:'5 дек',due:'20 дек',kind:'issued',dueBucket:'month'},
 {id:'fitness-basics-1',avatar:'artem',name:'Крылов Артем',title:'Основы разминки',variant:1,course:'fitness',courseName:'Фитнес',group:'Группа 1',teacher:'simon',date:'7 дек',due:'22 дек',kind:'issued',dueBucket:'month'}
];
const schoolRows=[...englishSchoolRows,...otherSchoolRows];
const ownRows=[
 ['abram','Семенова Ирина',past,1,'English Basics','Дневная группа','10:36','31 дек','issued','beginner',19],
 ['abram','Семенова Ирина',past,4,'English Starter','10 мая - 1 дек','10 авг','20 ноя','issued','beginner',12],
 ['abram','Семенова Ирина',past,2,'English Essentials','Дневная группа','5 авг','15 ноя','issued','intro',18],
 ['abram','Семенова Ирина',past,3,'English Foundations','10 мая - 1 дек','1 авг','','rejected','practice',6],
 ['abram','Семенова Ирина',active,1,'English Intro','15 апр - 25 мая','29 июл','','accepted','intro',19]
].map((r,i)=>({id:'m'+i,avatar:r[0],name:r[1],title:r[2],variant:r[3],courseName:r[4],group:r[5],date:r[6],due:r[7],kind:r[8],course:r[9],points:r[10],dueBucket:['month','overdue','next','all','all'][i]}));
const adminOwn=englishSchoolRows.map((r,i)=>({...r,id:'a'+i,avatar:['mur','anna','morozov','pavel','olga','irina','maria','maria','artem','smirnov-d','sidorov'][i],name:['Мельников Дмитрий','Воронцова-Соколова Анна','Громов Виктор','Захаров Павел','Леонова Ольга','Орлова Ирина','Романова Мария','Романова Мария','Крылов Артем','Титов Дмитрий','Колесов Алексей'][i],title:[past,past,past,past,active,'Активная лексика повседневного общения',listen,listen,directions,directions,directions][i],variant:[1,4,2,3,1,1,1,2,1,1,1][i],courseName:['English Beginner','English Novice','English Entry','English Alpha','English Kickoff','English Foundations','English Introductory','English Beginner','English Basics','English Launch','English Newcomer'][i],kind:['issued','review','issued','rejected','accepted','review','issued','review','accepted','issued','accepted'][i],date:['10:36','10 авг','5 авг','1 авг','29 июл','24 июл','19 июл','15 июл','11 июл','8 июл','3 июл'][i],due:['31 дек','20 ноя','15 ноя','','','14 ноя','10 ноя','5 ноя','','28 окт',''][i]}));
const archiveRows=ownRows.map((entry,i)=>({
 ...entry,id:'archive-'+entry.id,kind:i===0?'rejected':'accepted',points:[19,12,18,12,8][i],due:'',dueBucket:'all'
}));
// Illustrative catalog data; additional drafts are stored locally.
const templates=[
 {id:'past',title:past,course:'beginner',points:10,unit:'очков',topic:'topic0',books:0,desc:'Расскажите о себе на английском языке, ответив на вопросы ниже.',guide:true},
 {id:'practice-1',title:'Практика Past Simple на примерах из жизни',course:'practice',points:25,topic:'topic9',desc:'Опишите себя на английском языке, ответив на приведённые вопросы. Объем — 3–4 предложения. Вопросы: Как вас зовут и сколько вам лет? Откуда вы родом и где живёте сейчас? Чем вы занимаетесь и какие у вас интересы?'},
 {id:'dialog-1',title:'Simple Past в живых диалогах',course:'intro',points:15,topic:'topic0',books:3,desc:'Напишите о себе на английском языке, ответив на следующие вопросы. Объем — 3–4 предложения. Вопросы: Как вас зовут и сколько вам лет? Откуда вы и где сейчас живёте? Чем занимаетесь по профессии и какие у вас хобби?'},
 {id:'past-2',title:'Использование Past Simple в повседневной речи',course:'basic',points:20,topic:'topic4',desc:'Составьте короткий рассказ о вчерашнем дне.'},
 {id:'test',title:'Онлайн тест на уровень английского языка',course:'beginner',points:38,topic:'topic2',desc:'Проверьте уровень владения английским языком. Выполните вопросы по грамматике и письменную часть.'},
 {id:'listen',title:listen,course:'intro',points:10,topic:'topic2',desc:'Прослушайте текст и ответьте на вопросы.'},
 {id:'chinese',title:'Китайский язык: проверка знаний',course:'chinese',points:15,topic:'topic2',desc:'Проверьте знание базовых слов.'},
];
const state={tab:'school',role:'admin',teacher:null,teacherFilter:null,course:'all',open:new Set(['languages','english','intro']),due:'all',status:'active',statusTouched:false,search:'',filter:'all',classify:'courses',statsLevel:'english',statsClosed:new Set(),studentLayout:'status',showDue:false,moreGroups:false,closedGroups:new Set(),selectedIssued:new Set(),selectedStat:new Set(),folders:[]};
try{templates.unshift(...JSON.parse(localStorage.getItem('lms-task-registry-drafts')||'[]'));state.folders=JSON.parse(localStorage.getItem('lms-task-registry-folders')||'[]')}catch{}
const screen=()=>state.tab==='school'?state.teacher?'registryTeacher':'registrySchool':state.tab==='learn'?'registryLearn':state.tab==='statistics'?'registryStats':'registryCatalog';
const hash=()=>state.teacher?'#tasks/teacher/'+state.teacher:'#tasks/'+state.tab;
function clearFilters(){Object.assign(state,{teacher:null,teacherFilter:null,course:'all',due:'all',status:'active',statusTouched:false,search:'',filter:'all',showDue:false});state.open=new Set(['languages','english','intro']);state.selectedIssued.clear();state.selectedStat.clear();}
function setRole(role){if(!roles[role])return;state.role=role;state.tab=permitted[role][0];clearFilters();if(role==='expert')state.filter='review'}
function setTab(tab){if(!permitted[state.role].includes(tab))return;state.tab=tab;clearFilters();}
function read(h){let id=String(h||'').match(/^#tasks\/teacher\/([^/]+)$/)?.[1];if(id){state.teacher=id;state.tab='school';return}const t=String(h||'').match(/^#tasks\/(school|learn|statistics|catalog|processing|list)$/)?.[1];const n={processing:'school',list:'catalog'}[t]||t||'school';state.tab=permitted[state.role].includes(n)?n:permitted[state.role][0];state.teacher=null}
const currentTree=()=>state.tab==='catalog'&&state.classify==='topics'?[['all','Все'],...state.folders.map((f,i)=>['folder'+i,f]),...topics]:state.teacher?drillTree:state.tab==='learn'?(state.role==='student'&&state.studentLayout==='status'?studentTree:learnTree):state.role!=='admin'&&state.tab==='school'?teacherTree:courseTree;
const courseScopes=new Map();
function indexCourseScopes(nodes){
 return nodes.flatMap(([id,,children])=>{
  const ids=[id,...(children?indexCourseScopes(children):[])];
  courseScopes.set(id,new Set(ids));
  return ids;
 });
}
indexCourseScopes(courseTree);
function matchCourse(entry,id){
 if(id==='all')return true;
 const group=groupCourses.get(id);
 if(group)return entry.course===group.course&&entry.group===group.label;
 return entry.course===id||courseScopes.get(id)?.has(entry.course);
}
function matchCatalogScope(template,id){
 if(state.classify==='courses')return matchCourse(template,id);
 if(id==='all')return true;
 const topic=id.replace(/^sub(\d+)$/,'topic$1');
 return template.topic===topic||(topic==='topic0'&&matchCourse(template,'english'));
}
const matches=s=>!state.search||String(s).toLocaleLowerCase('ru').includes(state.search.toLocaleLowerCase('ru'));
const teacherName=id=>teachers.find(t=>t[0]===id)?.[1]||people.find(t=>t[0]===id)?.[1]||'Преподаватель';
const avatar=(id,name='',cls='')=>{let src=icons[id==='abram'&&!['tiny','mini'].includes(cls)?'abram-large':id]||icons[id];return src?'<img class="reg-avatar '+cls+'" src="'+src+'" alt="" decoding="async">':'<span class="reg-avatar initials '+cls+'" aria-hidden="true">'+esc(name.split(' ').map(s=>s[0]).slice(0,2).join(''))+'</span>'};
const row=(label,id,o={})=>{let {selected=false,c1,c2,level=0,group='course',children=false,open=false,red=false,person=false,sign='',indent=false}=o;return '<div class="ml__item reg-master-item '+(level?'ml__item--level-'+Math.min(level,3):'')+(selected?' is-selected':'')+(red?' reg-overdue':'')+'" role="button" tabindex="0" data-action="regSelect" data-group="'+group+'" data-id="'+esc(id)+'" '+(selected?'aria-current="true" ':'')+(children?'aria-expanded="'+open+'"':'')+'>'+ (children?'<button class="ml__arrow '+(open?'ml__arrow--down':'')+'" data-action="regToggle" data-id="'+esc(id)+'" aria-label="'+(open?'Свернуть ':'Раскрыть ')+esc(label)+'"></button>':indent?'<span class="ml__arrow ml__arrow--empty"></span>':'')+(person?avatar(id,label,'tiny'):'')+(sign?'<span class="reg-sign '+(sign==='−'?'reg-red':sign==='✓'?'reg-issued':'reg-review')+'">'+(sign==='dash'?'━':sign)+'</span>':'')+'<span class="ml__caption" title="'+esc(label)+'">'+esc(label)+'</span>'+(c1!=null||c2!=null?'<span class="ml__counter">'+(c1!=null?'<span class="ml__count">'+esc(c1)+'</span>':'')+(c2!=null?'<span class="ml__count ml__count--secondary">'+esc(c2)+'</span>':'')+'</span>':'')+'</div>'};
function branch([id,label,children],entries,level=0){
 const open=state.open.has(id);
 const c1=state.tab==='catalog'?null:entries.filter(isOverdue).length||null;
 return row(label,id,{selected:state.course===id,c1,c2:entries.length,level,children:!!children,open,indent:level>0&&!children})
  +(open&&children?children.map(child=>branch(child,entries.filter(entry=>matchesFolder(entry,child[0])),level+1)).join(''):'');
}
function matchesFolder(entry,id){
 return state.tab==='catalog'?matchCatalogScope(entry,id):matchCourse(entry,id);
}
const groupTitle=(id,t)=>'<div class="ml__group reg-master-group"><button type="button" class="ml__group-header reg-group-toggle" data-action="regToggleGroup" data-id="'+esc(id)+'" aria-expanded="'+!state.closedGroups.has(id)+'"><span class="ml__group-caption">'+esc(t)+'</span><svg class="reg-group-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
const groupSection=(id,t,body)=>groupTitle(id,t)+(state.closedGroups.has(id)?'':body);
const divider=()=>'<div class="reg-master-divider"></div>';
const statusOptions=[
 ['active','Выполнение'],['revision','доработка','dash'],['review','На проверке'],
 ['completed','Завершенные'],['accepted','принято','✓'],['rejected','не принято','−']
];
const dueOptions=[
 ['overdue','Просроченные'],['tomorrow','Завтра'],['week','На этой неделе'],
 ['month','В этом месяце'],['next','В следующем месяце']
];
const statusRows=entries=>divider()+statusOptions.map(([id,label,sign])=>row(label,id,{
 group:'status',c2:entries.filter(entry=>matchesStatus(entry,id)).length,
 sign,level:sign?1:0,selected:state.statusTouched&&state.status===id
})).join('');
const dueRows=entries=>groupSection('due','Срок',dueOptions.map(([id,label])=>row(label,id,{
 group:'due',c2:entries.filter(entry=>matchesDue(entry,id)).length,selected:state.due===id,red:id==='overdue'
})).join(''));
const moreDue=()=>'<div class="reg-available-filter"><h4>МОЖНО ОТОБРАТЬ</h4><button data-action="regShowDue">'+(state.showDue?'Скрыть срок':'Срок')+'</button></div>';
function master(folderEntries,issuedEntries){
 const tree=currentTree().map(node=>branch(node,folderEntries.filter(entry=>matchesFolder(entry,node[0])))).join('');
 let html=tree;
 if(state.tab==='learn'||state.teacher){
  const statuses=statusRows(issuedEntries.filter(entry=>passesIssuedFilters(entry,'status')));
  if(state.role==='student'&&state.studentLayout==='status'){
   html=statuses+groupSection('courses','Курсы',tree)+dueRows(issuedEntries.filter(entry=>passesIssuedFilters(entry,'due')));
  }else{
   html=tree+statuses+(state.showDue?dueRows(issuedEntries.filter(entry=>passesIssuedFilters(entry,'due'))):'')+moreDue();
  }
 }else if(state.tab==='school'){
  if(state.role==='admin'){
   const teachersEntries=issuedEntries.filter(entry=>passesIssuedFilters(entry,'teacher'));
   const teacherRow=([id,name])=>row(name,id,{
    person:true,group:'teacher',c2:teachersEntries.filter(entry=>entry.teacher===id).length,selected:state.teacherFilter===id
   });
   const more='<button class="reg-more" data-action="regMoreGroups" aria-label="Другие преподаватели">'+ico('dotsH')+'</button>';
   html+=groupSection('teachers','Преподаватели',teachers.map(teacherRow).join('')+more+(state.moreGroups?people.slice(1,4).map(teacherRow).join(''):''));
  }
  html+=(state.showDue?dueRows(issuedEntries.filter(entry=>passesIssuedFilters(entry,'due'))):'')+moreDue();
 }
 return '<nav class="reg-master ml" aria-label="Мастер реестра заданий">'+html+'</nav>';
}
function registryTabs(){let items=permitted[state.role];return '<div class="tabs tabs--no-border tabs--padding-null registry-tabs '+(items.length===1?'reg-single-tab':'')+'" role="tablist" aria-label="Разделы реестра"><span class="tabs__space"></span>'+items.map(id=>'<button class="tabs__item '+(state.tab===id?'is-selected':'')+'" role="tab" aria-selected="'+(state.tab===id)+'" data-action="regTab" data-id="'+id+'"><span class="tabs__caption" data-caption="'+tabs[id]+'">'+tabs[id]+'</span></button>').join('')+'</div>'}
function header(){let cat=state.tab==='catalog',searchRight=cat||state.tab==='statistics',showAll=!state.teacher&&!(state.tab==='learn'&&state.role==='admin');return '<header class="reg-header"><div class="reg-header-top">'+(state.teacher?'<button class="reg-back" data-action="regBack">'+ico('back')+'<span>'+esc(teacherName(state.teacher))+'</span></button>':cat?'<div class="reg-create-tools"><button class="primary-add reg-add" data-action="regCreate" aria-label="Создать задание" title="Создать задание">'+ico('plus')+'</button><button class="reg-folder" data-action="regFolder" aria-label="Создать папку" title="Создать папку"><svg class="reg-folder-glyph" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 7V5.8A1.8 1.8 0 0 1 8.3 4H12l3 3h5.2A1.8 1.8 0 0 1 22 8.8v10.4a1.8 1.8 0 0 1-1.8 1.8H8.3a1.8 1.8 0 0 1-1.8-1.8V16" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.5 11.5h8M6.5 7.5v8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button></div>':'')+'<div class="reg-search-tools '+(searchRight?'reg-search-right':'')+'"><label class="reg-search"><input id="reg-search" placeholder="Найти" aria-label="Поиск в реестре заданий" value="'+esc(state.search)+'"></label><span class="reg-search-gap"></span>'+(showAll||state.filter!=='all'?'<button class="reg-all" data-action="'+(state.filter==='all'?'regQuickFilterMenu':'regFilter')+'" data-id="all"'+(state.filter==='all'?' aria-haspopup="dialog" aria-expanded="false"':'')+'>'+({all:'Все',overdue:'Просроченные',review:'На проверке',issued:'Выполнение',completed:'Завершенные',...Object.fromEntries(topics.map(t=>[t[0],t[1]]))}[state.filter]||'Все')+(state.filter!=='all'?' <span class="reg-clear">×</span>':'')+'</button>':'')+'<button class="reg-command" data-action="regFilterMenu" aria-label="Фильтр реестра" title="Фильтр">'+ico('filter')+'</button></div></div><div class="reg-header-bottom">'+(cat?'<div class="reg-classify">'+[['courses','По курсам'],['topics','По темам']].map(([id,label])=>'<button class="'+(state.classify===id?'is-on':'')+'" data-action="regClassify" data-id="'+id+'">'+label+'</button>').join('')+'</div>':'')+registryTabs()+'</div></header>'}
function rail(){return '<aside class="reg-rail" aria-label="Правый тулбар реестра"><button class="reg-user" data-action="regRoleMenu" aria-label="Роль пользователя" title="'+roles[state.role]+'"><img src="assets/icons/role-person-shrugging.png" width="22" height="22" alt=""></button>'+(state.role!=='student'?'<button class="reg-command" data-action="regSettings" aria-label="Настройки" title="Настройки">'+ico('gear')+'</button>':'')+'<button class="reg-command" data-action="regShare" aria-label="Ссылка на раздел" title="Ссылка на раздел">'+ico('link')+'</button><div class="reg-rail-bottom"><button class="reg-date" data-action="regInfo" data-id="Календарь">16<small>чт</small></button><button class="reg-small-tool" data-action="regInfo" data-id="Звонок" title="Позвонить">'+homeIcon('phone')+'</button><button class="reg-small-tool" data-action="regInfo" data-id="Переписка" title="Написать">'+homeIcon('chat')+'</button><button class="reg-help" data-action="regInfo" data-id="Помощь" title="Помощь">?</button></div></aside>'}
function select(group,id){if(group==='course'){state.course=id;if(state.tab==='statistics')state.statsLevel=id;}else if(group==='status'){state.status=id;state.statusTouched=true;}else if(group==='due')state.due=state.due===id?'all':id;else if(group==='teacher')state.teacherFilter=state.teacherFilter===id?null:id}
const isEmpty=fill=>['first','emptySearch','emptyFilter'].includes(fill);
function empty(fill,filtered=state.filter!=='all'){
 const isSearch=fill==='emptySearch'||!!state.search;
 const isFilter=fill==='emptyFilter'||filtered;
 const title=isSearch?'Ничего не найдено':isFilter?'Нет заданий по фильтру':'Заданий пока нет';
 const hint=isSearch?'Измените поисковый запрос.':isFilter?'Измените условия отбора.':'Здесь появятся задания.';
 return '<div class="reg-empty"><strong>'+title+'</strong><span>'+hint+'</span></div>';
}
function result(a,learn){return a.kind==='accepted'||a.kind==='rejected'?'<span class="reg-result '+(a.kind==='accepted'?'reg-issued':'reg-red')+'">'+(learn&&state.role!=='admin'?'<small>'+a.points+' баллов</small>':'')+'<i>'+ (a.kind==='accepted'?'✓':'−')+'</i></span>':'<span class="reg-row-status">'+(a.kind==='review'?'На проверке':a.kind==='revision'?'Доработать':'Выполнить')+'</span>'}
function issuedMenuItems(id){
 return [{label:'Открыть задание',action:'regOpenIssued',id}];
}
function issuedMenuButton(id,label){
 return `<button type="button" class="reg-issued-menu" data-action="regIssuedMenu" data-id="${esc(id)}" aria-label="Действия: ${label}" aria-haspopup="menu" aria-expanded="false" title="Ещё"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>`;
}
function assignmentRow(a,learn,showAvatar){const name=esc(a.name),teacher=teacherName(a.teacher),key=esc(a.rowKey||a.id),label=esc(a.title+' — '+a.name);return '<div class="reg-assignment-row"><input type="checkbox" class="reg-issued-check" data-issued-check="'+key+'" aria-label="Выбрать: '+label+'" '+(state.selectedIssued.has(a.rowKey||a.id)?'checked':'')+'><article class="reg-assignment '+(learn?'reg-own-row':'reg-school-row')+'" tabindex="0" role="button" data-action="regOpenIssued" data-id="'+esc(a.id)+'" aria-label="'+esc(a.title+' — '+a.name)+'"><div class="reg-row-avatar">'+(showAvatar?avatar(a.avatar,a.name):'')+'</div><div class="reg-row-main"><div class="reg-row-heading"><strong title="'+name+'">'+name+'</strong>'+(!learn&&a.teacher?'<span class="reg-row-teacher" title="'+esc(teacher)+'">'+esc(teacher)+' '+avatar(a.teacher,teacher,'mini')+'</span>':'')+'</div><div class="reg-row-task"><i class="reg-state-dot '+(learn?'green':'')+'"></i><span title="'+esc(a.title)+'">'+esc(a.title)+'</span><small>Вариант '+a.variant+'</small></div><div class="reg-row-course">'+homeIcon('courses')+'<span>Курс: '+esc(a.courseName)+'</span><em>'+esc(a.group)+'</em></div></div><time class="reg-row-date '+(isOverdue(a)&&!learn?'reg-red':'')+'">'+esc(a.date)+'</time><span class="reg-row-due">'+esc(a.due)+'</span>'+result(a,learn)+'</article>'+issuedMenuButton(a.id,label)+'</div>'}
function matchesStatus(entry,status){
 if(status==='active')return entry.kind==='issued'||entry.kind==='revision';
 if(status==='completed')return entry.kind==='accepted'||entry.kind==='rejected';
 return entry.kind===status;
}
function isOverdue(entry){
 return !matchesStatus(entry,'completed')&&(!!entry.late||entry.dueBucket==='overdue');
}
function matchesDue(entry,due){
 if(due==='all')return true;
 return due==='overdue'?isOverdue(entry):!isOverdue(entry)&&entry.dueBucket===due;
}
function matchesQuickFilter(entry){
 if(state.filter==='overdue')return isOverdue(entry);
 if(state.filter==='issued')return matchesStatus(entry,'active');
 if(state.filter==='review'||state.filter==='completed')return matchesStatus(entry,state.filter);
 return true;
}
function passesIssuedFilters(entry,except){
 return matches(entry.name+' '+entry.title+' '+entry.courseName+' '+teacherName(entry.teacher))
  &&(except==='teacher'||!state.teacherFilter||entry.teacher===state.teacherFilter)
  &&matchesQuickFilter(entry)
  &&(except==='due'||matchesDue(entry,state.due))
  &&(except==='status'||!state.statusTouched||matchesStatus(entry,state.status));
}
const isStudentArchive=fill=>state.tab==='learn'&&state.role==='student'&&fill==='first';
function issuedEntries(fill){
 if(isStudentArchive(fill))return archiveRows;
 if(isEmpty(fill))return [];
 const source=state.tab==='learn'?(state.role==='admin'?adminOwn:ownRows):schoolRows;
 const scoped=source.filter(entry=>
  (!state.teacher||entry.teacher===state.teacher)&&(state.role!=='expert'||state.tab!=='school'||entry.kind==='review'));
 if(fill!=='max'||!scoped.length)return scoped;
 return [...scoped,...Array.from({length:30},(_,i)=>{
  const entry=scoped[i%scoped.length];
  return {...entry,rowKey:entry.id+'-demo-'+i};
 })];
}
function assignments(fill,list){
 const learn=state.tab==='learn';
 const filtered=state.filter!=='all'&&(state.role!=='expert'||state.filter!=='review')
  ||state.due!=='all'||state.statusTouched||!!state.teacherFilter;
 if(!list.length)return '<div class="reg-detail-card reg-assignment-list">'+empty(fill,filtered)+'</div>';
 const showArchive=isStudentArchive(fill);
 const banner=showArchive?'<div class="reg-no-active"><strong>Активных заданий пока нет</strong><p>Вы выполнили все доступные задания.<br>Новые появятся позже — следите за обновлениями. Пока можно повторить сложные темы, посмотреть дополнительные материалы или просто отдохнуть.</p></div><div class="reg-all-label">Все задания</div>':'';
 return '<div class="reg-detail-card reg-assignment-list">'+banner+
  list.map((entry,i)=>assignmentRow(entry,learn,i===0||list[i-1].avatar!==entry.avatar||showArchive)).join('')+'</div>';
}
function catalogEntries(fill){
 if(isEmpty(fill))return [];
 const source=fill==='max'&&templates.length?[...templates,...Array.from({length:20},(_,i)=>{
  const template=templates[i%templates.length];
  return {...template,title:template.title+' · '+(i+2)};
 })]:templates;
 return source.filter(template=>matches(template.title+' '+template.desc)&&(state.filter==='all'||state.filter===template.topic));
}
function catalog(fill,list){return '<div class="reg-template-list">'+(list.length?list.map(t=>'<article class="reg-template"><button class="reg-template-open" data-action="regOpenTemplate" data-id="'+esc(t.id)+'" aria-label="Открыть шаблон: '+esc(t.title)+'"><div class="reg-template-meta">'+(t.draft?'Черновик':t.points+' '+(t.unit||'баллов'))+'</div><h3>'+esc(t.title)+'</h3><div class="reg-template-description">'+esc(t.desc)+(t.guide?'<br>Объем текста — 3–4 предложения.<br><b>Вопросы-ориентиры:</b><ul><li>Как вас зовут и сколько вам лет?</li><li>Откуда вы и где живёте сейчас?...</li></ul>':'')+'</div>'+(t.books!=null?'<div class="reg-books">'+[0,1,2].map(i=>'<img src="'+icons['book'+(t.books+i)]+'" alt="Учебник английского языка">').join('')+'</div>':'')+'</button></article>').join(''):'<div class="reg-detail-card">'+empty(fill)+(fill==='first'?'<button class="reg-empty-add" data-action="regCreate">Создать задание</button>':'')+'</div>')+'</div>'}
const statGroups=[['beginner','Английский для начинающих',[5,68,2,43,3,15,6,1],[]],['speaking','Разговорный английский',[4,157,3,112,1,34,14,11],[0,1,2,3,4]],['business','Деловой английский',[1,119,0,115,1,14,17,3],[5,6]],['travel','Английский для путешествий',[1,52,1,46,0,6,6,3],[]],['grammar','Английская грамматика',[9,185,7,178,0,112,17,12],[0,1,2,7]]];
function statCells(numbers){let [late,total,lateWork,work,lateReview,review,passed,failed]=numbers;return '<td class="reg-red">'+(late||'')+'</td><td>'+ (total||'')+'</td><td><span class="reg-red">'+(lateWork||'')+'</span> '+(work||'')+'</td><td><span class="reg-red">'+(lateReview||'')+'</span> '+(review||'')+'</td><td>'+(passed||'')+'</td><td>'+(failed||'')+'</td>'}
function statCheck(key,label){return '<input type="checkbox" class="reg-stat-check" data-stat-check="'+esc(key)+'" aria-label="Выбрать: '+esc(label)+'" '+(state.selectedStat.has(key)?'checked':'')+'>'}
function statistics(fill){let groups=state.statsLevel==='chinese'?[['chinese1','Китайский язык для начинающих',[4,78,1,32,2,16,28,2],[7]]]:state.statsLevel==='clients'?[['staff','Обучение сотрудников',[5,134,2,44,2,19,54,4],[2,3]]]:state.statsLevel==='root'?[['english','Английский язык',[33,1234,2,768,31,1124,244,1124],[]],['chinese','Китайский язык',[4,78,1,32,2,16,28,2],[]],['clients','Обучение клиентов',[5,134,2,44,2,19,54,4],[]]]:statGroups;
 if(fill==='max')groups=[...groups,...Array.from({length:6},(_,i)=>[...statGroups[i%statGroups.length].slice(0,1).map(x=>x+'-'+i),statGroups[i%statGroups.length][1]+' · '+(i+2),statGroups[i%statGroups.length][2],statGroups[i%statGroups.length][3]])];
 if(state.filter==='review')groups=groups.filter(g=>Number(g[2][5])>0);if(state.filter==='overdue')groups=groups.filter(g=>Number(g[2][0])>0);
 if(state.search)groups=groups.filter(g=>matches(g[1])||g[3].some(i=>matches(people[i][1])));
 if(state.role==='teacher')groups=groups.filter(g=>g[3]?.includes(0));
 return '<div class="reg-detail-card reg-stats-card"><table class="reg-stat-table"><colgroup><col><col style="width:28px"><col style="width:52px"><col style="width:64px"><col style="width:87px"><col style="width:50px"><col style="width:66px"></colgroup><thead><tr><th class="reg-stats-title"><button data-action="regStatsBack">'+homeIcon('courses')+'Курсы иностранных языков</button></th><th class="reg-red"><span class="reg-clock">◷</span></th><th>Всего</th><th>В работе</th><th>На проверке</th><th>Сдано</th><th>Не сдано</th></tr><tr class="reg-stats-total"><th><button data-action="regStatsBack">'+ico('back')+esc(state.statsLevel==='root'?'Все курсы':state.statsLevel==='chinese'?'Китайский язык':state.statsLevel==='clients'?'Обучение клиентов':'Английский язык')+'</button></th>'+statCells(['33','1 234',2,'768',31,'1 124','244','1 124']).replaceAll('<td','<td')+'</tr></thead><tbody>'+(!isEmpty(fill)?groups.map(([id,name,nums,idx])=>'<tr class="reg-stat-group"><td>'+statCheck('g:'+state.statsLevel+':'+id,name)+'<button data-action="regStatGroup" data-id="'+id+'" aria-expanded="'+!state.statsClosed.has(id)+'"><span class="reg-stat-arrow '+(state.statsClosed.has(id)?'closed':'')+'"></span>'+esc(name)+'</button></td>'+statCells(nums)+'</tr>'+(!state.statsClosed.has(id)?idx.filter(i=>state.role!=='teacher'||i===0).filter(i=>matches(name+' '+people[i][1])).map(i=>{const p=people[i];return '<tr class="reg-stat-person" tabindex="0" data-action="regTeacher" data-id="'+p[0]+'"><td>'+statCheck('p:'+state.statsLevel+':'+id+':'+p[0],p[1]+' — '+name)+'<div>'+avatar(p[0],p[1])+'<span><strong>'+esc(p[1])+'</strong><small>'+esc(p[2])+'</small></span></div></td>'+statCells([i===4?1:0,p[3],0,p[4],i===4?1:0,p[5],p[6],p[7]])+'</tr>'}).join(''):'')).join(''):'')+'</tbody></table>'+(isEmpty(fill)||!groups.length?empty(fill):'')+'</div>'}
function draw(fill){
 const stats=state.tab==='statistics',inCatalog=state.tab==='catalog';
 const entries=stats||inCatalog?[]:issuedEntries(fill);
 const folderEntries=inCatalog?catalogEntries(fill):entries.filter(entry=>passesIssuedFilters(entry));
 const visibleEntries=folderEntries.filter(entry=>matchesFolder(entry,state.course));
 const detail=stats?statistics(fill):inCatalog?catalog(fill,visibleEntries):assignments(fill,visibleEntries);
 return '<section class="registry-shell '+(stats?'reg-stat-mode':'')+' '+(inCatalog?'reg-catalog-mode '+(state.classify==='topics'?'reg-topic-mode':''):'')+' '+(state.role==='student'&&state.studentLayout==='status'?'reg-student-master':'')+'" aria-label="Раздел Задания">'+header()+rail()+'<div class="reg-body">'+(stats?'':master(folderEntries,entries.filter(entry=>matchCourse(entry,state.course))))+'<main class="reg-detail" aria-label="'+tabs[state.tab]+'">'+detail+'</main></div></section>';
}
function getTemplate(id){return templates.find(t=>t.id===id)||templates.find(t=>t.id==='test')}
function newTemplate(){const t={id:'draft-'+Date.now(),title:'Новое задание',course:state.classify==='courses'&&state.course!=='all'?state.course:'beginner',topic:state.classify==='topics'&&state.course!=='all'?state.course:state.filter.startsWith('topic')?state.filter:'topic2',points:38,desc:'Добавьте вопросы и настройте задание.',draft:true};templates.unshift(t);saveDrafts();return t}
function saveDrafts(){try{localStorage.setItem('lms-task-registry-drafts',JSON.stringify(templates.filter(t=>t.draft)))}catch{}}
function updateTemplate(id,title,points){const t=templates.find(x=>x.id===id);if(t){t.title=title;t.points=points;saveDrafts()}}
function createFolder(title){state.folders.push(title);try{localStorage.setItem('lms-task-registry-folders',JSON.stringify(state.folders))}catch{}state.classify='topics';state.course='all'}
function getIssued(id){return [...schoolRows,...ownRows,...adminOwn,...archiveRows].find(a=>a.id===id)||schoolRows[0]}
window.TaskRegistry={state,roleTitles:roles,permitted,tabs,screen,hash,read,draw,setRole,setTab,select,getTemplate,newTemplate,updateTemplate,createFolder,getIssued,issuedMenuItems,clearFilters,people,templates,teacherName};
})();
