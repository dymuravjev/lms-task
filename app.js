'use strict';
import {mountInlineAuthor} from './widget-editor/inline-author.mjs';
import {makeConfig,optionChoice,singleChoice,multipleChoice,visibleTypes} from './widget-editor/question-catalog.mjs';
import {toolbarType,installTypeNavigation} from './widget-editor/type-navigation.mjs';
import {freshRow} from './widget-editor/question-author.mjs';
import {constructorDesign,constructorStyleVars,designDefaults,COLOR_DEFAULTS,FONT_CHOICES,FONT_ROLES,EXTRA_LABELS,safeMediaUrl,renderConstructorPanel,renderConstructorExtra} from './constructor-panels.mjs?v=shared-topics-1';

// C003 / C006 / C008 / C009 / C010 / C013 / C015 / C016 / C017.
// UI prototype, independent of backend. All mutable demo data stay in this browser.
const ICONS={
  plus:'<path d="M12 3v18M3 12h18"/>',x:'<path d="m5 5 14 14M19 5 5 19"/>',check:'<path d="m4 12 5 5L20 7"/>',arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="m16 3-9 9 9 9"/>',chevron:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',collapse:'<path d="m5 5 5 7-5 7m8-14 5 7-5 7"/>',
  gear:'<path d="m9 3 .8 2.3 2.2.5 2.2-.5L15 3l2.6 1.5-.5 2.4 1.5 1.6 2.4-.5.9 2.8-2 1.5v2.3l2 1.5-.9 2.8-2.4-.5-1.5 1.6.5 2.4L15 23l-1-2.4-2-.5-2 .5L9 23l-2.6-1.5.5-2.4-1.5-1.6-2.4.5-.9-2.8 2-1.5v-2.3l-2-1.5.9-2.8 2.4.5 1.5-1.6-.5-2.4z" transform="translate(0 -1) scale(.96)"/><circle cx="12" cy="12" r="3.1"/>',
  verify:'<path d="m9 2 3 2 3-2 2 3 3 1-.1 4 2.1 2-2.1 2 .1 4-3 1-2 3-3-2-3 2-2-3-3-1 .1-4L2 12l2.1-2L4 6l3-1z"/><path d="m8 12 3 3 5-5"/>',
  manual:'<path d="M5 13V6c0-2 3-2 3 0v5-7c0-2 3-2 3 0v7-8c0-2 3-2 3 0v8-5c0-2 3-2 3 0v8l2-2c2-2 4 1 2 3l-5 6c-1 1-3 2-6 1-4-1-5-4-5-9Z"/>',
  radio:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.4" fill="currentColor" stroke="none"/>',match:'<circle cx="4" cy="5" r="2.5"/><circle cx="20" cy="5" r="2.5"/><circle cx="4" cy="19" r="2.5"/><circle cx="20" cy="19" r="2.5"/><path d="M6.5 5h11M6.5 19h11"/>',text:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M8 7h8m-4 0v10"/>',doc:'<path d="M5 2h10l5 5v15H5zM15 2v6h5M8 12h8m-8 4h8m-8 3h5"/>',edit:'<path d="m4 16 12-12 4 4-12 12-5 1zM14 6l4 4"/>',copy:'<rect x="7" y="6" width="14" height="15" rx="3"/><path d="M17 3H5a2 2 0 0 0-2 2v12"/>',dots:'<circle cx="12" cy="4" r="1.8" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="12" cy="20" r="1.8" fill="currentColor" stroke="none"/>',dotsH:'<circle cx="4" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="20" cy="12" r="1.8" fill="currentColor" stroke="none"/>',
  filter:'<path d="M2 4h20l-8 9v6l-4 2v-8z"/>',chart:'<path d="M3 3v18h19M6 18V8h3v10m3 0V4h3v14m3 0v-7h3v7"/>',bulk:'<path d="M2 3h20M5 11h14M9 16h7l-3.5 5z"/>',cards:'<path d="m3 3 12-1 4 16-12 2zM16 5l6 4-4 12-5-2"/>',flag:'<path d="M5 22V2c7-4 8 5 15 1l-3 11c-6 4-8-5-12-1"/>',magic:'<path d="m4 4 16 16M4 1v6M1 4h6m9-2 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>',link:'<path d="m10 14 4-4M8 15l-2 2a4 4 0 0 1-6-5l5-5a4 4 0 0 1 6 0m2 2 2-2a4 4 0 0 1 6 5l-5 5a4 4 0 0 1-6 0" transform="translate(1 0)"/>',
  chat:'<path d="M15 12a7 6 0 1 0-12 4l-1 4 5-2a8 8 0 0 0 5 0M15 9a7 6 0 0 1 5 10l1 3-4-1a7 6 0 0 1-7-3 7 6 0 0 1 5-9Z"/>',history:'<path d="M5 19V4h16l-3 4h-2v11a2 2 0 0 1-2 2H2v-2h10v-2M16 4v4M8 11l3 3 4-5"/>',dockBack:'<path d="m10 5-5 7 5 7m8-14-5 7 5 7"/>',desktop:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 19h4"/>',undo:'<path d="m8 4-6 6 6 6M3 10h12a7 7 0 0 1 0 14" transform="translate(0 -2)"/>',redo:'<path d="m16 4 6 6-6 6M21 10H9a7 7 0 0 0 0 14" transform="translate(0 -2)"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',sliders:'<path d="M2 5h20M2 12h20M2 19h20"/><circle cx="8" cy="5" r="2.3" fill="var(--shell)"/><circle cx="16" cy="12" r="2.3" fill="var(--shell)"/><circle cx="9" cy="19" r="2.3" fill="var(--shell)"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 10c0 4 16 4 16 0M4 14c0 4 16 4 16 0"/>',layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',image:'<rect x="2" y="3" width="20" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-5 4 4 4-6 5 7"/>'};
const KIT_COMMANDS={x:'e66c',plus:'eb64',gear:'e61b',chart:'e91b',filter:'e9ac',layers:'ebf9',link:'e6a7',magic:'e998',desktop:'e730',phone:'e637',dotsH:'eab4',undo:'e608',redo:'e6a1',eye:'eab9',sliders:'eb66',chat:'e90f',restore:'e629',spread:'e61a',copyRail:'ea2f',shareRail:'e967',viewRail:'e6eb',bulk:'e67d'};
Object.assign(ICONS,{paint:'<rect x="2" y="3" width="15" height="7" rx="2"/><path d="M17 6h4v6H10v3m0 0v7m-2-7h4v7H8z"/>',typeface:'<path d="M5 3h14M12 3v18m-5 0h10M5 3v3m14-3v3"/>',video:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',save:'<path d="M4 3h13l4 4v14H3V3h1m2 0v7h11V3M7 21v-7h10v7"/>'});
const kitCommand=name=>KIT_COMMANDS[name]?'<span class="lms-kit-icon" aria-hidden="true">&#x'+KIT_COMMANDS[name]+';</span>':null;
const ico=name=>kitCommand(name)||`<svg aria-hidden="true" viewBox="0 0 24 24">${ICONS[name]||ICONS.doc}</svg>`;

const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ib=(icon,action,label,extra='',id='')=>`<button type="button" class="icon-button ${extra}" data-action="${action}" ${id!==''?`data-id="${esc(id)}"`:''} title="${esc(label)}" aria-label="${esc(label)}">${ico(icon)}</button>`;
const TYPES={single:'Единичный выбор',match:'Соответствие',text:'Простой текст',essay:'Развернутый ответ',number:'Числовой ответ',file:'Загрузка файла',multi:'Множественный выбор',boolean:'Верно / Неверно','image-choice':'Выбор изображения'};
const WIDGET_TYPES=visibleTypes.map(t=>t.id);
const DIFF={1:'Лёгкий',2:'Средний',3:'Сложный'};
const seedQuestions=[
  {id:1,title:'Как правильно спросить имя человека?',type:'single',points:2,difficulty:1,verification:'auto',answers:['What your name?','Who is your name?','How your name?','What is your name?'],correct:3},
  {id:2,title:'Выберите правильную форму глагола',type:'single',points:3,difficulty:2,verification:'auto',answers:['I am','I is','I are'],correct:0},
  {id:3,title:'Сопоставьте слова и переводы',type:'match',points:4,difficulty:2,verification:'auto',answers:['Hello — Привет','Book — Книга','Goodbye — До свидания'],correct:0},
  {id:4,title:'Заполните пропуски в предложении',type:'text',points:4,difficulty:2,verification:'auto',answers:['am'],correct:0},
  {id:5,title:'Прочитайте текст и ответьте на вопрос',type:'text',points:5,difficulty:2,verification:'manual',answers:[],correct:0},
  {id:6,title:'Текст о себе',type:'essay',points:12,difficulty:3,verification:'manual',answers:[],correct:0}
];
const clone=x=>JSON.parse(JSON.stringify(x));
const sections=ids=>[{id:'welcome',title:'Приветствие',kind:'welcome',questions:[],extras:[]},{id:'grammar',title:'Грамматика',kind:'grammar',questions:ids.filter(x=>x!==6),extras:[]},{id:'written',title:'Письменная часть',kind:'written',questions:ids.filter(x=>x===6),extras:[]},{id:'passed',title:'Итог: Сдал',kind:'passed',questions:[],extras:[]},{id:'failed',title:'Итог: Не сдал',kind:'failed',questions:[],extras:[]}];
const initial=()=>({title:'Онлайн тест на уровень английского языка',threshold:10,max:38,questions:clone(seedQuestions),variants:[{id:1,title:'Вариант 1',method:'manual',sections:sections([1,2,6])},{id:2,title:'Вариант 2',method:'manual',sections:sections([3,4,5])},{id:3,title:'Вариант 3',method:'auto',sections:sections([1,4])},{id:4,title:'Вариант 4',method:'auto',sections:sections([2])}],published:false,comments:[],log:[]});
const SHARED_CONSTRUCTOR_PAGES = {
 welcome:'Приветствие',
 passed:'Итог: Сдал',
 failed:'Итог: Не сдал',
};

function newConstructorTopic(title='Вопросы',id='author-main'){
 return {id,title,kind:'custom',questions:[],extras:[]};
}
function newSharedConstructorPages(){
 return Object.fromEntries(Object.entries(SHARED_CONSTRUCTOR_PAGES).map(([kind,title])=>
   [kind,{id:'shared-'+kind,title,kind,questions:[],extras:[]}]));
}
function normalizeConstructorPages(model){
 if(model.sharedPages) return;
 model.sharedPages = newSharedConstructorPages();
 for(const variant of model.variants) {
   variant.sections = variant.sections.filter(section=>{
     const kinds = section.kind==='result' ? ['passed','failed']
       : Object.hasOwn(model.sharedPages,section.kind) ? [section.kind] : [];
     for(const kind of kinds) {
       const page = model.sharedPages[kind];
       if(section.kind===kind && section.title && page.title===SHARED_CONSTRUCTOR_PAGES[kind]) page.title=section.title;
       page.questions = [...new Set([...page.questions,...(section.questions||[])])];
       for(const widget of section.extras||[]) page.extras.push({...widget,id:page.id+'-extra-'+(page.extras.length+1)});
     }
     if(kinds.length && model.progressive?.activeSectionId===section.id && variant.id===model.progressive.activeVariantId) {
       model.progressive.activeSectionId = model.sharedPages[kinds[0]].id;
     }
     return !kinds.length;
   });
   if(!variant.sections.length) variant.sections.push(newConstructorTopic());
 }
}
const standaloneView = document.body.dataset.standaloneView;
const alternateLayout = standaloneView === 'survey';
const baseStore = 'lms-task/prototype/v1';
const STORE = baseStore + (alternateLayout ? '/constructor' : standaloneView === 'card' ? '/variant-a' : '');
let templateKey = 'test';
const modelKey = () => templateKey === 'test' ? STORE : STORE + '/' + templateKey;
let data = initial();
let hasSurveyDraft = false;
try {
  const snapshot = localStorage.getItem(STORE);
  let saved = JSON.parse(snapshot ?? (standaloneView === 'card' ? localStorage.getItem(baseStore) : null));
  if (alternateLayout && (!saved || JSON.stringify(saved) === JSON.stringify(data))) {
    const previousDraft = JSON.parse(localStorage.getItem(STORE + '/first'));
    if (previousDraft && Array.isArray(previousDraft.questions) && Array.isArray(previousDraft.variants)) saved = previousDraft;
  }
  if (saved && Array.isArray(saved.questions) && Array.isArray(saved.variants)) {
    data = saved;
    hasSurveyDraft = alternateLayout && JSON.stringify(saved) !== JSON.stringify(initial());
  }
  // Copy the old shared card once so subsequent registry edits stay in main.
  if (standaloneView === 'card' && snapshot === null) localStorage.setItem(STORE, JSON.stringify(data));
} catch {}
if(alternateLayout)normalizeConstructorPages(data);
let view='questions',variantId=1,sectionId='grammar',widgetId=1,selectedQ=2,masterOpen=false,masterDocked=false,cardExpanded=false,editorBaseline=null,expanded=new Set(['grammar','written']),device=alternateLayout?'laptop':'desktop',preview=false,answerSelection={},searchText='',filter='all',tab='main',panel=null,modal=null,pop=null,bulk=false,checked=new Set(),undoStack=[],redoStack=[],toastTimer;
const app=document.getElementById('app');
const persist=()=>{try{if(!alternateLayout||demoFill==='typical')localStorage.setItem(modelKey(),JSON.stringify(demoFill==='typical'?data:typicalData))}catch(e){}};
const log=message=>data.log.unshift({message,time:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})});
function change(fn,message){undoStack.push(clone(data));if(undoStack.length>40)undoStack.shift();redoStack=[];fn();if(message)log(message);persist();const reset=document.querySelector('.restore-button');if(reset)reset.disabled=!editorBaseline||JSON.stringify(data)===JSON.stringify(editorBaseline)}
function toast(message){let el=document.getElementById('toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2300)}
const nextId=items=>Math.max(0,...items.map(x=>Number(x.id)||0))+1;
const FIRST_DRAFT_ID=-1;
const getQ=id=>data.questions.find(q=>q.id===Number(id))||(Number(id)===FIRST_DRAFT_ID?data.progressive?.firstDraft:undefined);
const blankAuthorQuestion=id=>({id,title:'',description:'',type:'single',points:2,difficulty:1,verification:'auto',answers:['Вариант 1'],correct:-1});
function ensureProgressive(){if(!data.progressive)data.progressive={activeVariantId:null,firstDraft:blankAuthorQuestion(FIRST_DRAFT_ID)};return data.progressive}
function isConstructorView(){return alternateLayout&&cardOpen&&view==='questions'&&tab==='main'}
function isProgressiveView(){return view==='questions'&&tab==='main'&&(alternateLayout||!!data.progressive||(!data.questions.length&&!data.variants.length))}
function activeAuthorVariant(){const p=ensureProgressive();return data.variants.find(v=>v.id===p.activeVariantId)||data.variants[0]}
function authorQuestionList(){const p=ensureProgressive(),v=activeAuthorVariant();if(!v)return [p.firstDraft||(p.firstDraft=blankAuthorQuestion(FIRST_DRAFT_ID))];p.activeVariantId=v.id;return v.sections.flatMap(s=>s.questions).map(getQ).filter(Boolean)}
function hasAuthorStructure(){return !!data.progressive&&(data.variants.length>1||((activeAuthorVariant()?.sections||[]).reduce((n,s)=>n+s.questions.length,0)>1))}
function newAuthorVariant(){const id=nextId(data.variants),v={id,title:'Вариант '+id,method:'manual',sections:[newConstructorTopic()]};data.variants.push(v);ensureProgressive().activeVariantId=id;return v}
function promoteFirstQuestion(){let v=activeAuthorVariant();if(v)return v;let p=ensureProgressive(),q=clone(p.firstDraft||blankAuthorQuestion(FIRST_DRAFT_ID));q.id=nextId(data.questions);data.questions.push(q);v=newAuthorVariant();v.sections[0].questions.push(q.id);delete p.firstDraft;widgetId=q.id;selectedQ=q.id;return v}
function saveAuthorDraft(requireQuestion=false){const p=ensureProgressive();if(data.variants.length){persist();return true}const q=p.firstDraft;if(!q?.title.trim()){persist();if(requireQuestion)toast('Сначала введите вопрос');return !requireQuestion}change(()=>promoteFirstQuestion(),'Добавлен первый вопрос');render();return true}
function addAuthorItem(kind,after=null){const p=ensureProgressive();if(!data.variants.length&&!p.firstDraft?.title.trim()){toast('Сначала введите первый вопрос');document.querySelector('.first-question-widget .canvas-title')?.focus();return}
 change(()=>{let v=promoteFirstQuestion();if(kind==='variant')v=newAuthorVariant();const q=blankAuthorQuestion(nextId(data.questions));data.questions.push(q);const list=v.sections[0].questions,at=kind==='question'&&after!=null?list.indexOf(Number(after)):-1;if(at>=0)list.splice(at+1,0,q.id);else list.push(q.id);p.activeVariantId=v.id;widgetId=q.id;selectedQ=q.id},kind==='variant'?'Добавлен вариант':'Добавлен вопрос');render();requestAnimationFrame(()=>{const field=document.querySelector('#widget-'+widgetId+' .canvas-title');field?.scrollIntoView({block:'nearest'});field?.focus({preventScroll:true})})
}
const getV=()=>data.variants.find(v=>v.id===Number(variantId))||data.variants[0];
const getS=()=>getV()?.sections.find(s=>s.id===sectionId)||getV()?.sections[0];
const vCount=v=>v.sections.reduce((n,s)=>n+s.questions.length,0);
const qIcon=q=>({single:'radio',match:'match',text:'text',essay:'doc'}[q.type]||'doc');
// Host application behind the task-card overlay. Demo content only.
const HOME_ICONS={
  courses:'<path d="m2 8 10-5 10 5-10 5-10-5Zm4 2v6c3 4 9 4 12 0v-6M22 8v8"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18M7 14h2m3 0h2m3 0h1M7 17h2m3 0h2"/>',
  tasks:'<rect x="3" y="3" width="15" height="18" rx="1"/><path d="M7 7h7M7 11h5M7 15h3m2 4 1-4 7-7 3 3-7 7-4 1Z"/>',
  inbox:'<path d="M5 3h15v18H5zM2 3h6m2 8 3 3 5-6"/>',
  people:'<circle cx="9" cy="6" r="4"/><path d="M2 21v-4a7 7 0 0 1 14 0v4H2m15-17a4 4 0 0 1 0 8m2 2c3 1 3 4 3 7"/>',
  student:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-3a7 7 0 0 1 9-6m2 2h9v7h-9zM15 17h5"/>',
  sales:'<path d="M3 13h18l-2-7H5l-2 7Zm0 0v8h18v-8M7 17h2m3 0h2M7 6V3h10v3"/>',
  money:'<path d="M8 3h6a6 6 0 0 1 0 12H8m0-12v19M4 15h4m-4 4h15"/>',
  catalog:'<path d="m4 4-2 8v9h20v-9l-2-8H4Zm-2 8h6l2 4h4l2-4h6M6 8h12"/>',
  documents:'<path d="m2 9 20-6-7 18-4-8-9-4Zm9 4L22 3"/>',
  contacts:'<path d="M17 7a8 6 0 1 0-13 8l-1 4 5-3m9-6a6 5 0 1 1 4 9l1 3-4-2"/>',
  meetings:'<circle cx="8" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M2 19v-3a6 6 0 0 1 12 0v3H2m14-7a6 6 0 0 1 7 6v1h-5"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  bell:'<path d="M4 17h16l-2-4V8a6 6 0 0 0-12 0v5zM9 20a3 3 0 0 0 6 0"/>',
  alert:'<path d="m12 2 11 20H1L12 2Z" fill="#f34e47" stroke="none"/><path d="M12 8v6m0 4h.01" stroke="white"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
};
const homeIcon=(name)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${HOME_ICONS[name]||ICONS[name]||ICONS.doc}</svg>`;
const homeNav=[
  ['courses','Курсы'],['calendar','Занятия'],['tasks','Задания'],['inbox','Входящие',true],
  ['people','Сотрудники',true],['student','Ученики'],['sales','Продажи'],['money','Деньги'],
  ['catalog','Каталог'],['documents','Документы'],['contacts','Контакты','94'],['meetings','Встречи'],
  ['calendar','Календарь',true],['student','Профиль'],['gear','Настройки']
];
const accordionGlyphs={books:'e913',building:'e95a',courses:'e959',tasks:'e943',registryTasks:'e93a',inbox:'e93c',people:'e938',student:'e970',client:'e96f',sales:'e926',money:'e936',catalog:'e930',documents:'e93e',contacts:'e928',meetings:'e979',calendar:'e94b',gear:'e92d'};

const registryHomeNav=[
  ['courses','Курсы'],['calendar','Занятия'],['registryTasks','Задания'],['inbox','Входящие',[5,145]],
  ['people','Сотрудники',true],['student','Ученики'],['sales','Продажи'],['catalog','Каталог'],
  ['documents','Документы'],['contacts','Контакты','1'],['meetings','Встречи'],['calendar','Календарь',true],
  ['profile','Мельников Д.'],['gear','Настройки']
];
function homeNavItem([icon,label,extra],inRegistry){
  const profile=icon==='profile';
  const actions=label==='Задания'
    ? 'data-action="openTasks" title="Открыть раздел Задания"'
    : `data-action="homeFeedback" data-id="${esc(profile?'Профиль':label)}"`;
  let glyph;
  if(label==='Календарь'){
    glyph=`<span class="accordion-date-icon">${inRegistry?9:7}</span>`;
  }else if(profile&&window.RegistryAssets?.profile){
    glyph=`<img class="reg-account-avatar" src="${window.RegistryAssets.profile}" alt="">`;
  }else{
    glyph=accordionGlyphs[icon]?String.fromCodePoint(parseInt(accordionGlyphs[icon],16)):homeIcon(icon);
  }
  let detail='';
  if(Array.isArray(extra)){
    detail=`<small class="accordion__extra"><span class="accordion__count--attention">${extra[0]}</span><span>${extra[1]}</span></small>`;
  }else if(extra===true){
    detail=inRegistry?'<span class="accordion__extra" aria-hidden="true"><i class="accordion__chevron"></i></span>':'<small class="accordion__extra">›</small>';
  }else if(extra){
    detail=`<small class="accordion__extra">${extra}</small>`;
  }
  return `<button class="accordion__item" aria-label="${esc(label)}" ${actions}><span class="accordion__icon" aria-hidden="true">${glyph}</span><span class="accordion__title">${esc(label)}</span>${detail}</button>`;
}
function homeAccordion(items){return items.map(item=>homeNavItem(item,items===registryHomeNav)).join('')}
function homePage(){
 const weekdays=['пн','вт','ср','чт','пт','сб','вс'];
 return `<div class="lms-home" aria-label="Главная страница Saby LMS">
   <aside class="sidebar" id="lms-sidebar"><div class="sidebar__header">
   <div class="sidebar__top"><button class="sidebar__bird" data-action="homeFeedback" data-id="Главная" title="Saby LMS" aria-label="Saby LMS">&#xe9e2;</button><span class="sidebar__logo"><span class="sidebar__logo-name">saby</span><span class="sidebar__logo-title">lms</span></span><button class="home-ellipsis app-menu-trigger" data-action="appMenu" aria-label="Меню приложений" title="Меню приложений"><i></i><i></i><i></i></button></div>
   <div class="sidebar__bottom"><button class="sidebar__toggle" data-action="toggleAccordion" aria-label="Свернуть или развернуть аккордеон"></button><span class="sidebar__scheme">оптимальная</span></div></div>
   <nav class="accordion" aria-label="Основная навигация LMS">${homeAccordion(homeNav)}</nav></aside>
   <main class="home-content"><div class="home-search"><input type="search" placeholder="Найти" aria-label="Поиск на главной странице"></div>
   <section class="home-calendar"><div class="home-dates"><div class="home-today"><strong>Сегодня</strong><small>понедельник</small></div>${Array.from({length:24},(_,i)=>{let d=i+8,day=weekdays[(i+1)%7];return `<div class="home-day ${day==='сб'||day==='вс'?'weekend':''}"><span>${d}</span><small>${day}</small></div>`}).join('')}</div><div class="home-calendar-body"><span class="home-clock">12:28</span><span>Время есть, может <u>встретимся?</u></span></div><div class="home-calendar-arrows">⌃ &nbsp;⌄</div></section>
   <section class="home-courses"><h2>Мои курсы</h2><div class="home-cards">
   <article class="home-course home-course-muffin"><div class="home-cover"></div><div class="home-card-caption"><small>▰▰▰▰▰▰▰▰▰ 0% &nbsp; 0 баллов</small><h3>Ванильные маффины с изюмом</h3><div class="home-teacher"><span class="home-avatar">Е</span><span>Елена · Преподаватель</span></div></div></article>
   <article class="home-course home-course-paid"><div class="home-cover"></div><div class="home-card-caption"><h3>Платный</h3><div class="home-teacher"><span class="home-avatar">А</span><div>Алексей<small>Автор курса</small></div></div></div></article>
   </div></section>
   <section class="home-catalog"><h2>Доступные курсы</h2><div class="home-catalog-strip"></div></section>
   </main><aside class="home-tools" aria-label="Инструменты LMS"><span>${homeIcon('grid')}</span><div class="home-tools-bottom"><span class="home-tool-blue">↳<small>2</small>↳</span>${['doc','calendar','phone','chat'].map(i=>`<span>${homeIcon(i)}</span>`).join('')}<span class="home-help">?</span></div></aside>
   <aside class="home-notices" aria-label="Уведомления"><section><h3>безопасность <small>1</small></h3><div class="home-notice">${homeIcon('desktop')}<div><strong>Вход в кабинет</strong><p>Выполнен вход в систему</p></div><time>10:52</time></div></section>
   <section><h3>уведомления <small>3</small></h3><div class="home-notice">${homeIcon('bell')}<div><strong>Новые уведомления</strong><p>Проверьте доступные материалы</p></div><time>12:23</time></div></section>
   <section><h3>сообщения <small>1/3</small></h3><div class="home-notice">${homeIcon('chat')}<div><strong>Учебная группа</strong><p>Создан вебинар</p><small class="home-link">+2 сообщения</small></div><time>2 дек</time></div></section>
   <section><h3>документы</h3><div class="home-notice">${homeIcon('doc')}<div><strong>Учебные материалы</strong><p>Обновлены документы курса</p></div></div></section>
   <section><h3>интеграции <small>2</small></h3><div class="home-notice">${homeIcon('alert')}<div><strong>Выгрузка в каталог</strong><p>0 ошибок</p></div><time>12:01</time></div></section>
   <span class="home-notice-settings">Настроить</span></aside>
   <div id="registry-pane"></div>
 </div>`;
}
let cardOpen=true,taskHost,firstRender=true;
function ensureHost(){
 if(taskHost)return;
 app.innerHTML=homePage()+'<div class="task-panel" id="task-panel" aria-label="Настройка задания"></div>';
 taskHost=document.getElementById('task-panel');
 if (standaloneView) {
   app.querySelector('.lms-home').inert = true;
   const reopen = document.createElement('button');
   reopen.type = 'button';
   reopen.className = 'primary-btn standalone-reopen';
   reopen.textContent = alternateLayout ? 'Открыть опрос' : 'Открыть карточку задания';
   reopen.hidden = true;
   reopen.addEventListener('click', () => navigate('questions'));
   app.append(reopen);
 }
}

// Compatibility with the classic registry script, which calls these glyph renderers.
window.ico=ico;window.homeIcon=homeIcon;
const registry=window.TaskRegistry;let backgroundPage='tasks',templateTitle=null;
let demoFill='typical',typicalData=data,typicalUndo=undoStack,typicalRedo=redoStack,activeScreen='questions',masterWidth='normal',homeCollapsed=false,attachmentName='',feedParticipants=false;
let progressiveContentsDocked=true,collapsedProgressiveVariants=new Set();
const canvasAuthorMounts=[];
let closeCanvasTypeMenu=()=>{};
const screenFill={chat:(data.comments?.length?'typical':'first'),answers:'first',...(alternateLayout?{questions:hasSurveyDraft?'typical':'first'}:{})};
let constructorContentsOpen=true,constructorPanel=null,constructorFontExpanded=null,constructorColorExpanded=null,constructorForceStructure=false,constructorRightMode='overlay',constructorLastPanel='shop';
const constructorCollapsed=new Set();
const screenName=()=>!cardOpen?(backgroundPage==='tasks'?registry.screen():'home'):tab==='main'?view:tab;
function restoreTypical(){if(demoFill==='typical'){typicalData=data;typicalUndo=undoStack;typicalRedo=redoStack}else{data=typicalData;undoStack=typicalUndo;redoStack=typicalRedo}demoFill='typical'}
function currentRoute(){return !cardOpen?(standaloneView?'#closed':backgroundPage==='tasks'?registry.hash():'#home'):tab!=='main'?'#'+tab:view==='editor'?'#variant/'+variantId:'#'+view}
function saveRoute(){history.replaceState(null,'',currentRoute())}
const SURVEY_QUESTION_COUNTS = { first: 0, oneQuestion: 1, twoQuestions: 2, twoVariants: 2, max: 28 };
function applySurveyFill(fill) {
 constructorContentsOpen = true;
 constructorForceStructure = false;
 constructorCollapsed.clear();
 answerSelection = {};
 if (!Object.hasOwn(SURVEY_QUESTION_COUNTS, fill)) return;
 const count = SURVEY_QUESTION_COUNTS[fill];
 data.title = count ? 'Опрос по заданию' : 'Новое задание';
 data.threshold = 0;
 data.max = 10;
 data.published = false;
 data.questions = [];
 data.variants = [];
 data.sharedPages = newSharedConstructorPages();
 data.progressive = {activeVariantId: null, firstDraft: null};
 selectedQ = null;
 widgetId = null;
 if (!count) return;
 const surveyQuestions = [
   {title: 'Как вам задание?', description: 'Выберите один вариант ответа.', answers: ['Понравилось', 'Нужны доработки']},
   {title: 'Были ли понятны инструкции?', description: '', answers: ['Да', 'Не совсем']},
 ];
 data.questions = Array.from({length: count}, (_, index) => {
   const id = index + 1;
   if (fill !== 'max') return {...blankAuthorQuestion(id), ...surveyQuestions[index]};
   const sample = clone(seedQuestions[index % seedQuestions.length]);
   return {...sample, id, title: sample.title + ' · ' + id};
 });
 const questionIds = data.questions.map(question => question.id);
 const firstVariant = newAuthorVariant();
 firstVariant.sections[0].questions = questionIds;
 if (fill === 'twoVariants') newAuthorVariant().sections[0].questions = [...questionIds].reverse();
 data.progressive.activeVariantId = firstVariant.id;
 data.progressive.activeSectionId = firstVariant.sections[0].id;
 widgetId = questionIds[0];
 selectedQ = widgetId;
}
function saveSurveyDraft() {
 demoFill = 'typical';
 screenFill.questions = 'typical';
 restoreTypical();
 persist();
 editorBaseline = clone(data);
 render();
}
function applyFill(screen,fill){
 restoreTypical();activeScreen=screen;demoFill=fill||'typical';screenFill[screen]=demoFill;
 searchText='';filter='all';bulk=false;checked.clear();if(demoFill!=='typical'){data=clone(typicalData);undoStack=[];redoStack=[]}
 if(screen.startsWith('registry')){
   if(fill==='emptySearch'){registry.state.search='нет совпадений';registry.state.syntheticSearch=true}
   else if(registry.state.syntheticSearch){registry.state.search='';registry.state.syntheticSearch=false}
   if(fill==='emptyFilter'){registry.state.filter='review';registry.state.syntheticFilter=true}
   else if(registry.state.syntheticFilter){registry.state.filter='all';registry.state.syntheticFilter=false}
 }
 if(screen==='questions'){
   if (alternateLayout) {
     applySurveyFill(fill);
     return;
   }
   if (fill === 'first') {
     progressiveContentsDocked = true;
     collapsedProgressiveVariants.clear();
     data.questions = [];
     data.variants = [];
     data.progressive = {activeVariantId: null, firstDraft: blankAuthorQuestion(FIRST_DRAFT_ID)};
     selectedQ = null;
     widgetId = FIRST_DRAFT_ID;

   }
   if(fill==='max'){for(let i=0;i<28;i++){const q=clone(seedQuestions[i%seedQuestions.length]);q.id=nextId(data.questions);q.title=['Выберите подходящий ответ','Определите значение выражения','Сопоставьте грамматические формы','Заполните пропуски в предложении'][i%4]+' · '+(i+7);data.questions.push(q)}}
   if(fill==='emptySearch')searchText='нет совпадений';
   if(fill==='emptyFilter'){data.questions.forEach(q=>q.verification='auto');filter='manual'}
 }
 if(screen==='comparison'){
   if(fill==='first')data.variants=[];
   if(fill==='max'){for(let i=0;i<24;i++){const id=nextId(data.variants);data.variants.push({id,title:'Вариант '+id,method:i%2?'manual':'auto',sections:sections([1,2,3,4,5,6].filter(x=>getQ(x)))})}}
   if(fill==='emptySearch')searchText='нет совпадений';
   if(fill==='emptyFilter'){data.variants.forEach(v=>v.method='auto');filter='manual'}
 }
 if(screen==='editor'){
  if(!data.variants.length){data=clone(data);data.variants=[{id:variantId||1,title:'Вариант '+(variantId||1),method:'manual',sections:[{id:'custom',title:'Раздел 1',kind:'custom',questions:[],extras:[]}]}]}
  let v=getV();if(!v.sections.some(s=>s.id===sectionId))sectionId=v.sections.some(s=>s.id==='grammar')?'grammar':v.sections[0].id;widgetId=getS()?.questions[0]||null;
  if(fill==='first'){v.sections=[{id:'custom',title:'Раздел 1',kind:'custom',questions:[],extras:[]}];sectionId='custom';widgetId=null}
  if(fill==='emptySection'){let sec=getS();sec.questions=[];sec.extras=[];sec.kind='custom';widgetId=null}
  if(fill==='max'){let sec=getS();for(let i=1;i<=10;i++){sec.extras.push({type:'text',title:'Материалы к вопросам · '+i,text:'Прочитайте пояснение и выполните задание самостоятельно. Выберите верный ответ и проверьте результат.'});v.sections.push({id:'max-'+i,title:'Дополнительный раздел '+i,kind:'custom',questions:data.questions.slice(0,3).map(q=>q.id),extras:[]})}expanded.add(sec.id)}
 }
 if(screen==='chat'){if(fill==='first')data.comments=[];if(fill==='max')data.comments=Array.from({length:26},(_,i)=>['Проверим формулировку вопроса и варианты ответов.','Обновила материалы к грамматике.','Согласен, можно подготовить следующий вариант.'][i%3]+' ('+(i+1)+')')}
 if(screen==='feed'){if(fill==='first')data.log=[];if(fill==='max')data.log=Array.from({length:25},(_,i)=>({message:['Изменены параметры задания','Добавлен вопрос в банк','Обновлён вариант','Сохранены изменения'][i%4],time:'12:'+String(58-i).padStart(2,'0')}))}
}
function switchDemoScreen(){const screen=screenName();if(activeScreen===screen)return;restoreTypical();if(screen==='editor'&&getV()){if(!getV().sections.some(s=>s.id===sectionId))sectionId=getV().sections[0].id;widgetId=getS()?.questions[0]||null}applyFill(screen,screenFill[screen]||'typical')}
function readRoute(){
 restoreTypical();panel=null;modal=null;pop=null;constructorPanel=null;constructorRightMode='overlay';preview=false;masterOpen=false;masterDocked=false;cardExpanded=false;
 let hash = location.hash;
 if (standaloneView) {
   if (hash === '#closed') {
     cardOpen = false;
     return;
   }
   if (alternateLayout || !hash || hash === '#home' || hash.startsWith('#tasks')) {
     hash = '#questions';
     if (location.hash && location.hash !== hash) history.replaceState(null, '', hash);
   }
 }
 if(!hash||hash==='#home'||hash.startsWith('#tasks')){
   cardOpen=false;templateTitle=null;view='questions';tab='main'; backgroundPage=hash==='#home'?'home':'tasks';
   if(backgroundPage==='tasks')registry.read(hash||'#tasks/school');
   applyFill(screenName(),screenFill[screenName()]||'typical');return
 }
 cardOpen=true;const m=hash.match(/^#variant\/(\d+)$/);
 if(m&&data.variants.some(v=>v.id===Number(m[1]))){view='editor';variantId=Number(m[1]);sectionId=getV().sections.some(s=>s.id==='grammar')?'grammar':getV().sections[0].id;widgetId=getS().questions[0]||null;tab='main'}
 else if(['#answers','#statistics','#chat','#feed','#settings'].includes(hash)){if(view==='editor'&&!getV())view='questions';tab=hash==='#feed'?'settings':hash.slice(1)}
 else{view=hash==='#comparison'?'comparison':'questions';tab='main'}
 applyFill(screenName(),screenFill[screenName()]||'typical');editorBaseline=view==='editor'||isConstructorView()?clone(data):null
}
function goRegistry(){
 closeWidgetEditor();backgroundPage='tasks';const h=registry.hash();if(location.hash===h){readRoute();render()}else location.hash=h
}
function closeTaskCard(){
 if (standaloneView) {
   navigate('closed');
 } else if (backgroundPage === 'tasks') {
   goRegistry();
 } else {
   navigate('home');
 }
}
function openRegistryTemplate(id){
 const t=registry.getTemplate(id);restoreTypical();persist();templateKey=t.id;let next=t.draft?{...initial(),title:t.title,threshold:0,max:t.points,variants:[],questions:[]}:t.id==='test'?initial():{...initial(),title:t.title,max:t.points,threshold:Math.min(10,t.points)};
 try{const saved=JSON.parse(localStorage.getItem(modelKey()));if(saved&&Array.isArray(saved.questions)&&Array.isArray(saved.variants))next=saved}catch{}
 data=next;typicalData=data;undoStack=[];redoStack=[];typicalUndo=undoStack;typicalRedo=redoStack;templateTitle=null;demoFill='typical';screenFill.questions='typical';screenFill.comparison='typical';screenFill.editor='typical';selectedQ=2;activeScreen='questions';backgroundPage='tasks';navigate('questions')
}
function backgroundRender(){
 if (standaloneView && !firstRender) return;
 const home=document.querySelector('.lms-home');const pane=document.getElementById('registry-pane');if(!home||!pane)return;
 home.classList.toggle('is-registry',backgroundPage==='tasks');
 const accordion=home.querySelector('.accordion');if(accordion.dataset.context!==backgroundPage){accordion.innerHTML=homeAccordion(backgroundPage==='tasks'?registryHomeNav:homeNav);accordion.dataset.context=backgroundPage}const regNav=home.querySelector('[data-action="openTasks"]');regNav?.classList.toggle('is-selected',backgroundPage==='tasks');
 if(backgroundPage==='tasks'){const detail=pane.querySelector('.reg-detail'),master=pane.querySelector('.reg-master'),query=document.activeElement?.id==='reg-search',caret=query?document.activeElement.selectionStart:null,ds=detail?.scrollTop||0,ms=master?.scrollTop||0;pane.innerHTML=registry.draw(screenFill[registry.screen()]||'typical');pane.querySelector('.reg-detail').scrollTop=ds;if(pane.querySelector('.reg-master'))pane.querySelector('.reg-master').scrollTop=ms;if(query){let input=pane.querySelector('#reg-search');input?.focus();input?.setSelectionRange(caret,caret)}}
}
function navigate(target,id){
 closeWidgetEditor();if(target==='editor'&&demoFill!=='typical'&&!typicalData.variants.some(v=>v.id===Number(id))&&data.variants.some(v=>v.id===Number(id))){
   view='editor';tab='main';cardOpen=true;variantId=Number(id);sectionId=getV().sections[0].id;widgetId=getS().questions[0]||null;activeScreen='editor';masterOpen=false;masterDocked=false;editorBaseline=clone(data);panel=null;modal=null;pop=null;saveRoute();render();return
 }const hash=target==='editor'?`#variant/${id}`:`#${target}`;modal=null;pop=null;panel=null;if(location.hash===hash){readRoute();render()}else location.hash=hash}
function setCardTab(id){if(alternateLayout)return;closeWidgetEditor();if(id==='feed')id='settings';if(!['main','answers','statistics','chat','settings'].includes(id))return;panel=null;modal=null;pop=null;if(tab!==id){attachmentName='';feedParticipants=false}tab=id;cardOpen=true;switchDemoScreen();saveRoute();render()}
window.addEventListener('hashchange',()=>{closeWidgetEditor();readRoute();render()});readRoute();
function taskTab(id,title,icon){const selected=tab===id;return `<button class="tabs__item ${id==='main'?'tabs__item--main':''} ${selected?'is-selected':''}" role="tab" aria-selected="${selected}" title="${esc(title)}" aria-label="${esc(title)}" data-action="tab" data-id="${id}">${icon?`<span class="tabs__icon">${ico(icon)}</span>`:`<span class="tabs__caption" data-caption="${esc(title)}">${esc(title)}</span>`}</button>`}
function header(){return `<header class="app-header"><div class="header-top"><button class="threshold" data-action="threshold" title="Настроить порог сдачи"><span>Порог сдачи</span><span class="value">${data.threshold} из ${data.max} баллов</span></button><div class="header-actions"><button class="publish ${data.published?'is-published':''}" data-action="publish">${data.published?'Опубликовано':'Опубликовать'}</button><button class="btn-save" data-action="save" aria-label="Сохранить" title="Сохранить">${ico('check')}</button></div></div><div class="tabs tabs--size-4xl tabs--no-border tabs--padding-null task-tabs" role="tablist" aria-label="Вкладки задания">${taskTab('main',templateTitle||data.title)}<span class="tabs__space"></span>${taskTab('answers','Ответы')}${taskTab('statistics','Аналитика')}${taskTab('chat','Переписка','chat')}${taskTab('settings','Настройки задания','sliders')}</div></header>`}
function rail(){let editor=view==='editor'&&tab==='main';return `<aside class="right-rail" aria-label="Команды карточки">${ib('x','closeCard','Закрыть карточку','close-top')}${editor?`${ib('plus','addQuestion','Добавить вопрос','create-question')}${ib('db','bank','Из банка')}${ib('layers','widgets','Виджеты')}<div class="rail-gap"></div>`:''}${ib('gear','settings','Настройки задания')}${ib('chart','tab','Аналитика','','statistics')}${ib('bulk','bulk','Массовые операции',bulk?'is-active':'')}${ib('cards','panel','Связанные материалы','','Материалы')}${ib('flag','panel','Отметки','','Отметки')}${ib('magic','generateVariant','Сгенерировать вариант')}${ib('link','share','Ссылка на задание')}<button class="help" data-action="panel" data-id="Помощь" title="Помощь" aria-label="Помощь">?</button></aside>`}
const filterNames={all:'Все',auto:'Автоматически',manual:'Вручную',easy:'Лёгкие',medium:'Средние',hard:'Сложные'};
function searchBar(){return `<div class="search-tools"><div class="search-box"><input id="search" aria-label="Поиск" placeholder="Найти" autocomplete="off" value="${esc(searchText)}"><button class="search-chip" data-action="filterMenu">${esc(filterNames[filter]||'Все')}</button></div>${ib('filter','filterMenu','Фильтр','filter-button')}</div>`}
function masterItem(title,action,id,selected=false,count=null,icon=null){
 return `<button class="ml__item ${selected?'is-selected':''}" ${selected?'aria-current="true"':''} data-action="${action}" data-id="${esc(id)}"><span class="ml__caption task-variant-caption"><span>${esc(title)}</span>${icon?`<span class="ml__icon">${ico(icon)}</span>`:''}</span>${count!==null?`<span class="ml__counter"><span class="ml__count">${count}</span></span>`:''}</button>`
}
function rootMaster(){return `<nav class="master" aria-label="Навигация по заданию"><div class="ml">${masterItem('Вопросы','navigate','questions',view==='questions',data.questions.length+(demoFill==='typical'&&data.questions.length===6?2:0))}${masterItem('Сравнение','navigate','comparison',view==='comparison')}<div class="ml variant-list">${data.variants.map(v=>masterItem(v.title,'openVariant',v.id,false,vCount(v),v.method==='manual'?'manual':'gear')).join('')}</div></div><div class="master-actions"><button class="text-action" data-action="createVariant">Создать вариант</button><button class="text-action" data-action="generateVariant">Сгенерировать</button></div></nav>`}
function emptyResult(screen){const noun=screen==='questions'?'вопросы':'варианты';const search=!!searchText,filtered=filter!=='all';return `<div class="empty context-empty"><strong>${search?'Ничего не найдено':filtered?'Нет '+(screen==='questions'?'вопросов':'вариантов')+' по фильтру':screen==='questions'?'В задании пока нет вопросов':'В задании пока нет вариантов'}</strong><span>${search?'Попробуйте изменить запрос.':filtered?'Измените параметры отбора.':'Добавьте '+noun+', чтобы начать настройку.'}</span>${!search&&!filtered?`<button class="text-action" data-action="${screen==='questions'?'addQuestion':'createVariant'}">Добавить ${screen==='questions'?'вопрос':'вариант'}</button>`:''}</div>`}
function filteredQuestions(){return data.questions.filter(q=>q.title.toLowerCase().includes(searchText.toLowerCase())&&(filter==='all'||filter===q.verification||({easy:1,medium:2,hard:3}[filter]===q.difficulty)))}
function difficulty(q){return `<span class="difficulty ${['','low','medium','high'][q.difficulty]||'medium'}" title="${DIFF[q.difficulty]||''}">${[1,2,3].map(i=>`<i class="${i<=q.difficulty?'on':''}"></i>`).join('')}</span>`}
function questionsView(){let qs=filteredQuestions();return `<div class="question-list">${bulk?`<div class="bulk-row"><span>Выбрано: ${checked.size}</span><button data-action="checkAll">Выбрать все</button><button data-action="bulkDelete" ${!checked.size?'disabled':''}>Удалить</button><button data-action="bulk">Закрыть</button></div>`:''}${qs.length?qs.map(q=>`<article class="question-card ${selectedQ===q.id?'selected':''}" tabindex="0" data-action="selectQ" data-id="${q.id}" aria-label="${esc(q.title)}">${bulk?`<input type="checkbox" class="bulk-checkbox" aria-label="Выбрать вопрос" data-check-id="${q.id}" ${checked.has(q.id)?'checked':''}>`:''}<span class="question-kind">${ico(qIcon(q))}</span><div class="question-title">${esc(q.title)}</div><div class="question-meta"><span class="score">${q.points}</span>${difficulty(q)}<span title="${q.verification==='auto'?'Автоматическая':'Ручная'} проверка">${ico(q.verification==='auto'?'verify':'manual')}</span></div><div class="question-actions">${ib('edit','editQuestion','Редактировать','',q.id)}${ib('copy','copyQuestion','Копировать','',q.id)}${ib('dots','questionMenu','Ещё','',q.id)}</div></article>`).join(''):emptyResult('questions')}</div>`}
function comparisonView(){let vs=data.variants.filter(v=>v.title.toLowerCase().includes(searchText.toLowerCase())&&(filter==='all'||!['manual','auto'].includes(filter)||filter===v.method));return `<div class="table-wrap"><table class="comparison-table"><thead><tr><th>Вариант</th><th>Вопросов</th><th>Макс. балл</th><th>Время</th><th>Создание</th></tr></thead><tbody>${vs.map(v=>`<tr tabindex="0" data-action="openVariant" data-id="${v.id}"><td>${esc(v.title)}</td><td>${vCount(v)}</td><td>${data.max} баллов</td><td>~ 28 минут</td><td><span class="method">${v.method==='manual'?'Вручную':'Автоматически'}${ico('chevron')}</span></td></tr>`).join('')}</tbody></table>${vs.length?'':emptyResult('comparison')}</div>`}
function progressiveMaster(qs){
 const v=activeAuthorVariant(),multiple=data.variants.length>1;
 const child=(q,i,nested)=>'<button type="button" class="ml__item '+(nested?'ml__item--level-1 ':'')+(Number(widgetId)===q.id?'is-selected':'')+'" '+(Number(widgetId)===q.id?'aria-current="true"':'')+' data-action="progressiveQuestion" data-id="'+q.id+'"><span class="ml__arrow ml__arrow--empty" aria-hidden="true"></span><span class="ml__icon">'+widgetTypeIcon(q.type)+'</span><span class="ml__caption">'+esc(q.title.trim()||'Вопрос '+(i+1))+'</span></button>';
 const questions=qs.map((q,i)=>child(q,i,multiple)).join('');
 const tree=multiple?data.variants.map(vv=>{
  const current=vv.id===v?.id,open=current&&!collapsedProgressiveVariants.has(vv.id);
  return '<div class="ml__item" role="button" tabindex="0" aria-expanded="'+open+'" data-action="progressiveVariant" data-id="'+vv.id+'"><button type="button" class="ml__arrow" data-action="progressiveToggleVariant" data-id="'+vv.id+'" aria-label="'+(open?'Свернуть ':'Раскрыть ')+esc(vv.title)+'"></button><span class="ml__icon">'+ico('doc')+'</span><span class="ml__caption">'+esc(vv.title)+'</span><span class="ml__counter"><span class="ml__count ml__count--secondary">'+vCount(vv)+'</span></span></div>'+(open?questions:'')
 }).join(''):questions;
 const lines=(multiple?data.variants.map(vv=>vv.id===v?.id):qs.map(q=>Number(widgetId)===q.id)).map(active=>'<span class="lsb__line '+(active?'is-active':'')+'"></span>').join('');
 return '<aside class="lsb progressive-structure '+(progressiveContentsDocked?'':'lsb--hover')+'" aria-label="Содержание задания"><div class="lsb__lines" tabindex="'+(progressiveContentsDocked?'-1':'0')+'" aria-label="Раскрыть содержание">'+lines+'</div><div class="lsb__panel"><header class="lsb__head"><div class="lsb__title"><h3 class="lsb__name">Содержание</h3><button type="button" class="btn btn--filled btn--style-pale btn--size-m btn--icon" data-action="progressiveAddMenu" aria-haspopup="menu" aria-expanded="false" aria-label="Добавить в содержание" title="Добавить"><span class="btn__icon" aria-hidden="true">&#xEADD;</span></button></div><div class="lsb__toggle"><button type="button" class="btn btn--filled btn--style-pale btn--size-m btn--icon" data-action="toggleProgressiveContents" aria-label="'+(progressiveContentsDocked?'Свернуть панель':'Закрепить панель')+'" title="'+(progressiveContentsDocked?'Свернуть панель':'Закрепить панель')+'"><span class="btn__icon" aria-hidden="true">&#x'+(progressiveContentsDocked?'EBFA':'EBFB')+';</span></button></div></header><div class="lsb__list"><div class="ml">'+tree+'</div></div></div></aside>';
}
function progressiveView(){
 ensureProgressive();let qs=authorQuestionList();
 if(!qs.length){const v=activeAuthorVariant(),q=blankAuthorQuestion(nextId(data.questions));data.questions.push(q);v.sections[0].questions.push(q.id);qs=[q]}
 if(!qs.some(q=>q.id===Number(widgetId)))widgetId=qs[0].id;
 const structure=hasAuthorStructure(),compact=qs.length===1;
 const canvas='<main class="progressive-canvas" aria-label="Вопросы задания"><article class="section-card progressive-question-card '+(compact?'single-author-question':'')+'">'+qs.map(q=>widget(q,compact?'first':'progressive')).join('')+'</article></main>';
 return '<div class="workspace-toolbar progressive-toolbar"><button class="primary-add" data-action="progressiveAddMenu" aria-label="Добавить" title="Добавить" aria-haspopup="menu" aria-expanded="false">'+ico('plus')+'</button></div>'+(structure?'<div class="root-layout progressive-layout '+(progressiveContentsDocked?'contents-docked':'contents-hover')+'">'+progressiveMaster(qs)+canvas+'</div>':'<div class="progressive-simple">'+canvas+'</div>');
}

/* Alternative card: same author widgets, separate working model, simplified constructor. */
const CONSTRUCTOR_RESOLUTIONS = [
 {id:'desktop', label:'Монитор', range:'1440 и выше', glyph:'e730'},
 {id:'laptop', label:'Ноутбук', range:'1280 – 1439'},
 {id:'tablet', label:'Планшет', range:'768 – 1279'},
 {id:'phone', label:'Телефон', range:'767 и меньше', glyph:'e637'},
];

function constructorResolutionIcon({id,glyph}){
 if(glyph) return '<span class="ctor-resolution-icon" aria-hidden="true">&#x'+glyph+';</span>';
 const screen = id==='laptop'
   ? '<rect x="4" y="4" width="16" height="12" rx="1.5"/><path d="M2 19h20"/>'
   : '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M11 16h2"/>';
 return '<span class="ctor-resolution-icon" aria-hidden="true"><svg viewBox="0 0 24 24">'+screen+'</svg></span>';
}
function constructorResolutionSwitch(){
 const options = CONSTRUCTOR_RESOLUTIONS.map(resolution=>{
   const {id,label}=resolution;
   return '<button type="button" class="tumbler__item" role="radio" aria-checked="'+(device===id)+'" tabindex="'+(device===id?'0':'-1')+'" aria-label="'+label+'" title="'+label+'" data-action="device" data-id="'+id+'">'+constructorResolutionIcon(resolution)+'</button>';
 }).join('');
 return '<div class="bhd__center constructor-device"><div class="tumbler tumbler--size-m ctor-resolution-switch"><div class="ctor-resolution-options" role="radiogroup" aria-label="Разрешение экрана">'+options+'</div><button type="button" class="tumbler__item ctor-device-more" data-action="constructorDeviceMenu" aria-label="Другие размеры экрана" title="Другие размеры экрана" aria-haspopup="dialog" aria-expanded="false"><span class="ctor-resolution-icon" aria-hidden="true">&#xeab4;</span></button></div></div>';
}
function constructorResolutionRows(){
 return CONSTRUCTOR_RESOLUTIONS.map(resolution=>{
   const {id,label,range}=resolution;
   return '<div class="ctor-resolution-row"><button type="button" class="ctor-resolution-pick" data-action="device" data-id="'+id+'" aria-pressed="'+(device===id)+'">'+constructorResolutionIcon(resolution)+'<span><span class="ctor-resolution-name">'+label+'</span><span class="ctor-resolution-range">'+range+'</span></span></button></div>';
 }).join('');
}

function constructorHeader(){
 const date=new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'short'}).replace('.','');
 const glyph=(code,cls='btn__icon')=>'<span class="'+cls+'" aria-hidden="true">&#x'+code+';</span>';
 const tool=(action,label,code,disabled=false)=>'<button type="button" class="btn btn--ghost btn--style-secondary btn--size-xl btn--icon ctor-header-command" data-action="'+action+'" aria-label="'+label+'" title="'+label+'" '+(disabled?'disabled':'')+'>'+glyph(code)+'</button>';
 return '<header class="bhd bhd--editing constructor-header" aria-label="Шапка конструктора"><div class="bhd__title constructor-name"><span class="ctor-title-icon">'+glyph('eb5f','bhd__title-icon')+'</span><input data-constructor-title aria-label="Название задания" size="'+Math.max(12,Math.min(34,data.title.length+2))+'" value="'+esc(data.title)+'" placeholder="Новое задание"></div>'+constructorResolutionSwitch()+'<div class="bhd__actions constructor-actions"><div class="bhd__history constructor-history">'+tool('undo','Отменить','e6cf',!undoStack.length)+tool('redo','Повторить','e6ca',!redoStack.length)+tool('constructorRestore','Сбросить','e629',!editorBaseline||JSON.stringify(data)===JSON.stringify(editorBaseline))+tool('preview','Предпросмотр','eab9')+tool('constructorSaveTemplate','Сохранить шаблон','e61a')+'</div><div class="constructor-save-close"><div class="constructor-save-line"><div class="bhd__revision constructor-author"><img class="bhd__revision-image" src="'+esc(window.RegistryAssets?.profile||'assets/avatars/profile.webp')+'" alt="Автор"><span>'+esc(date)+'</span></div><button type="button" class="publish '+(data.published?'is-published':'')+'" data-action="publish">'+(data.published?'Опубликовано':'Опубликовать')+'</button><button type="button" class="btn-save bhd__save-check" data-action="save" aria-label="Сохранить" title="Сохранить">'+glyph('e75e')+'</button></div><button type="button" class="close-button close-button--tool-button close-button--size-l" data-action="closeCard" aria-label="Закрыть карточку" title="Закрыть карточку"></button></div></div></header>';
}
const CTOR_RSB_TABS=[['shop','Магазин виджетов','eadd'],['bank','Банк вопросов','ebbc'],['layers','Слои','ebf9'],['palette','Палитра','ebbb'],['fonts','Шрифты','eac9'],['settings','Настройки задания','e61b']];
function constructorRail(){
 const tab=(key,label,glyph)=>'<button type="button" class="rsb__item '+(key==='shop'?'rsb__item--shop ':'')+(constructorPanel===key?'is-active':'')+'" data-rsb-tab="'+key+'" data-action="constructorPanel" data-id="'+key+'" aria-pressed="'+(constructorPanel===key)+'" aria-label="'+label+'" title="'+label+'"><span class="rsb__icon" aria-hidden="true">&#x'+glyph+';</span></button>';
 const docked = constructorRightMode === 'docked' && !!constructorPanel;
 const label = docked ? 'Свернуть панель' : constructorPanel ? 'Встроить панель в рабочую область' : 'Развернуть панель';
 return '<div class="rsb__bar constructor-rail" aria-label="Команды конструктора"><div class="rsb__items">'+CTOR_RSB_TABS.map(([k,l,g])=>tab(k,l,g)).join('')+'<button type="button" class="rsb__item ctor-more" data-action="constructorMore" aria-label="Другие действия" title="Другие действия"><span class="rsb__icon" aria-hidden="true">&#xeab4;</span></button></div><div class="rsb__dock" data-action="constructorDockRight"><button type="button" class="btn btn--filled btn--style-pale btn--size-xl btn--icon" aria-label="'+label+'" title="'+label+'"><span class="btn__icon" aria-hidden="true">&#x'+(docked?'ebfa':'ebfb')+';</span></button></div><div class="rsb__informers"><button type="button" class="rsb__help" data-action="panel" data-id="Помощь" title="Помощь" aria-label="Помощь">?</button></div></div>';
}
function constructorPanelMarkup(section){
 if (!constructorPanel) return '';
 return renderConstructorPanel(constructorPanel, data, {...ctorUI, activeWidgetId:widgetId}, section, constructorFontExpanded, constructorColorExpanded)
   .replace('<aside class="rsb__panel', '<aside data-rsb-panel="'+esc(constructorPanel)+'" class="rsb__panel');
}
function constructorPanelTop(){
 return Math.max(0, CTOR_RSB_TABS.findIndex(([key]) => key === constructorPanel)) * 50 + 'px';
}
function constructorRightSidebar(section){
 const mode = constructorRightMode === 'docked' ? '' : ' rsb--pinned';
 return '<aside class="rsb constructor-right-sidebar'+mode+'" style="--rsb-panel-top:'+constructorPanelTop()+'" aria-label="Правый сайдбар конструктора"><div class="rsb__panels">'+constructorPanelMarkup(section)+'</div>'+constructorRail()+'</aside>';
}
function ctorRightClose(){
 const previous = constructorPanel;
 const returnFocus = taskHost.querySelector('.constructor-right-sidebar :focus-visible');
 constructorPanel = null;
 constructorRightMode = 'overlay';
 render();
 if (previous && returnFocus) taskHost.querySelector('[data-rsb-tab="'+previous+'"]')?.focus({preventScroll:true});
}
function ctorRightOpen(key,fromRail=false){
 if(!CTOR_RSB_TABS.some(([tab]) => tab === key)) return;
 if (fromRail && constructorPanel === key) {
   ctorRightClose();
   return;
 }
 constructorPanel = key;
 constructorLastPanel = key;
 constructorFontExpanded = null;
 constructorColorExpanded = null;
 panel = null;
 render();
}
function ctorRightDock(){
 const returnFocus = taskHost.querySelector('.rsb__dock .btn:focus-visible');
 if (constructorPanel && constructorRightMode === 'docked') {
   constructorRightMode = 'overlay';
   constructorPanel = null;
 } else {
   constructorRightMode = 'docked';
   constructorPanel ||= constructorLastPanel;
 }
 render();
 if (returnFocus) taskHost.querySelector('.rsb__dock .btn')?.focus({preventScroll:true});
}
function constructorAllButton(label){
 return '<button type="button" class="constructor-all-types constructor-tile" data-type-trigger="add" data-widget-id="constructor-add" data-constructor-add="true" aria-haspopup="listbox" aria-expanded="false">'+ico('dotsH')+'<span>'+esc(label)+'</span></button>';
}
function constructorPicker(){
 const pick=(id,name,icon)=>'<button type="button" class="constructor-tile" data-action="constructorPick" data-id="'+id+'">'+icon+'<span>'+esc(name)+'</span></button>';
 return '<div class="constructor-picker" role="group" aria-label="Выбор первого вопроса">'+pick('single','Один ответ',widgetTypeIcon('single'))+pick('multi','Несколько ответов',widgetTypeIcon('multi'))+pick('text','Текстовый ответ','<span class="question-type-icon type-sample" aria-hidden="true">АБ</span>')+pick('number','Числовой ответ','<span class="question-type-icon type-sample" aria-hidden="true">123</span>')+constructorAllButton('Все вопросы',true)+'</div>';
}
function constructorSharedPage(id){
 return Object.values(data.sharedPages).find(page=>page.id===id);
}
function constructorCurrentSection(){
 const state = ensureProgressive(), variant = activeAuthorVariant();
 const current = constructorSharedPage(state.activeSectionId)
   || variant?.sections.find(page=>page.id===state.activeSectionId)
   || variant?.sections.find(page=>page.id===sectionId)
   || variant?.sections.find(page=>page.kind==='grammar')
   || variant?.sections[0];
 if(current) {
   variantId = variant?.id ?? null;
   sectionId = current.id;
   state.activeSectionId = current.id;
 }
 return current;
}
function constructorQuestions(section=constructorCurrentSection()){
 const questions = (section?.questions || []).map(getQ).filter(Boolean);
 if(!questions.some(question=>question.id===Number(widgetId))) widgetId=questions[0]?.id ?? null;
 return questions;
}
function constructorHasStructure(){
 return data.variants.length>1||data.variants.some(v=>v.sections.length>1||vCount(v)>1);
}
const ctorQuestionIcon=type=>type==='text'||type==='number'?'<span class="ctor-shop-sample">'+(type==='text'?'АБ':'123')+'</span>':widgetTypeIcon(type);
const ctorUI={esc,ico,ib,widgetTypeIcon:ctorQuestionIcon};
function constructorStructure(qs,current,docked=true){
 const variant=activeAuthorVariant();
 const multipleVariants=data.variants.length>1;
 const arrow=(key,open)=>'<button type="button" class="ml__arrow" data-action="constructorTreeToggle" data-id="'+esc(key)+'" aria-label="'+(open?'Свернуть':'Раскрыть')+'"></button>';
 const qRow=(q,i,v,s,depth)=>'<button class="ml__item ctor-tree-question '+(q.id===Number(widgetId)&&v.id===variantId&&s.id===sectionId?'is-selected':'')+'" style="--ctor-depth:'+depth+'" data-action="constructorSelectQuestion" data-id="'+q.id+'" data-variant="'+v.id+'" data-section="'+esc(s.id)+'"><span class="ml__arrow ml__arrow--empty"></span><span class="ml__icon">'+ctorQuestionIcon(q.type==='single'&&multipleChoice(q.type,q.widgetConfig?.d||{})?'multi':q.type)+'</span><span class="ml__caption">'+esc(q.title.trim()||'Вопрос '+(i+1))+'</span></button>';
 const sharedRow = page => '<button type="button" class="ml__item ctor-shared-page'+(page===current?' is-selected':'')+'" data-action="constructorSelectSharedPage" data-id="'+esc(page.id)+'" aria-current="'+(page===current?'page':'false')+'"><span class="ml__arrow ml__arrow--empty"></span><span class="ml__icon">'+ico(page.kind==='welcome'?'flag':'check')+'</span><span class="ml__caption">'+esc(page.title)+'</span></button>';

 const topicRow = (owner,page) => {
   const selected = owner===variant && page===current;
   const questionRows = multipleVariants ? [] : page.questions.map(getQ).filter(Boolean);
   const canExpand = questionRows.length>0;
   const key = 'p:'+owner.id+':'+page.id;
   const expanded = canExpand && !constructorCollapsed.has(key);
   const label = '<span class="ml__icon">'+ico('doc')+'</span><span class="ml__caption">'+esc(page.title)+'</span><span class="ml__count ml__count--secondary">'+page.questions.length+'</span>';
   const attributes = ' class="ml__item ctor-tree-branch'+(selected&&(multipleVariants||!widgetId)?' is-selected':'')+'" style="--ctor-depth:'+(multipleVariants?1:0)+'" data-action="constructorSelectPage" data-id="'+esc(page.id)+'" data-variant="'+owner.id+'" aria-current="'+(selected?'page':'false')+'"';
   const row = canExpand
     ? '<div'+attributes+' role="button" tabindex="0" aria-expanded="'+expanded+'">'+arrow(key,expanded)+label+'</div>'
     : '<button type="button"'+attributes+'><span class="ml__arrow ml__arrow--empty"></span>'+label+'</button>';
   const entry = selected
     ? '<div class="ctor-topic-entry">'+row+ib('dotsH','constructorPageMenu','Действия темы','ctor-topic-menu',page.id)+'</div>'
     : row;
   return entry+(expanded?questionRows.map((question,index)=>qRow(question,index,owner,page,1)).join(''):'');
 };
 let topics = '';
 if(multipleVariants) {
   topics = data.variants.map(owner=>{
     const key='v:'+owner.id,open=!constructorCollapsed.has(key);
     const row='<div class="ml__item ctor-tree-branch'+(owner===variant?' is-current':'')+'" style="--ctor-depth:0" role="button" tabindex="0" aria-expanded="'+open+'" data-action="constructorSelectVariant" data-id="'+owner.id+'">'+arrow(key,open)+'<span class="ml__icon">'+ico('doc')+'</span><span class="ml__caption">'+esc(owner.title)+'</span><span class="ml__count ml__count--secondary">'+vCount(owner)+'</span></div>';
     return row+(open?owner.sections.map(page=>topicRow(owner,page)).join(''):'');
   }).join('');
 } else if(variant) {
   const first=variant.sections[0];
   topics = variant.sections.length===1 && first.questions.length
     ? first.questions.map(getQ).filter(Boolean).map((question,index)=>qRow(question,index,variant,first,0)).join('')
     : variant.sections.map(page=>topicRow(variant,page)).join('');
 }
 const {welcome,passed,failed}=data.sharedPages;
 const tree=sharedRow(welcome)+topics+sharedRow(passed)+sharedRow(failed);
 const activeLine = qs.length ? qs.findIndex(q=>q.id===Number(widgetId)) : 1;
 const lines = Array.from({length:Math.max(5,qs.length)},(_,index)=>
   '<span class="lsb__line'+(index===activeLine?' is-active':'')+'" aria-hidden="true"></span>').join('');
 return '<aside class="lsb constructor-structure '+(docked?'':'lsb--hover')+'" aria-label="Содержание задания"><button type="button" class="lsb__lines" data-action="constructorLeftExpand" aria-label="Развернуть содержание" title="Развернуть содержание">'+lines+'</button><div class="lsb__panel"><header class="lsb__head"><div class="lsb__title"><h3 class="lsb__name">Содержание</h3><button class="btn btn--filled btn--style-pale btn--size-m btn--icon" data-action="constructorStructureMenu" aria-label="Добавить в содержание" title="Добавить"><span class="btn__icon">&#xEADD;</span></button></div><div class="lsb__toggle"><button type="button" class="btn btn--filled btn--style-pale btn--size-m btn--icon" data-action="constructorContents" aria-label="'+(docked?'Свернуть содержание':'Закрепить содержание')+'" title="'+(docked?'Свернуть':'Закрепить')+'"><span class="btn__icon">&#x'+(docked?'ebfa':'ebfb')+';</span></button></div></header><div class="lsb__list"><div class="ml">'+tree+'</div></div></div></aside>';
}
function constructorNavigatePage(vId,sId,qId=null){
 const variant=vId==null?activeAuthorVariant():data.variants.find(item=>item.id===Number(vId));
 if(vId!=null&&!variant) return;
 const page=constructorSharedPage(sId)
   || variant?.sections.find(section=>section.id===sId)
   || variant?.sections.find(section=>section.kind==='grammar')
   || variant?.sections[0];
 if(!page) return;
 const state=ensureProgressive();
 state.activeVariantId=variant?.id ?? null;
 state.activeSectionId=page.id;
 variantId=state.activeVariantId;
 sectionId=page.id;
 widgetId=qId==null?page.questions[0] ?? null:Number(qId);
 if(variant) {
   constructorCollapsed.delete('v:'+variant.id);
   constructorCollapsed.delete('p:'+variant.id+':'+page.id);
 }
 persist();
 render();
 if(qId!=null) requestAnimationFrame(()=>document.querySelector('#widget-'+Number(qId))?.scrollIntoView({block:'nearest'}));
 else taskHost.querySelector('.constructor-scroll').scrollTop=0;
}
function constructorCreatePage(title){
 change(()=>{
   const variant=activeAuthorVariant()||newAuthorVariant();
   const page=newConstructorTopic(title,'page-'+Date.now()+'-'+variant.sections.length);
   variant.sections.push(page);
   const state=ensureProgressive();
   state.activeVariantId=variant.id;
   state.activeSectionId=page.id;
   variantId=variant.id;sectionId=page.id;widgetId=null;
   constructorContentsOpen=true;constructorForceStructure=true;
 },'Добавлена страница');
 render();
}
function constructorProgress(){
 const v=activeAuthorVariant(),ids=v?.sections.flatMap(s=>s.questions)||[],total=ids.length,done=ids.filter(id=>{const a=answerSelection[id];return Array.isArray(a)?a.length>0:a!=null&&String(a).trim()!==''}).length;
 return '<div class="ctor-progress" aria-label="Прогресс прохождения"><span>Выполнено <span data-ctor-progress-done>'+done+'</span> из '+total+'</span><progress max="'+Math.max(1,total)+'" value="'+done+'"></progress></div>';
}
const compactDockScene = matchMedia('(max-width:1120px)');
compactDockScene.addEventListener('change', () => {
 if (isConstructorView() && constructorPanel && constructorRightMode === 'docked') render();
});
function constructorView(){
 const v=activeAuthorVariant(),s=constructorCurrentSection(),qs=constructorQuestions(s),d=constructorDesign(data);
 const rightDocked = !!constructorPanel && constructorRightMode === 'docked' && !preview;
 const structure = (constructorHasStructure() || constructorForceStructure) && constructorContentsOpen
   && !preview && !(rightDocked && compactDockScene.matches);
 const extras=s?.extras||[],special=s && Object.hasOwn(SHARED_CONSTRUCTOR_PAGES,s.kind);
 const cover=d.settings.cover?'<div class="constructor-cover"><span class="constructor-cover-shape" aria-hidden="true"></span><span class="constructor-cover-shape shape-right" aria-hidden="true"></span><span class="constructor-cover-dot" aria-hidden="true"></span>'+(preview?'<h1 title="'+esc(data.title)+'">'+esc(data.title)+'</h1>':'<input class="constructor-cover-title" data-constructor-title aria-label="Название на обложке" title="'+esc(data.title)+'" value="'+esc(data.title==='Новое задание'?'':data.title)+'" placeholder="Новое задание">')+'</div>':'';
 const navTitle=special?'<div class="ctor-page-heading"><h2>'+esc(s.title)+'</h2>'+(!preview?ib('dotsH','constructorPageMenu','Действия страницы','',s.id):'')+'</div>':'';
 const {welcome,passed,failed}=data.sharedPages;
 const pages=[welcome,...(v?.sections||[]),passed,failed];
 const pageAt=pages.indexOf(s),prevPage=pageAt>0?pages[pageAt-1]:null,nextPage=pageAt>=0?pages[pageAt+1]:null;
 const footer='<div class="constructor-footer">'+(preview&&prevPage?'<button class="ctor-prev" data-action="constructorPreviewPage" data-id="'+esc(prevPage.id)+'">Назад</button>':'')+'<button class="primary-btn constructor-submit" data-action="'+(preview?(nextPage?'constructorPreviewPage':'submitPreview'):'constructorSend')+'" '+(preview&&nextPage?'data-id="'+esc(nextPage.id)+'"':'')+'>'+(preview&&nextPage?'Далее':'Отправить')+'</button></div>';
 const questionContent=qs.length?qs.map(q=>widget(q,qs.length===1?'first':'progressive')).join(''):(!preview&&!special?constructorPicker():special?(!preview&&!extras.length?'<div class="ctor-special-empty"><p>Добавьте текст или другие виджеты на страницу.</p><button data-action="constructorPanel" data-id="shop">Добавить виджет</button></div>':''):'<p>В задании пока нет вопросов</p>');
 const content='<main class="bw__canvas constructor-scroll" data-content-theme="'+d.theme+'" style="'+esc(constructorStyleVars(data))+'" aria-label="Холст конструктора задания"><div class="constructor-page '+(device==='phone'?'is-phone':device==='tablet'?'is-tablet':device==='laptop'?'is-laptop':'')+'">'+cover+(preview&&d.settings.progress?constructorProgress():'')+'<article class="constructor-form section-card '+(preview?'preview-mode':'')+'">'+navTitle+questionContent+extras.map((w,i)=>renderConstructorExtra({...w,id:w.id||'legacy-'+i},preview,ctorUI)).join('')+footer+'</article></div></main>';
 return '<div class="bw__body workspace constructor-workspace constructor-workbench '+(structure?'has-contents':'')+(rightDocked?' has-panel':'')+'">'+(!preview?constructorStructure(qs,s,structure):'')+content+(!preview?constructorRightSidebar(s):'')+'</div>';
}
function constructorAddQuestion(type,after=null){
 if(!WIDGET_TYPES.includes(type)&&type!=='multi')return;const current=constructorCurrentSection();if(current&&['welcome','result','passed','failed'].includes(current.kind)){toast('Выберите страницу с вопросами');return}
 const t=type==='multi'?'single':type,legacy=['text','number'].includes(t),cfg=legacy?null:makeConfig(t,'first');if(type==='multi')cfg.d.multiple=true;
 const q=blankAuthorQuestion(nextId(data.questions));q.type=t;q.widgetConfig=cfg;q.points=cfg?.points||1;q.verification=cfg?.mode==='ручная'?'manual':'auto';q.answers=optionChoice(t)?cfg.d.items.map(i=>i.label):t==='boolean'?['Верно','Неверно']:[];q.correct=-1;
 change(()=>{let v=activeAuthorVariant();if(!v)v=newAuthorVariant();const section=(after!=null?v.sections.find(s=>s.questions.includes(Number(after))):null)||v.sections.find(s=>s.id===ensureProgressive().activeSectionId)||v.sections.find(s=>s.id===sectionId)||v.sections.find(s=>s.questions.length)||v.sections[0];data.questions.push(q);const at=after==null?-1:section.questions.indexOf(Number(after));section.questions.splice(at<0?section.questions.length:at+1,0,q.id);ensureProgressive().activeVariantId=v.id;data.progressive.activeSectionId=section.id;delete data.progressive.firstDraft;variantId=v.id;sectionId=section.id;widgetId=q.id;selectedQ=q.id;constructorContentsOpen=true},'Добавлен вопрос');
 render();requestAnimationFrame(()=>{const field=document.querySelector('#widget-'+q.id+' .canvas-title');field?.scrollIntoView({block:'nearest'});field?.focus({preventScroll:true})});
}
function constructorNewVariant(){
 change(()=>{const v=newAuthorVariant();variantId=v.id;sectionId=v.sections[0].id;ensureProgressive().activeSectionId=sectionId;widgetId=null;constructorContentsOpen=true;constructorForceStructure=true},'Добавлен вариант');render();
}
function constructorChooseType(after=null){
 const opener=after!=null?document.querySelector('#widget-'+Number(after)+' .question-add[data-constructor-add]'):document.querySelector('.constructor-all-types');if(opener)opener.click();else{ctorRightOpen('shop')}
}

function constructorAddExtra(kind){
 if(!Object.hasOwn(EXTRA_LABELS,kind))return;
 change(()=>{let s=constructorCurrentSection();if(!s){const v=activeAuthorVariant()||newAuthorVariant();s=v.sections[0];variantId=v.id;sectionId=s.id;ensureProgressive().activeSectionId=s.id;}
 const w={id:'extra-'+Date.now()+'-'+s.extras.length,type:kind,title:kind==='heading'?'':kind==='button'?'Кнопка':kind==='materials'?'Материалы':'',text:'',url:'',level:'h2'};s.extras.push(w)},'Добавлен виджет');render();
 requestAnimationFrame(()=>document.querySelector('.ctor-extra:last-of-type')?.scrollIntoView({block:'nearest'}));
}
function constructorExtraById(id){const s=constructorCurrentSection();return s?.extras.find((w,i)=>(w.id||'legacy-'+i)===id)}
function constructorAddBank(qid){
 const q=getQ(qid);if(!q)return;const current=constructorCurrentSection();if(current&&['welcome','result','passed','failed'].includes(current.kind)){toast('Выберите страницу с вопросами');return}
 change(()=>{let v=activeAuthorVariant();if(!v)v=newAuthorVariant();let s=constructorCurrentSection()||v.sections[0];if(!s.questions.includes(q.id))s.questions.push(q.id);widgetId=q.id;selectedQ=q.id;ensureProgressive().activeSectionId=s.id;constructorContentsOpen=true},'Вопрос добавлен из банка');render();
}
function constructorUpdateSetting(key,raw){
 const d=constructorDesign(data),s=d.settings;let max=data.max,threshold=data.threshold;
 const bounded=(v,min,max,fallback)=>Number.isFinite(Number(v))&&String(v).trim()!==''?Math.max(min,Math.min(max,Math.round(Number(v)))):fallback;
 if(key==='widthPreset'){if(raw==='custom'){document.querySelector('[data-ctor-setting="width"]')?.focus();return}s.width=bounded(raw,320,1200,s.width)}
 else if(key==='width')s.width=bounded(raw,320,1200,s.width);
 else if(key==='padX'||key==='padY')s[key]=bounded(raw,0,key==='padX'?120:100,s[key]);
 else if(key==='max'){max=bounded(raw,1,10000,max);threshold=s.passMode==='percent'?Math.ceil(max*s.passPercent/100):Math.min(threshold,max)}
 else if(key==='passMode'){if(raw==='percent'){s.passPercent=bounded(100*threshold/Math.max(1,max),0,100,0);s.passMode='percent';threshold=Math.ceil(max*s.passPercent/100)}else s.passMode='points'}
 else if(key==='passValue'){if(s.passMode==='percent'){s.passPercent=bounded(raw,0,100,s.passPercent);threshold=Math.ceil(max*s.passPercent/100)}else threshold=bounded(raw,0,max,threshold)}
 else if(['attempts','timeMinutes','dueDays'].includes(key))s[key]=bounded(raw,0,{attempts:99,timeMinutes:1440,dueDays:365}[key],s[key]);
 else if(['cover','progress','allowLate','notify','showResult','showScore','showAnswers'].includes(key))s[key]=!!raw;
 else if(['availability','issuance','completion'].includes(key)){const allowed={availability:['assigned','network','link'],issuance:['same','random','assigned'],completion:['stay','close']}[key];if(!allowed.includes(raw))return;s[key]=raw}
 else return;
 change(()=>{data.constructorDesign=d;data.max=max;data.threshold=threshold},'Изменены настройки задания');render();
}
function constructorUpdateFont(key,raw){
 const d=constructorDesign(data),f=d.fonts;
 if(['heading','text'].includes(key)){if(!FONT_CHOICES.includes(raw))return;f[key]=raw}
 else {const [role,prop]=key.split('.');if(!Object.hasOwn(f.roles,role))return;if(prop==='size'){if(!Number.isFinite(Number(raw))||raw===''){render();return}f.roles[role].size=Math.max(10,Math.min(72,Math.round(Number(raw))))}else if(prop==='weight'&&[400,500,600,700].includes(Number(raw)))f.roles[role].weight=Number(raw);else return;}
 change(()=>data.constructorDesign=d,'Изменены стили текста');render();
}
function constructorUpdateColor(key,raw){
 const d=constructorDesign(data);if(!Object.hasOwn(d.palette[d.theme],key)||!/^#[0-9a-f]{6}$/i.test(raw)){toast('Введите цвет в формате #RRGGBB');render();return}
 d.palette[d.theme][key]=raw.toLowerCase();change(()=>data.constructorDesign=d,'Изменена палитра');render();
}
function constructorUpdateExtra(el){
 const id=el.dataset.ctorExtra,key=el.dataset.ctorField,w=constructorExtraById(id);if(!w)return;
 if(key==='imageFile'){const f=el.files?.[0];if(!f)return;if(!['image/png','image/jpeg','image/webp','image/gif'].includes(f.type)||f.size>2*1024*1024){toast('Изображение должно быть до 2 МБ');return}
  const reader=new FileReader();reader.onload=()=>{if(constructorExtraById(id)!==w)return;change(()=>w.url=String(reader.result),'Загружено изображение');render()};reader.readAsDataURL(f);return;}
 if(!['title','text','url','level'].includes(key))return;
 if(key==='url'&&el.value.trim()&&!safeMediaUrl(el.value.trim(),w.type==='image')){toast('Введите корректный адрес HTTP или HTTPS');render();return}
 if(key==='level'&&!['h1','h2','h3','h4'].includes(el.value))return;
 change(()=>w[key]=key==='url'?el.value.trim():el.value,'Изменён виджет');render();
}
function constructorUpdateProgress(){
 const v=activeAuthorVariant(),ids=v?.sections.flatMap(s=>s.questions)||[],done=ids.filter(id=>{const x=answerSelection[id];return Array.isArray(x)?x.length>0:x!=null&&String(x).trim()!==''}).length;
 const counter=document.querySelector('[data-ctor-progress-done]'),bar=document.querySelector('.ctor-progress progress');if(counter)counter.textContent=done;if(bar)bar.value=done;
}

function constructorCanPublish(){const used=data.variants.flatMap(v=>v.sections.flatMap(s=>s.questions)).map(getQ).filter(Boolean);if(!used.length||used.some(q=>!q.title.trim())){toast('Добавьте и заполните вопросы');return false}return true}

function rootView(){if(isConstructorView())return constructorView();if(isProgressiveView())return progressiveView();return `<div class="workspace-toolbar"><button class="primary-add" data-action="addMenu" aria-label="Добавить" title="Добавить">${ico('plus')}</button>${searchBar()}</div><div class="root-layout">${rootMaster()}<main class="detail" aria-label="${view==='questions'?'Вопросы':'Сравнение'}">${view==='questions'?questionsView():comparisonView()}</main></div>`}
function editorToolbar(){const dirty=editorBaseline&&JSON.stringify(data)!==JSON.stringify(editorBaseline);return `<div class="workspace-toolbar editor-toolbar"><button class="back" data-action="navigate" data-id="comparison">${ico('back')} ${esc(getV().title)}</button><div class="editor-tool-left"><div class="segmented" aria-label="Представление">${ib('desktop','device','Десктоп',device==='desktop'?'is-active':'','desktop')}${ib('phone','device','Мобильное',device==='phone'?'is-active':'','phone')}</div>${ib('dotsH','editorMenu','Дополнительно','more-editor')}</div><div class="editor-tool-right">${ib('undo','undo','Отменить')}${ib('redo','redo','Повторить')}<button class="icon-button restore-button" data-action="resetEditor" aria-label="Сбросить изменения" title="Сбросить изменения" ${dirty?'':'disabled'}>${ico('restore')}</button>${ib('eye','preview','Предпросмотр',preview?'is-active':'')}${ib('spread','expandCard',cardExpanded?'Вернуть исходную ширину':'Развернуть конструктор',cardExpanded?'is-active':'')}</div></div>`}
function treeRow(s){
 let hasChildren=s.kind==='grammar'||s.questions.length>0||s.extras.length>0,open=expanded.has(s.id),active=s.id===sectionId;
 const child=(title,icon,action,id,extra='')=>`<button class="ml__item ml__item--level-1" data-action="${action}" data-id="${esc(id)}" ${extra}><span class="ml__arrow ml__arrow--empty"></span><span class="ml__icon">${ico(icon)}</span><span class="ml__caption">${esc(title)}</span></button>`;
 return `<div class="ml__item ${active?'is-selected':''}" data-action="section" data-id="${esc(s.id)}" tabindex="0" role="button" ${hasChildren?`aria-expanded="${open}"`:''}>${hasChildren?`<button class="ml__arrow" data-action="treeToggle" data-id="${esc(s.id)}" aria-label="${open?'Свернуть':'Раскрыть'} ${esc(s.title)}"></button>`:'<span class="ml__arrow ml__arrow--empty"></span>'}<span class="ml__icon">${ico('doc')}</span><span class="ml__caption">${esc(s.title)}</span></div>${hasChildren&&open?`<div class="ml tree-branch">${s.kind==='grammar'?child('Перед началом','doc','sectionPart',s.id,'data-part="instruction"')+child('Материалы','doc','sectionPart',s.id,'data-part="material"'):''}${s.questions.map(getQ).filter(Boolean).map(q=>child(q.title,qIcon(q),'showWidget',q.id,'data-section="'+esc(s.id)+'"')).join('')}${s.extras.map(w=>child(w.title||'Виджет',w.type==='image'?'image':'doc','section',s.id)).join('')}</div>`:''}`
}
function drawer(){return `<aside class="master-drawer ${masterDocked?'is-docked':''}" aria-label="Содержание варианта"><div class="drawer-heading"><h3>Вопросы</h3><button class="drawer-add" data-action="masterAddMenu" title="Добавить" aria-label="Добавить"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg></button><button class="small-round master-dock-toggle" data-action="dockMaster" aria-label="${masterDocked?'Свернуть мастер':'Вписать мастер в рабочую область'}" title="${masterDocked?'Свернуть мастер':'Вписать мастер в рабочую область'}">${ico(masterDocked?'dockBack':'collapse')}</button></div><div class="ml">${getV().sections.map(treeRow).join('')}</div></aside>`}
const widgetGlyph=code=>'<span class="tb__icon" aria-hidden="true">&#x'+code+';</span>';
const widgetToolButton=(action,label,code,id,cls='')=>'<button type="button" class="tb__btn '+cls+'" data-action="'+action+'" data-id="'+esc(id)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+widgetGlyph(code)+'</button>';
function widgetTypeIcon(type){
 if(type==='single'||type==='multi')return '<span aria-hidden="true" class="question-type-icon choice-icon choice-icon--'+type+'"><i></i><b></b><i></i><b></b></span>';
 return widgetGlyph(({number:'eaaf',text:'eaaf',essay:'ec12',file:'ec31',boolean:'eab0',match:'e9ab','image-choice':'e6c9'})[type]||'e677');
}
function canvasWidgetChrome(q,progressive){
 const type=q.type==='multi'?'single':q.type;
 const typeButton=toolbarType(type,multipleChoice(q.type,q.widgetConfig?.d||{})).replace(' data-type-trigger=',' data-widget-id="'+q.id+'" data-type-trigger=');
 const tools='<div class="wg__toolbar"><div class="widget-toolbar tb tb--style-info" role="toolbar" aria-label="Тулбар виджета">'+widgetToolButton('collapseWidgetTools','Свернуть настройки','e9a9',q.id)+typeButton+widgetToolButton('editQuestion','Настроить виджет','e75d',q.id)+widgetToolButton('deleteCanvasWidget','Удалить виджет','eb72',q.id,'tb__btn--delete')+(!progressive?widgetToolButton('canvasWidgetMenu','Другие действия','eab4',q.id):'')+'</div></div>';
 return tools+['up','left','right'].map(side=>'<span aria-hidden="true" class="wg__plus wg__plus--'+side+'"></span>').join('')+'<button type="button" class="canvas-insert question-add" data-action="'+(progressive?'progressiveInsertQuestion':'insertQuestion')+'" data-id="'+q.id+'" '+(isConstructorView()?'data-type-trigger="add" data-widget-id="constructor-insert-'+q.id+'" data-constructor-add="true" data-insert-after="'+q.id+'" aria-haspopup="listbox" aria-expanded="false" ':'')+'aria-label="Добавить вопрос">'+widgetGlyph('e95d')+'<span>вопрос</span></button>';
}
// The question-widgets component owns the inline field and pill editing behavior.
function normalizeUntouchedChoices(q){
 if(q.type==='single'&&q.answers?.length===2&&q.answers.every(v=>!String(v).trim())&&q.correct<0){
  q.answers=['Вариант 1'];if(q.widgetConfig?.d?.items){const first=q.widgetConfig.d.items[0]||freshRow(q.type,'items',q.widgetConfig);q.widgetConfig.d.items=[{...first,label:'Вариант 1',key:false}];}
 }
}
function choiceDraft(q){
 normalizeUntouchedChoices(q);
 if(q.widgetConfig?.d?.items){const cfg=clone(q.widgetConfig);if(q.type==='multi')cfg.d.multiple=true;return cfg;}
 const cfg=makeConfig(q.type,'first');cfg.title=q.title||'';cfg.description=q.description||'';cfg.points=q.points;cfg.difficulty='свой балл';cfg.mode=q.verification==='manual'?'ручная':'автоматическая';
 cfg.d.items=(q.answers||[]).map((label,i)=>({...freshRow(q.type,'items',cfg),id:'i'+(i+1),label,key:i===q.correct,chosen:i===q.correct?1:0}));
 return cfg;
}
function applyInlineQuestion(q,draft,info){
 const apply=()=>{q.title=draft.title;q.description=draft.description||'';if(optionChoice(q.type)){q.widgetConfig=clone(draft);q.answers=draft.d.items.map(i=>i.label);q.correct=draft.d.items.findIndex(i=>i.key)}else syncCanvasConfig(q)};
 if(isProgressiveView()&&!isConstructorView()){apply();persist()}else change(apply,'Изменён вопрос');
 if(info.kind==='field'&&info.key==='title'){
   const row=document.querySelector('[data-action="constructorSelectQuestion"][data-id="'+q.id+'"] .ml__caption')||document.querySelector('[data-action="progressiveQuestion"][data-id="'+q.id+'"] .ml__caption')||document.querySelector('[data-action="showWidget"][data-id="'+q.id+'"] .ml__caption');
   if(row){const n=isConstructorView()?constructorQuestions().findIndex(x=>x.id===q.id)+1:isProgressiveView()?authorQuestionList().findIndex(x=>x.id===q.id)+1:1;row.textContent=q.title.trim()||'Вопрос '+n;}
 }
}
function changeCanvasType(q,type){
 const prev=q.type;normalizeUntouchedChoices(q);
 change(()=>{const cache=q.authorTypeDrafts||(q.authorTypeDrafts={});const savedType=prev==='multi'?'single':prev;cache[savedType]={answers:clone(q.answers||[]),correct:q.correct,widgetConfig:prev==='multi'?choiceDraft(q):q.widgetConfig?clone(q.widgetConfig):null};const saved=cache[type]||(type==='single'?cache.multi:null);q.type=type;
  if(saved){q.answers=clone(saved.answers);q.correct=saved.correct;q.widgetConfig=saved.widgetConfig?clone(saved.widgetConfig):null;syncCanvasConfig(q);}
  else {const compatible=optionChoice(prev)&&optionChoice(type)&&prev!=='image-choice'&&type!=='image-choice';
   q.answers=compatible?clone(cache[savedType].answers):optionChoice(type)?makeConfig(type,'first').d.items.map(i=>i.label):type==='boolean'?['Верно','Неверно']:[];
   q.correct=compatible?cache[savedType].correct:type==='boolean'?0:-1;q.widgetConfig=null;
   if(optionChoice(type))q.widgetConfig=choiceDraft(q);
  }
  widgetId=q.id;selectedQ=q.id;
 },'Изменён тип вопроса');render();
}
async function loadInlineImages(root,q,draft,el){
 const files=[...el.files],path=el.dataset.upload;if(!files.length)return;
 try{const imgs=await Promise.all(files.map(async file=>{if(!file.type.startsWith('image/')||file.size>2*1024*1024)throw Error('Выберите изображение до 2 МБ');const image=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)});const pic=new Image();pic.src=image;await pic.decode();return {image,label:file.name.replace(/\.[^.]+$/,'')||file.name}}));
 if(!root.isConnected||getQ(q.id)!==q)return;
 if(path==='image-options')draft.d.items.push(...imgs.map(im=>({...freshRow(q.type,'items',draft),...im})));
 else{const item=draft.d.items.find(i=>String(i.id)===path.slice('image-option:'.length));if(!item)return;item.image=imgs[0].image}
 applyInlineQuestion(q,draft,{kind:'image'});render();
 }catch(e){toast(e.message||'Не удалось открыть изображение')}
}
function mountCanvasAuthor(){
 for(const root of taskHost.querySelectorAll('.question-widget[data-inline-author]')){
  const q=getQ(root.dataset.id);if(!q)continue;
  const draft=optionChoice(q.type)?choiceDraft(q):{title:q.title||'',description:q.description||''};const picked=[];
  const author=mountInlineAuthor(root,{read:()=>({enabled:true,draft,type:q.type,selected:picked}),onEdit:(info)=>applyInlineQuestion(q,draft,info),onPick:(id,selected)=>{if(singleChoice(q.type,draft.d))picked.splice(0);const idx=picked.indexOf(id);if(selected&&idx<0)picked.push(id);if(!selected&&idx>=0)picked.splice(idx,1)}});
  canvasAuthorMounts.push(author);
  root.querySelector('.widget-title').innerHTML=author.field('title');
  root.querySelector('.widget-title .ia-edit')?.classList.add('canvas-title');
  root.querySelector('.widget-description').innerHTML=author.field('description');
  const choiceSlot=root.querySelector('.inline-choice-slot');if(choiceSlot)choiceSlot.innerHTML=author.choices()||'';
  root.addEventListener('click',e=>{const btn=e.target.closest('[data-b="drop-choice"]');if(!btn||!optionChoice(q.type))return;e.stopPropagation();draft.d.items=draft.d.items.filter(item=>String(item.id)!==btn.dataset.id);applyInlineQuestion(q,draft,{kind:'remove'});render()});
  root.addEventListener('change',e=>{if(q.type==='image-choice'&&e.target.matches('input[data-upload]'))loadInlineImages(root,q,draft,e.target)});
 }
 const sidebar=taskHost.querySelector('.progressive-structure.lsb--hover');if(sidebar){
  let delay;const open=()=>{clearTimeout(delay);sidebar.classList.add('is-open')},close=()=>{clearTimeout(delay);delay=setTimeout(()=>{if(!sidebar.matches(':hover,:focus-within')&&!pop)sidebar.classList.remove('is-open')},200)};
  sidebar.addEventListener('mouseenter',open);sidebar.addEventListener('mouseleave',close);sidebar.addEventListener('focusin',open);sidebar.addEventListener('focusout',close);
 }
}
function widget(q,mode){
 const first=mode==='first',progressive=first||mode==='progressive',editing=!preview,selected=editing&&(first||Number(widgetId)===q.id);
 const editableChoice=optionChoice(q.type);if(editableChoice&&editing)normalizeUntouchedChoices(q);
 const title=selected?'':esc(q.title||(progressive?'Вопрос':''));
 const desc=selected||q.description?'<div class="widget-description">'+(selected?'':esc(q.description))+'</div>':'';
 let options;
 if(editableChoice){
  const items=q.answers||[],horizontal=q.widgetConfig?.d?.presentation==='кнопки';
  options=selected?'<div class="inline-choice-slot"></div>':'<div class="ia-choices '+(horizontal?'ia-buttons ':'')+(q.type==='image-choice'?'image-choice-grid':'')+'" role="group" aria-label="Варианты ответа">'+items.map((label,i)=>{
   const checked=preview?(multipleChoice(q.type,q.widgetConfig?.d||{})?(answerSelection[q.id]||[]).includes(i):answerSelection[q.id]===i):false;
   const im=q.type==='image-choice'?q.widgetConfig?.d?.items?.[i]?.image:null;
   return '<button type="button" class="ia-answer canvas-read-choice" '+(preview?'data-action="answer" data-id="'+q.id+'" data-index="'+i+'" aria-pressed="'+checked+'"':'')+'>'+(im?'<img class="canvas-choice-image" src="'+esc(im)+'" alt="">':'')+esc(label||'Вариант')+'</button>'
  }).join('')+'</div>';
 }else if(['match','boolean'].includes(q.type)){
  const items=q.type==='boolean'?['Верно','Неверно']:q.answers||[],correct=preview?answerSelection[q.id]:q.correct;
  options='<div class="answer-options">'+items.map((label,i)=>'<div class="answer-row"><button class="answer '+(correct===i?'checked':'')+'" data-action="answer" data-id="'+q.id+'" data-index="'+i+'" role="radio" aria-checked="'+(correct===i)+'"><span class="radio"></span>'+esc(label)+'</button></div>').join('')+'</div>';
 }else options=q.type==='file'?'<div class="answer-file-placeholder">Прикрепить файл</div>':q.type==='number'||q.type==='text'?'<input class="canvas-answer" placeholder="Ответ" aria-label="Ответ" '+(editing?'readonly':'value="'+esc(answerSelection[q.id]??'')+'"')+'>':'<textarea class="extra-widget canvas-answer" aria-label="Ответ" placeholder="Введите ответ" rows="3" '+(editing?'readonly':'')+'>'+(editing?'':esc(answerSelection[q.id]??''))+'</textarea>';
 return '<section class="question-widget widget '+(editing?'can-author wg author-question ':'')+(selected?'is-widget-selected ':'')+(selected&&!first?'is-active ':'')+(first?'first-question-widget':progressive?'progressive-question-widget':'')+'" id="widget-'+q.id+'" data-action="'+(editing?'selectWidget':'noop')+'" data-id="'+q.id+'" '+(selected?'data-inline-author':'')+' tabindex="'+(editing?'0':'-1')+'">'+(editing?canvasWidgetChrome(q,progressive):'')+'<div class="widget-title">'+title+'</div>'+desc+options+(editing&&!first?'<div class="widget-meta" aria-label="Сведения о вопросе"><span>'+esc(TYPES[q.type]||'Вопрос')+'</span><span>'+q.points+' '+(q.points===1?'балл':q.points<5?'балла':'баллов')+'</span><span>~ 1 минута</span></div>':'')+'</section>';
}
function editorCanvas(){let s=getS();let qs=s.questions.map(getQ).filter(Boolean);let active=qs.find(q=>q.id===widgetId)||qs[0];let info={welcome:'Добро пожаловать! Пройдите тест, чтобы узнать свой уровень английского языка.',written:'Ответьте на вопросы письменной части.',passed:'Поздравляем! Вы успешно прошли тест.',failed:'Вы не набрали проходной балл. Попробуйте ещё раз.'};return `<div class="editor-canvas" tabindex="0" aria-label="Холст конструктора"><article class="section-card ${device==='phone'?'mobile':''} ${preview?'preview-mode':''}">${preview?'<div class="preview-note">Режим ученика · предпросмотр <button data-action="preview" style="float:right">Выйти</button></div>':''}<div class="section-head"><h2>${esc(s.title)}</h2>${ib('dotsH','sectionMenu','Действия раздела')}</div>${s.kind==='grammar'?`<div class="instruction" data-action="instruction" tabindex="0">${ico('doc')}<div><strong>Перед началом</strong><span>${esc(s.instruction||'Прочитайте вопросы и выберите верные ответы.')}</span></div></div><img class="material" src="assets/grammar.jpg" alt="English Grammar" data-action="material" tabindex="0">`:info[s.kind]?`<div class="instruction"><div><strong>${esc(info[s.kind])}</strong></div></div>`:''}${qs.map(widget).join('')}${s.extras.map(w=>`<div class="extra-widget"><strong>${esc(w.title||'Виджет')}</strong><p>${esc(w.text||'')}</p></div>`).join('')}${preview?'<button class="primary-btn preview-submit" data-action="submitPreview">Завершить предпросмотр</button>':`<button class="add-widget" data-action="widgets">${ico('plus')} Добавить вопрос, текст, изображение или другой виджет</button>`}</article></div>`}
function editorView(){return `${editorToolbar()}<div class="editor-main ${masterOpen&&masterDocked?'has-docked-master':''}">${masterOpen&&masterDocked?drawer():''}${masterOpen&&masterDocked?'':`<nav class="mini-master" aria-label="Содержание">${getV().sections.map(s=>`<button class="mini-mark ${s.id===sectionId?'active':''}" data-action="openMaster" data-id="${esc(s.id)}" title="${esc(s.title)}" aria-label="Открыть содержание: ${esc(s.title)}"></button>`).join('')}</nav>`}${editorCanvas()}${masterOpen&&!masterDocked?drawer():''}</div>`}
const CHAT_SAMPLE=['Проверьте, пожалуйста, формулировку вопросов перед публикацией.','Материалы к английской грамматике готовы.'];
const samplePeople=['Анна Орлова','Иван Петров','Мария Волкова','Алексей Смирнов','Елена Кузнецова','Ольга Лебедева'];
function sampleResults(){const n=demoFill==='first'?0:demoFill==='max'?32:4;return Array.from({length:n},(_,i)=>({name:samplePeople[i%samplePeople.length]+(i>=samplePeople.length?' '+(i+1):''),variant:'Вариант '+(i%4+1),score:[31,25,7,36,20,8][i%6]}))}
function participantIcon(name='А'){return `<span class="discussion-avatar">${esc(name.slice(0,1))}</span>`}
function compose(kind){return `<form class="discussion-compose" id="discussion-form" data-kind="${kind}"><button type="button" data-action="discussionParticipants" title="Участники" aria-label="Участники">${homeIcon('student')}</button><button type="button" data-action="discussionAttach" title="Прикрепить файл" aria-label="Прикрепить файл"><svg viewBox="0 0 24 24"><path d="M8 6v12a4 4 0 0 0 8 0V5a3 3 0 0 0-6 0v12a1 1 0 0 0 2 0V7"/></svg></button><input type="file" id="discussion-file" hidden><div class="discussion-input"><input name="message" id="discussion-message" autocomplete="off" placeholder="${kind==='chat'?'Сообщение…':'Сообщение или статус документа…'}" aria-label="Сообщение"><span class="attachment-name">${esc(attachmentName)}</span></div>${kind==='chat'?'<button type="button" data-action="discussionDemo" data-id="Голосовое сообщение" title="Голосовое сообщение"><svg viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M6 11v2a6 6 0 0 0 12 0v-2m-6 8v3m-3 0h6"/></svg></button><button type="button" data-action="discussionDemo" data-id="Видеосообщение" title="Видеосообщение"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 9 6-4v14l-6-4"/></svg></button>':''}<button type="button" data-action="discussionEmoji" title="Эмодзи" aria-label="Эмодзи"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M7 14q5 7 10 0M8 8h.1m7.9 0h.1"/></svg></button><button type="submit" class="discussion-send" aria-label="Отправить" title="Отправить" ${kind==='chat'?'disabled':''}><svg viewBox="0 0 24 24"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></button></form>`}
function discussion(kind){
 const chat=kind==='chat';let messages=chat?(data.comments.length?data.comments:demoFill==='typical'?CHAT_SAMPLE:[]):[];
 const events=chat?[]:[{label:'Создано',time:'7 дек 12:00',style:'created'},...data.log.slice().reverse().map(l=>({label:l.message,time:l.time,style:'normal'})),...(demoFill==='typical'&&!data.log.length?[{label:'Изменена настройка задания',time:'12:10',style:'normal'}]:[])];
 let body=chat?messages.length?`<div class="discussion-list">${messages.map((m,i)=>`<div class="discussion-message">${participantIcon(i%2?'Д':'Е')}<div><div class="discussion-byline">${i%2?'Автор задания':'Методист'} <time>12:${String(10+i%50).padStart(2,'0')}</time></div><p>${esc(typeof m==='string'?m:m.text||'')}</p></div></div>`).join('')}</div>`:'<div class="discussion-empty"><div>Задавайте вопросы, приглашайте коллег к обсуждению.</div><img src="assets/chat-empty.png" alt="" width="209" height="173"></div>':`<div class="discussion-list feed-list">${events.map((l,i)=>`<article class="feed-event ${l.style==='created'?'created':''}"><div class="feed-event-title"><span>${esc(l.label)}</span><time>${esc(l.time||'')}</time></div><div class="feed-event-person">${participantIcon('А')}<span>Автор задания</span><small>${l.style==='created'?'Создан онлайн-тест':'Изменения в настройке задания'}</small></div></article>`).join('')}</div>`;
 return `<section class="discussion-tab ${chat?'chat-tab':'feed-tab'}" aria-label="${chat?'Переписка':'Лента'}"><header class="discussion-heading"><strong>${chat?'Обсуждения':'Лента'}</strong>${chat?'':`<div class="feed-tools">${ib('undo','discussionDemo','История','', 'История')}${ib('dots','discussionMenu','Действия ленты')}<button data-action="discussionParticipants" class="feed-participants">Участники (1)</button></div>`}</header>${body}${feedParticipants?'<div class="discussion-people"><strong>Участники (1)</strong><span>Автор задания</span><button class="text-action" data-action="discussionParticipants">Закрыть</button></div>':''}${compose(kind)}</section>`
}
function taskSettingsView(){return `<div class="secondary-view task-settings-view"><h2>Настройки задания</h2><form id="task-settings-form">${formField('Название','title',templateTitle||data.title,'text','required')}<div class="field-grid">${formField('Максимальный балл','max',data.max,'number','min="1" required')}${formField('Порог сдачи','threshold',data.threshold,'number','min="0" required')}</div><button type="submit" class="primary-btn">Сохранить</button></form></div>`}
function saveTaskSettings(form){if(!form||!form.reportValidity())return false;const f=new FormData(form),title=String(f.get('title')).trim(),max=Number(f.get('max')),threshold=Number(f.get('threshold'));if(!title||max<1||threshold<0||threshold>max){toast('Проверьте название и порог сдачи');return false}change(()=>{data.title=title;templateTitle=null;data.max=max;data.threshold=threshold},'Изменены настройки задания');if(!alternateLayout&&templateKey!=='test')registry.updateTemplate(templateKey,data.title,data.max);render();toast('Настройки сохранены');return true}
function secondary(){
 if(tab==='settings')return taskSettingsView();
 if(tab==='chat')return discussion(tab);
 const res=sampleResults(),passed=res.filter(r=>r.score>=data.threshold).length;
 return `<div class="secondary-view"><h2>${tab==='answers'?'Ответы':'Аналитика'}</h2>${tab==='answers'?`<div class="table-wrap"><table class="comparison-table answer-table"><thead><tr><th>Ученик</th><th>Вариант</th><th>Баллы</th><th>Результат</th></tr></thead><tbody>${res.map(r=>`<tr><td>${esc(r.name)}</td><td>${r.variant}</td><td>${r.score} из ${data.max}</td><td class="${r.score>=data.threshold?'answer-pass':'answer-fail'}">${r.score>=data.threshold?'Сдал':'Не сдал'}</td></tr>`).join('')}</tbody></table>${res.length?'':'<div class="empty context-empty"><strong>Пока нет ответов</strong><span>Здесь появятся результаты учеников после прохождения задания.</span></div>'}</div>`:`<div class="metric-row"><div class="metric"><strong>${data.variants.length}</strong><small>Варианты</small></div><div class="metric"><strong>${res.length}</strong><small>Прошли задание</small></div><div class="metric"><strong>${passed}</strong><small>Сдали</small></div><div class="metric"><strong>${res.length-passed}</strong><small>Не сдали</small></div></div>${res.length?`<div class="stat-breakdown"><h3>Результаты прохождения</h3><div class="stat-bar"><span style="width:${100*passed/res.length}%"></span></div><div>Сдали: ${passed} · Не сдали: ${res.length-passed}</div></div>`:'<div class="empty">Статистика появится после прохождения задания.</div>'}<p class="demo-muted">Демонстрационные данные, без подключения к LMS.</p>`}</div>`
}
function notifyFrame(){if(window.parent!==window)window.parent.postMessage({type:'lms-demo-state',route:currentRoute(),state:{screen:screenName(),fill:demoFill,master:masterWidth,drawer:masterOpen?(masterDocked?'docked':'open'):'closed',role:registry.state.role,registryTab:registry.state.tab,progressive:isProgressiveView(),progressiveStructure:hasAuthorStructure()}},location.origin)}
function render(focusSearch=false){closeCanvasTypeMenu();const contentsScroll=taskHost?.querySelector('.constructor-structure .lsb__list')?.scrollTop||0;const panelScroll=document.querySelector('.ctor-panel-scroll,.shop__list')?.scrollTop||0;let caret=focusSearch?document.activeElement?.selectionStart:null,scroll= document.querySelector('.editor-canvas,.constructor-scroll')?.scrollTop||0;ensureHost();backgroundRender();canvasAuthorMounts.splice(0).forEach(m=>m.destroy());taskHost.classList.toggle("is-alternate",isConstructorView());taskHost.innerHTML=isConstructorView()?'<div class="bw constructor-shell">'+constructorHeader()+constructorView()+'</div>':`<div class="app-shell master-width-${masterWidth}">${header()}${rail()}<section class="workspace ${view==='editor'&&tab==='main'?'is-constructor':''}">${tab!=='main'?secondary():view==='editor'?editorView():rootView()}</section></div>`;mountCanvasAuthor();const ctorScroll=taskHost.querySelector('.ctor-panel-scroll,.shop__list');if(ctorScroll)ctorScroll.scrollTop=panelScroll;const contentsList=taskHost.querySelector('.constructor-structure .lsb__list');if(contentsList)contentsList.scrollTop=contentsScroll;taskHost.inert=!cardOpen;taskHost.setAttribute("aria-hidden",String(!cardOpen));
 if (standaloneView) {
   const reopen = app.querySelector('.standalone-reopen');
   const wasHidden = reopen.hidden;
   reopen.hidden = cardOpen;
   if (!cardOpen && wasHidden) reopen.focus();
 }
 if(firstRender){firstRender=false;requestAnimationFrame(()=>requestAnimationFrame(()=>taskHost.classList.toggle("is-open",cardOpen)))}else taskHost.classList.toggle("is-open",cardOpen);taskHost.classList.toggle('is-expanded',cardExpanded);if(view==='editor'||isConstructorView()){const el=document.querySelector('.editor-canvas,.constructor-scroll');if(el)el.scrollTop=scroll}renderSide();renderModal();renderPop();notifyFrame();if(focusSearch){let inp=document.getElementById('search');if(inp){inp.focus();try{inp.setSelectionRange(caret??inp.value.length,caret??inp.value.length)}catch(e){}}}}

const formField=(label,name,value,type='text',extra='')=>`<div class="field"><label for="f-${name}">${esc(label)}</label><input id="f-${name}" name="${name}" value="${esc(value)}" type="${type}" ${extra}></div>`;
const selectField=(label,name,items,value)=>`<div class="field"><label for="f-${name}">${esc(label)}</label><select id="f-${name}" name="${name}">${items.map(([v,l])=>`<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(l)}</option>`).join('')}</select></div>`;
const area=(label,name,value)=>`<div class="field"><label for="f-${name}">${esc(label)}</label><textarea id="f-${name}" name="${name}">${esc(value)}</textarea></div>`;
function showModal(type,extra={}){if(type==='question'){openWidgetEditor(extra.id||null,!!extra.attach,extra.id?getQ(extra.id)?.type:'single');return}pop=null;modal={type,...extra};renderModal();renderPop();setTimeout(()=>(document.querySelector('.modal input,.modal textarea,.modal select')||document.querySelector('.modal button'))?.focus(),0)}
let widgetEditorSession=null,pendingInsert=null;
function syncCanvasConfig(q){
 const c=q.widgetConfig;if(!c)return;c.title=q.title;c.description=q.description||'';if(['single','multi','image-choice'].includes(q.type)&&c.d){const prev=c.d.items||[];c.d.items=(q.answers||[]).map((label,i)=>({...prev[i],id:prev[i]?.id||'i'+(i+1),label,key:multipleChoice(q.type,c.d)?!!prev[i]?.key:i===q.correct,chosen:prev[i]?.chosen??(i===q.correct?1:0),otherwise:prev[i]?.otherwise??0,violation:prev[i]?.violation||'без нарушения'}));}else if(q.type==='boolean'&&c.d)c.d.truth=q.correct===1?'неверно':'верно';else if(['number','text'].includes(q.type))c.answers=[...q.answers];
}
function closeWidgetEditor(){document.querySelector('.widget-editor-overlay')?.remove();document.querySelectorAll('.question-widget.is-properties-open').forEach(el=>el.classList.remove('is-properties-open'));const workspace=document.querySelector('.task-panel .workspace');if(workspace)workspace.inert=false;widgetEditorSession=null;}
function openWidgetEditor(id,attach,type='single',after=null,propertiesOnly=false){
 closeWidgetEditor();modal=null;renderModal();pop=null;renderPop();const q=id?getQ(id):null;
 const el=document.createElement('div');el.className='widget-editor-overlay'+(propertiesOnly?' widget-properties-window':'');el.setAttribute('role','dialog');el.setAttribute('aria-label',propertiesOnly?'Редактор свойств виджета':'Настройка виджета вопроса');
 el.innerHTML=(propertiesOnly?'':'<div class="widget-editor-header"><span>Настройка виджета</span><button class="icon-button" data-action="closeWidgetEditor" aria-label="Закрыть без сохранения">'+ico('x')+'</button></div>')+'<iframe id="widget-editor-frame" title="Редактор свойств виджета" src="widget-editor/index.html?v=1.25.14'+(propertiesOnly?'&mode=properties':'')+'"></iframe>';
 document.body.append(el);widgetEditorSession={id,attach,type,after,element:el,iframe:el.querySelector('iframe'),variantId,sectionId,propertiesOnly,draft:propertiesOnly&&isProgressiveView()};
 if(propertiesOnly){document.getElementById('widget-'+id)?.classList.add('is-properties-open');const workspace=document.querySelector('.task-panel .workspace');if(workspace)workspace.inert=true;el.querySelector('iframe').focus()}else el.querySelector('button').focus();
}
window.addEventListener('message',e=>{
 const session=widgetEditorSession;if(!session||e.origin!==location.origin||e.source!==session.iframe.contentWindow||e.data?.type!=='lms-widget')return;
 const {action,config,widgetType,points}=e.data;
 if(action==='ready'){session.iframe.contentWindow.postMessage({type:'lms-widget-init',widgetType:session.type,question:session.id?clone(getQ(session.id)):null,draft:session.draft},location.origin);return}
 if(action==='cancel'){closeWidgetEditor();return}
 if(action==='remove'){if(session.id){const q=getQ(session.id);if(q&&confirm('Удалить виджет вопроса?')){const s=view==='editor'?getS():null;change(()=>{if(s)s.questions=s.questions.filter(x=>x!==q.id);else removeQ(q.id)},'Виджет удалён');closeWidgetEditor();render()}}else closeWidgetEditor();return}
 if(action!=='save'||!config||!Object.hasOwn(TYPES,widgetType)||typeof config.title!=='string')return;
 const old=session.id?getQ(session.id):null;if(session.id&&!old){closeWidgetEditor();return;}
 const q=old?clone(old):{id:nextId(data.questions)};
 q.title=config.title;q.description=config.description||'';q.type=widgetType;q.points=Number.isFinite(Number(points))?Number(points):Number(config.points)||1;q.verification=['manual','ручная'].includes(config.mode)?'manual':'auto';q.widgetConfig=clone(config);
 q.difficulty=({'veryEasy':1,'easy':1,'normal':2,'hard':3,'veryHard':3,'очень легко':1,'легко':1,'нормально':2,'сложно':3,'очень сложно':3})[config.difficulty]||q.difficulty||2;
 if(['single','multi','image-choice'].includes(widgetType)){q.answers=(config.d?.items||[]).map(i=>i.label);q.correct=(config.d?.items||[]).findIndex(i=>i.key);}
 else if(widgetType==='boolean'){q.answers=['Верно','Неверно'];q.correct=config.d?.truth==='неверно'?1:0}
 else if(widgetType==='match'){q.answers=(config.d?.pairs||[]).map(i=>i.label+' — '+i.key);q.correct=0}
 else {q.answers=Array.isArray(config.answers)?[...config.answers]:[];q.correct=0}
 change(()=>{if(old)Object.assign(old,q);else{data.questions.push(q);if(session.attach){let s=data.variants.find(v=>v.id===session.variantId)?.sections.find(s=>s.id===session.sectionId);if(s){const idx=session.after?s.questions.indexOf(session.after):-1;if(idx>=0)s.questions.splice(idx+1,0,q.id);else s.questions.push(q.id);expanded.add(s.id)}}}selectedQ=q.id;widgetId=q.id},old?'Настройки вопроса сохранены':'Создан вопрос');
 closeWidgetEditor();render();if(view==='editor')document.getElementById('widget-'+q.id)?.scrollIntoView({block:'nearest'});toast('Настройки сохранены');
});
function showApps(anchor){
 document.querySelector('.app-switcher')?.remove();const menu=document.createElement('aside');menu.className='app-switcher';menu.innerHTML='<header><span class="apps-logo"><b>saby</b> приложения</span><div class="mini-app-segment"><button class="selected" data-action="appMode" data-id="desktop" aria-label="Настольные приложения">'+ico('desktop')+'</button><button data-action="appMode" data-id="phone" aria-label="Мобильные приложения">'+ico('phone')+'</button></div>'+ib('x','closeApps','Закрыть','apps-close')+'</header><div class="apps-grid">'+['online','crm','hrm','buhta','retail front','presto front','clients front','docs','staff','team','hotel','admin','tax','med','tms','lms'].map((name,i)=>'<button data-action="homeFeedback" data-id="'+name+'">'+ico(i%2?'chart':'doc')+'<span>'+name+'</span></button>').join('')+'</div><button class="apps-more" data-action="homeFeedback" data-id="Все приложения">'+ico('dotsH')+'</button>';document.body.append(menu);
}
function renderModal(){document.querySelector('.modal-shade')?.remove();if(!modal)return;let title='',body='',submit='Сохранить',noForm=false;let m=modal;
  if(m.type==='question'){let q=getQ(m.id)||{title:'',type:'single',points:2,difficulty:1,verification:'auto',answers:[],correct:0};title=m.id?'Редактировать вопрос':'Добавить вопрос';body=formField('Вопрос','title',q.title,'text','required')+selectField('Тип','type',Object.entries(TYPES),q.type)+`<div class="field-grid">${formField('Баллы','points',q.points,'number','min="0" max="100" required')}${selectField('Сложность','difficulty',Object.entries(DIFF),q.difficulty)}</div>`+selectField('Проверка','verification',[['auto','Автоматическая'],['manual','Ручная']],q.verification)+area('Варианты ответа (каждый с новой строки)','answers',q.answers.join('\n'))+formField('Номер правильного ответа','correct',q.correct+1,'number','min="1"');}
  else if(m.type==='threshold'){title='Порог сдачи';body=formField('Баллы для сдачи','threshold',data.threshold,'number',`min="0" max="${data.max}" required`)+`<p style="margin:0;color:var(--muted)">Максимум ${data.max} баллов</p>`;}
  else if(m.type==='variant'){title=m.generated?'Сгенерировать вариант':'Создать вариант';body=formField('Название','title',`Вариант ${nextId(data.variants)}`,'text','required');if(m.generated)body+=formField('Количество вопросов','count',Math.min(3,data.questions.length),'number',`min="1" max="${data.questions.length}" required`);submit=m.generated?'Сгенерировать':'Создать';}
  else if(m.type==='bank'){title='Банк вопросов';noForm=true;body=`<div class="modal-list">${data.questions.map(q=>`<button class="modal-choice" data-action="attachQuestion" data-id="${q.id}">${ico(qIcon(q))}<span>${esc(q.title)}<br><small style="color:var(--muted)">${q.points} баллов</small></span></button>`).join('')}</div>`;}
  else if(m.type==='widgets'){title='Добавить виджет';noForm=true;body=`<div class="modal-list"><button class="modal-choice" data-action="addQuestion">${ico('plus')} Вопрос</button><button class="modal-choice" data-action="bank">${ico('db')} Из банка</button><button class="modal-choice" data-action="addCustomWidget" data-id="text">${ico('text')} Текст</button><button class="modal-choice" data-action="addCustomWidget" data-id="image">${ico('image')} Изображение</button><button class="modal-choice" data-action="addCustomWidget" data-id="doc">${ico('doc')} Материалы</button></div>`;}
  else if(m.type==='customWidget'){title='Добавить виджет';body=formField('Название','title',m.kind==='image'?'Изображение':'Текст','text','required')+area('Содержимое','text','');submit='Добавить';}
  else if(m.type==='constructorPage'){title=m.rename?'Название страницы':'Добавить страницу';body=formField('Название','title',m.rename?(constructorCurrentSection()?.title||''):'Новая тема','text','required');submit=m.rename?'Сохранить':'Добавить';}
  else if(m.type==='section'){title=m.rename?'Название раздела':'Добавить раздел';body=formField('Название','title',m.rename?getS().title:'Новый раздел','text','required');submit=m.rename?'Сохранить':'Добавить';}
  else if(m.type==='registryFolder'){title='Создать папку';body=formField('Название','title','','text','required');submit='Создать'}
  else if(m.type==='registryIssued'){const a=m.issued;title=a.title;body='<div class="reg-issued-summary"><strong>'+esc(a.name)+'</strong><div>Курс: '+esc(a.courseName)+'</div><div>Вариант '+a.variant+'</div><div>Срок: '+esc(a.due||'—')+'</div><div>'+({issued:'Выполнение',review:'На проверке',accepted:'Принято',rejected:'Не принято',revision:'Доработка'}[a.kind]||'')+'</div></div>';noForm=true}
  else if(m.type==='settings'){title='Настройки задания';body=formField('Название','title',templateTitle||data.title,'text','required')+formField('Максимальный балл','max',data.max,'number','min="1" required')+formField('Порог сдачи','threshold',data.threshold,'number','min="0" required');}
  else if(m.type==='delete'){title='Удалить вопрос?';body=`<p>«${esc(getQ(m.id)?.title)}» будет удалён из банка и вариантов.</p>`;submit='Удалить';}
  else if(m.type==='publish'){title=data.published?'Снять с публикации?':'Опубликовать задание?';body=`<p>${data.published?'Задание вернётся в черновик.':'Проверены варианты и порог сдачи. Публикация изменит только демонстрационный статус.'}</p>`;submit=data.published?'Снять':'Опубликовать';}
  else if(m.type==='instruction'){title='Перед началом';body=area('Инструкция','text',getS().instruction||'Прочитайте вопросы и выберите верные ответы.');}
  else if(m.type==='material'){title='Материалы';noForm=true;body='<img src="assets/grammar.jpg" style="width:100%;border-radius:8px" alt="English Grammar">';}
  else if(m.type==='assign'){title='Добавить вопрос в вариант';noForm=true;body=`<div class="modal-list">${data.variants.map(v=>`<button class="modal-choice" data-action="assignQuestion" data-id="${v.id}" data-qid="${m.id}">${ico('plus')} ${esc(v.title)}</button>`).join('')}</div>`;}
  else if(m.type==='resetEditor'){title='Сбросить изменения?';body='<p>Вернуть состояние, которое было при входе в конструктор или после последнего сохранения. Действие можно отменить.</p>';submit='Сбросить';}
  else if(m.type==='reset'){title='Сбросить демоданные?';body='<p>Локальные изменения будут удалены, восстановятся исходные данные прототипа.</p>';submit='Сбросить';}
  else return;
  let el=document.createElement('div');el.className='modal-shade';el.dataset.action='dismissModal';el.innerHTML=`<section class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header class="modal-header"><h2>${esc(title)}</h2>${ib('x','closeModal','Закрыть')}</header>${noForm?`<div class="modal-body">${body}</div>`:`<form id="modal-form"><div class="modal-body">${body}</div><div class="modal-actions"><button type="button" class="secondary-btn" data-action="closeModal">Отмена</button><button type="submit" class="${m.type==='delete'||m.type==='reset'?'danger-btn':'primary-btn'}">${submit}</button></div></form>`}</section>`;document.body.append(el);
}
function renderPop(){
  document.querySelector('.popover')?.remove();
  document.querySelector('.reg-all[data-action="regQuickFilterMenu"]')?.setAttribute('aria-expanded','false');
  document.querySelectorAll('[data-action="progressiveAddMenu"]').forEach(el=>el.setAttribute('aria-expanded','false'));
  document.querySelector('.ctor-device-more')?.setAttribute('aria-expanded','false');
  if(!pop)return;
  const el=document.createElement('div');
  if(pop.kind==='constructorResolution'){
    if(!pop.anchor.isConnected){pop=null;return}
    pop.anchor.setAttribute('aria-expanded','true');
    el.className='popover ctor-resolution-menu';
    el.setAttribute('role','dialog');
    el.setAttribute('aria-label','Разрешения экрана');
    el.innerHTML=constructorResolutionRows();
    document.body.append(el);
    const anchor=pop.anchor.closest('.ctor-resolution-switch').getBoundingClientRect();
    const w=el.offsetWidth,h=el.offsetHeight;
    el.style.left=Math.max(6,Math.min(anchor.left,innerWidth-w-6))+'px';
    el.style.top=Math.max(2,Math.min(anchor.top-8,innerHeight-h-4))+'px';
    return;
  }
  if(pop.kind==='regQuickFilter'){
    if(!pop.anchor.isConnected){pop=null;return}
    pop.anchor.setAttribute('aria-expanded','true');
    el.className='popover reg-quick-filter';
    el.setAttribute('role','dialog');el.setAttribute('aria-label','Фильтр реестра');
    el.innerHTML='<div class="reg-quick-head"><span class="reg-quick-title"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h14L10 8v5l-4 1V8z"/></svg>ФИЛЬТР</span><button type="button" class="reg-quick-details" data-action="regQuickFilterDetails">Детальнее</button><button type="button" class="reg-quick-close" data-action="regQuickFilterClose" title="Закрыть" aria-label="Закрыть фильтр"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13"/></svg></button></div><div class="reg-quick-options">'+pop.items.map(item=>'<button type="button" class="reg-quick-option'+(item.mark?' is-selected':'')+'" data-action="'+esc(item.action)+'" data-id="'+esc(item.id??'')+'"'+(item.action==='regFilter'?' aria-pressed="'+!!item.mark+'"':'')+'>'+esc(item.label)+'</button>').join('')+'</div>';
    document.body.append(el);
    const anchorGroup=pop.anchor.closest('.reg-search-tools')?.getBoundingClientRect()||pop.rect;
    const w=el.offsetWidth,h=el.offsetHeight;
    el.style.left=Math.max(6,Math.min(anchorGroup.right-w,innerWidth-w-6))+'px';
    el.style.top=Math.max(6,Math.min(pop.rect.top+(pop.rect.height-44)/2,innerHeight-h-6))+'px';
    return;
  }
  if(pop.kind==='progressiveAdd'){
    if(!pop.anchor.isConnected){pop=null;return}
    pop.anchor.setAttribute('aria-expanded','true');
    el.className='popover progressive-add-menu';
    el.setAttribute('role','menu');el.setAttribute('aria-label','Добавить в задание');
    el.innerHTML=pop.items.map((item,i)=>'<button type="button" role="menuitem" data-action="'+esc(item.action)+'" tabindex="'+(i===0?'0':'-1')+'"><span class="progressive-add-icon">'+(i===0?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg>':ico('doc'))+'</span><span>'+esc(item.label)+'</span></button>').join('');
    document.body.append(el);const w=el.offsetWidth,h=el.offsetHeight;
    el.style.left=Math.max(6,Math.min(pop.rect.left,innerWidth-w-7))+'px';el.style.top=(pop.rect.bottom+h+8<=innerHeight?pop.rect.bottom+4:Math.max(6,pop.rect.top-h-4))+'px';
    return;
  }
  el.className='popover';el.innerHTML=pop.items.map(item=>item.title?`<div class="pop-title">${esc(item.title)}</div>`:`<button class="${item.danger?'danger':''}" data-action="${item.action}" data-id="${esc(item.id??'')}">${item.icon?ico(item.icon):''}${esc(item.label)}${item.mark?'<span class="mark">✓</span>':''}</button>`).join('');
  document.body.append(el);let w=el.offsetWidth,h=el.offsetHeight;el.style.left=Math.max(6,Math.min(pop.rect.left,innerWidth-w-7))+'px';el.style.top=(pop.rect.bottom+h+8<=innerHeight?pop.rect.bottom+4:Math.max(6,pop.rect.top-h-4))+'px';
}
function showPop(el,items,kind='standard'){if(pop&&pop.anchor===el&&pop.kind===kind){pop=null;renderPop();return}const keyboard=el.matches(':focus-visible');pop={anchor:el,rect:el.getBoundingClientRect(),items,kind};renderPop();if(kind==='constructorResolution'&&keyboard)document.querySelector('.ctor-resolution-pick[aria-pressed="true"]')?.focus({preventScroll:true});if(kind==='regQuickFilter'&&keyboard)document.querySelector('.reg-quick-filter .reg-quick-option.is-selected')?.focus({preventScroll:true});if(kind==='progressiveAdd'&&keyboard)document.querySelector('.progressive-add-menu [role="menuitem"]')?.focus({preventScroll:true})}
function registryFilterItems(){const tab=registry.state.tab,options=tab==='catalog'?[['all','Все'],['topic2','Тесты и опросы'],['topic4','Контрольные работы'],['topic9','Практические задания'],['topic0','Английский язык']]:tab==='statistics'?[['all','Все'],['overdue','Просроченные'],['review','На проверке']]:[['all','Все'],['overdue','Просроченные'],['review','На проверке'],['issued','Выполнение'],['completed','Завершенные']];return [...options.map(([id,label])=>({label,action:'regFilter',id,mark:registry.state.filter===id})),...(registry.state.role==='student'?[{label:'Переключить мастер: курсы / статусы',action:'regStudentLayout'}]:[])]}
function renderSide(){document.querySelector('.side-panel')?.remove();if(!panel)return;let content='';if(panel==='Переписка')content=`<p>Обсуждение задания</p>${data.comments.map(c=>`<div class="note">${esc(c)}</div>`).join('')}<form id="comment-form"><textarea name="comment" placeholder="Написать сообщение" rows="3" required></textarea><button class="primary-btn" style="margin-top:10px">Отправить</button></form>`;else if(panel==='Лента')content=data.log.length?data.log.map(l=>`<div class="panel-stat"><span>${esc(l.message)}</span><small>${esc(l.time)}</small></div>`).join(''):'<p>История действий появится после изменений.</p>';else if(panel==='Помощь')content='<p>Кликните «Вопросы», «Сравнение» или вариант в мастере. В конструкторе откройте содержание через полоски слева; выберите вопрос в дереве. Все изменения сохраняются только в текущем браузере.</p>';else if(panel==='Материалы')content='<p>Связанные материалы задания</p><img src="assets/grammar.jpg" style="width:100%;border-radius:8px" alt="English Grammar">';else content='<p>Демонстрационная панель. Функциональность уточняется при проектировании.</p>';let el=document.createElement('aside');el.className='side-panel';el.innerHTML=`<header><h2>${esc(panel)}</h2>${ib('x','closePanel','Закрыть')}</header>${content}`;document.body.append(el)}

function attachToSection(qid,s){if(!s)return false;if(s.questions.includes(qid))return false;s.questions.push(qid);return true}
function setSection(id){if(getV().sections.some(s=>s.id===id)){sectionId=id;widgetId=getS().questions[0]||null;expanded.add(id)}}
function removeQ(id){if(id===FIRST_DRAFT_ID){if(data.progressive)data.progressive.firstDraft=blankAuthorQuestion(FIRST_DRAFT_ID);return}data.questions=data.questions.filter(q=>q.id!==id);data.variants.forEach(v=>v.sections.forEach(s=>s.questions=s.questions.filter(x=>x!==id)));if(selectedQ===id)selectedQ=null;if(widgetId===id)widgetId=getS()?.questions[0]||null}
document.addEventListener('click',e=>{
  if(e.target.closest('.ia-edit,.ia-answer[data-ia-pick],.ia-remove,.bk-upload,.image-choice-button[data-ia-pick],.widget-meta'))return;const el=e.target.closest('[data-action]');if(!el){if(e.target.closest('.reg-quick-filter'))return;if(pop){pop=null;renderPop()}return}
  if(e.target.matches('input[type="checkbox"]'))return;
  const action=el.dataset.action,id=el.dataset.id;
  if(action==='dismissModal'&&e.target!==el)return;
  if(action!=='noop'&&action!=='answer'&&preview&&['editQuestion','instruction','material','widgets','sectionMenu'].includes(action))return;
  if(!['constructorDeviceMenu','constructorSpecialPage','constructorStructureMenu','constructorPageMenu','constructorAddMenu','constructorMore','constructorStyle','filterMenu','addMenu','questionMenu','editorMenu','sectionMenu','masterAddMenu','regIssuedMenu','regQuickFilterMenu','progressiveAddMenu','canvasWidgetMenu'].includes(action)&&pop){pop=null;renderPop()}
  switch(action){
    case 'regTab':registry.setTab(id);goRegistry();return;
    case 'regTeacher':registry.clearFilters();registry.state.teacher=id;registry.state.tab='school';goRegistry();return;
    case 'regBack':registry.clearFilters();goRegistry();return;
    case 'regToggle':registry.state.open.has(id)?registry.state.open.delete(id):registry.state.open.add(id);render();return;
    case 'regToggleGroup':registry.state.closedGroups.has(id)?registry.state.closedGroups.delete(id):registry.state.closedGroups.add(id);render();document.querySelector('[data-action="regToggleGroup"][data-id="'+id+'"]')?.focus({preventScroll:true});return;
    case 'regSelect':if(el.dataset.group==='teacher'&&registry.state.teacherFilter===id){registry.clearFilters();registry.state.teacher=id;goRegistry();return}registry.select(el.dataset.group,id);render();return;
    case 'regClassify':registry.state.classify=id;registry.state.course='all';render();return;
    case 'regShowDue':registry.state.showDue=!registry.state.showDue;render();return;
    case 'regStatGroup':if(registry.state.statsLevel==='root'){registry.state.statsLevel=id;registry.state.statsClosed.clear()}else registry.state.statsClosed.has(id)?registry.state.statsClosed.delete(id):registry.state.statsClosed.add(id);render();return;
    case 'regStatsBack':registry.state.statsLevel=registry.state.statsLevel==='root'?'english':'root';render();return;
    case 'regStudentLayout':registry.state.studentLayout=registry.state.studentLayout==='status'?'course':'status';registry.state.course='all';render();return;
    case 'regCreate':{const t=registry.newTemplate();screenFill.registryCatalog='typical';openRegistryTemplate(t.id);return}
    case 'regFolder':showModal('registryFolder');return;
    case 'regOpenIssued':showModal('registryIssued',{issued:registry.getIssued(id)});return;
    case 'regIssuedMenu':showPop(el,[{label:'Открыть задание',action:'regOpenIssued',id}]);return;
    
    
    case 'regMoreGroups':registry.state.moreGroups=!registry.state.moreGroups;render();return;
    case 'regOpenTemplate':openRegistryTemplate(id);return;
    case 'regRoleMenu':showPop(el,Object.entries(registry.roleTitles).map(([v,l])=>({label:l,action:'regRole',id:v,mark:registry.state.role===v})));return;
    case 'regRole':registry.setRole(id);screenFill[registry.screen()]='typical';goRegistry();return;
    case 'regQuickFilterMenu':showPop(el,registryFilterItems(),'regQuickFilter');return;
    case 'regQuickFilterDetails':{const anchor=document.querySelector('.reg-search-tools > .reg-command[data-action="regFilterMenu"]');if(anchor)showPop(anchor,registryFilterItems());return;}
    case 'regQuickFilterClose':document.querySelector('.reg-all[data-action="regQuickFilterMenu"]')?.focus({preventScroll:true});return;
    case 'regFilterMenu':showPop(el,registryFilterItems());return;
    case 'regFilter':registry.state.filter=id;registry.state.syntheticFilter=false;render();return;
    case 'regSettings':showPop(el,[{label:'Сменить роль',action:'regRoleMenu'},{label:'Сбросить отборы',action:'regReset'}]);return;
    case 'regReset':registry.clearFilters();render();return;
    case 'regShare':{const url=window.parent!==window?window.parent.location.href:location.href;navigator.clipboard?.writeText(url).then(()=>toast('Ссылка скопирована')).catch(()=>toast(url));return}
    case 'regInfo':toast(id+' — демонстрационная команда');return;
    case 'noop': return;
    case 'navigate':navigate(id);return;
    case 'openVariant':navigate('editor',id);return;
    case 'closeCard':closeTaskCard();return;
    case 'openTasks':goRegistry();return;
    case 'appMenu':showApps(el);return;
    case 'closeApps':document.querySelector('.app-switcher')?.remove();return;
    case 'appMode':document.querySelector('.app-switcher')?.querySelectorAll('[data-action="appMode"]').forEach(b=>b.classList.toggle('selected',b.dataset.id===id));return;
    case 'homeFeedback': toast('Раздел «'+id+'» — демонстрация главной страницы');return;
    case 'toggleAccordion':homeCollapsed=!homeCollapsed;document.querySelector('.lms-home').classList.toggle('is-compact',homeCollapsed);document.querySelector('#lms-sidebar').classList.toggle('sidebar--compact',homeCollapsed);return;
    case 'discussionParticipants':feedParticipants=!feedParticipants;render();return;
    case 'discussionAttach':document.querySelector('#discussion-file')?.click();return;
    case 'discussionEmoji':{let inp=document.querySelector('#discussion-message');if(inp){inp.value+=' 🙂';inp.dispatchEvent(new Event('input',{bubbles:true}));inp.focus()}return}
    case 'discussionDemo':toast((id||'Команда')+' — демонстрационная точка входа');return;
    case 'discussionMenu':showPop(el,[{label:'Участники',action:'discussionParticipants'},{label:'История изменений',action:'discussionDemo',id:'История изменений'}]);return;
    case 'tab':setCardTab(id);return;
    case 'threshold':if(isConstructorView()){ctorRightOpen('settings')}else showModal('threshold');return;
    case 'save':if(isConstructorView()){saveSurveyDraft();toast('Черновик сохранён');return}if(tab==='settings'){saveTaskSettings(document.getElementById('task-settings-form'));return}if(isProgressiveView()){saveAuthorDraft();if(isConstructorView())editorBaseline=clone(data);toast('Черновик сохранён');return}persist();if(view==='editor'){editorBaseline=clone(data);render()}toast('Изменения сохранены');return;
    case 'publish':if(isConstructorView()?!constructorCanPublish():isProgressiveView()&&!saveAuthorDraft(true))return;showModal('publish');return;
    case 'settings':if(isConstructorView()){constructorPanel==='settings'?ctorRightClose():ctorRightOpen('settings')}else setCardTab('settings');return;
    case 'constructorPanel':ctorRightOpen(id,!!el.closest('[data-rsb-tab]'));return;
    case 'constructorClosePanel':ctorRightClose();return;
    case 'constructorDockRight':ctorRightDock();return;
    case 'constructorLeftExpand':constructorContentsOpen=true;constructorForceStructure=true;render();return;
    case 'constructorSelectLayer':{if(el.dataset.kind==='question'){widgetId=Number(id);selectedQ=widgetId;render();requestAnimationFrame(()=>document.querySelector('#widget-'+widgetId)?.scrollIntoView({block:'nearest'}))}else{const x=[...document.querySelectorAll('.ctor-extra [data-ctor-extra],.ctor-extra [data-action="constructorExtraDelete"]')].find(x=>x.dataset.ctorExtra===id||x.dataset.id===id);x?.closest('.ctor-extra')?.scrollIntoView({block:'nearest'})}return;}
    case 'constructorDeviceMenu':showPop(el,[],'constructorResolution');return;
    case 'constructorSaveTemplate':saveSurveyDraft();toast('Шаблон сохранён');return;
    case 'constructorShopQuestion':constructorAddQuestion(id);return;
    case 'constructorBankQuestion':constructorAddBank(id);return;
    case 'constructorExtraAdd':constructorAddExtra(id);return;
    case 'constructorExtraDelete':{const s=constructorCurrentSection(),w=constructorExtraById(id);if(w&&s){change(()=>s.extras=s.extras.filter(x=>x!==w),'Виджет удалён');render()}return}
    case 'ctorExtraLink':{const w=constructorExtraById(id),url=safeMediaUrl(w?.url);if(url)window.open(url,'_blank','noopener,noreferrer');return}
    case 'constructorStructureMenu':showPop(el,[{label:'Вопрос',icon:'plus',action:'constructorPanel',id:'shop'},{label:'Страница (тема)',icon:'doc',action:'constructorPageDialog'},{label:'Вариант',icon:'layers',action:'constructorNewVariant'}]);return;
    case 'constructorPageMenu':showPop(el,[{label:'Переименовать',icon:'edit',action:'constructorRenamePage'},{label:'Добавить страницу',icon:'doc',action:'constructorPageDialog'},{label:constructorSharedPage(sectionId)?'Добавить виджет':'Добавить вопрос',icon:'plus',action:'constructorPanel',id:'shop'}]);return;
    case 'constructorPageDialog':showModal('constructorPage');return;
    case 'constructorRenamePage':showModal('constructorPage',{rename:true});return;
    case 'constructorSpecialPage':{
      if(id==='welcome'){
        constructorForceStructure=true;constructorContentsOpen=true;
        constructorNavigatePage(null,data.sharedPages.welcome.id);
      }else if(id==='result'){
        showPop(el,[data.sharedPages.passed,data.sharedPages.failed].map(page=>({label:page.title,action:'constructorSelectSharedPage',id:page.id})));
      }
      return;
    }
    case 'constructorSelectSharedPage':constructorNavigatePage(null,id);return;
    case 'constructorNewVariant':constructorNewVariant();return;
    case 'constructorTreeToggle':constructorCollapsed.has(id)?constructorCollapsed.delete(id):constructorCollapsed.add(id);render();return;
    case 'constructorSelectVariant':constructorNavigatePage(id);return;
    case 'constructorSelectPage':constructorNavigatePage(el.dataset.variant,id);return;
    case 'constructorSelectQuestion':constructorNavigatePage(el.dataset.variant,el.dataset.section,id);return;
    case 'constructorPreviewPage':constructorNavigatePage(null,id);return;
    case 'constructorTheme':{const d=constructorDesign(data);if(['light','dark'].includes(id)){d.theme=id;change(()=>data.constructorDesign=d,'Изменена тема');render()}return}
    case 'constructorExpandFont':constructorFontExpanded=constructorFontExpanded===id?null:id;render();return;
    case 'constructorExpandColor':constructorColorExpanded=constructorColorExpanded===id?null:id;render();return;
    case 'constructorPanelReset':{const d=constructorDesign(data),defaults=designDefaults();if(id==='fonts')d.fonts=defaults.fonts;else if(id==='palette')d.palette[d.theme]=defaults.palette[d.theme];change(()=>data.constructorDesign=d,'Восстановлены стили по умолчанию');render();return}
    case 'constructorPanelSave':persist();toast('Настройки сохранены');return;
    case 'constructorPick':constructorAddQuestion(id);return;
    case 'constructorAddMenu':case 'progressiveAddMenu':showPop(el,[{label:'Вопрос',action:'progressiveAddQuestion'},{label:'Вариант',action:'progressiveAddVariant'}],'progressiveAdd');return;
    case 'progressiveAddQuestion':if(isConstructorView()){ctorRightOpen('shop')}else addAuthorItem('question');return;
    case 'progressiveAddVariant':if(isConstructorView())constructorNewVariant();else addAuthorItem('variant');return;
    case 'constructorContents':{if(constructorContentsOpen&&(constructorHasStructure()||constructorForceStructure))constructorContentsOpen=false;else{constructorContentsOpen=true;constructorForceStructure=true}render();return;}
    case 'constructorMore':
      showPop(el, [
        {label:'Добавить вариант', action:'constructorNewVariant'},
        {label:'Порог сдачи', action:'threshold'},
        {label:'Настройки задания', action:'settings'},
      ]);
      return;
    case 'constructorStyle':showPop(el,[{label:'Показать обложку',action:'constructorCover',id:'yes',mark:data.constructorCover!==false},{label:'Без обложки',action:'constructorCover',id:'no',mark:data.constructorCover===false}]);return;
    case 'constructorCover':{const d=constructorDesign(data);d.settings.cover=id==='yes';change(()=>data.constructorDesign=d,'Изменено оформление');render();return;}
    case 'constructorRestore':if(editorBaseline&&JSON.stringify(data)!==JSON.stringify(editorBaseline))showModal('resetEditor');else toast('Нет изменений для сброса');return;
    case 'constructorSend':if(activeAuthorVariant()&&vCount(activeAuthorVariant())){preview=true;constructorPanel=null;answerSelection={};render()}else toast('Добавьте первый вопрос');return;
    case 'constructorBank':ctorRightOpen('bank');return;
    case 'constructorWidgets':ctorRightOpen('shop');return;
    case 'constructorText':constructorAddExtra('text');return;
    case 'toggleProgressiveContents':progressiveContentsDocked=!progressiveContentsDocked;render();return;
    case 'progressiveToggleVariant':{const v=data.variants.find(v=>v.id===Number(id));if(!v)return;if(activeAuthorVariant()?.id===v.id){collapsedProgressiveVariants.has(v.id)?collapsedProgressiveVariants.delete(v.id):collapsedProgressiveVariants.add(v.id);render();return}/* раскрытие другого варианта */}
    case 'progressiveVariant':{const v=data.variants.find(v=>v.id===Number(id));if(!v)return;collapsedProgressiveVariants.delete(v.id);ensureProgressive().activeVariantId=v.id;widgetId=v.sections.flatMap(s=>s.questions)[0]||null;persist();render();return;}
    case 'progressiveQuestion':widgetId=Number(id);render();document.querySelector('#widget-'+id)?.scrollIntoView({block:'nearest'});return;
    case 'addQuestion':case 'insertQuestion':if(isConstructorView()){modal=null;renderModal();constructorChooseType(action==='insertQuestion'?Number(id):null);return}showPop(el,WIDGET_TYPES.map(type=>({label:visibleTypes.find(t=>t.id===type).name,action:'addWidgetType',id:type})).map(it=>({...it,insertAfter:action==='insertQuestion'?Number(id):null})));pendingInsert=action==='insertQuestion'?Number(id):null;return;
    case 'addWidgetType':openWidgetEditor(null,view==='editor',id,pendingInsert);pendingInsert=null;return;
    case 'editQuestion':openWidgetEditor(Number(id),false,getQ(id)?.type||'single',null,!!el.closest('.question-widget'));return;
    case 'collapseWidgetTools':{if(widgetEditorSession){closeWidgetEditor();return}const widget=el.closest('.question-widget');if(widget){widget.classList.add('tools-dismissed');widget.addEventListener('mouseleave',()=>widget.classList.remove('tools-dismissed'),{once:true});el.blur()}return;}
    case 'deleteCanvasWidget':{const q=getQ(id);if(!q||!confirm('Удалить виджет вопроса?'))return;change(()=>{if(isProgressiveView())removeQ(q.id);else{const s=getS();if(s){s.questions=s.questions.filter(x=>x!==q.id);widgetId=s.questions[0]||null}}},'Виджет удалён');render();return;}
    case 'progressiveInsertQuestion':if(isConstructorView())constructorChooseType(Number(id));else addAuthorItem('question',Number(id));return;
    case 'selectWidget':if(widgetId!==Number(id)){widgetId=Number(id);render()}return;
    case 'inlineAddOption':{const q=getQ(id);if(!q)return;change(()=>{q.answers.push(isProgressiveView()?'':'Новый вариант');syncCanvasConfig(q)},'Добавлен вариант ответа');render();return}
    case 'canvasWidgetMenu':showPop(el,[{label:'Переместить выше',action:'moveWidgetUp',id},{label:'Переместить ниже',action:'moveWidgetDown',id},{label:'Дублировать',action:'duplicateWidget',id},{label:'Убрать из раздела',action:'removeWidget',id,danger:true}]);return;
    case 'moveWidgetUp':case 'moveWidgetDown':{const s=getS(),i=s.questions.indexOf(Number(id)),j=i+(action==='moveWidgetUp'?-1:1);if(i>=0&&j>=0&&j<s.questions.length){change(()=>[s.questions[i],s.questions[j]]=[s.questions[j],s.questions[i]],'Изменён порядок вопросов');render()}return}
    case 'duplicateWidget':{const q=getQ(id),s=getS();if(!q||!s)return;change(()=>{const copy=clone(q);copy.id=nextId(data.questions);data.questions.push(copy);s.questions.splice(s.questions.indexOf(q.id)+1,0,copy.id);widgetId=copy.id},'Вопрос продублирован');render();return}
    case 'removeWidget':{const s=getS();if(s)change(()=>{s.questions=s.questions.filter(x=>x!==Number(id));widgetId=s.questions[0]||null},'Вопрос убран из раздела');render();return}
    case 'closeWidgetEditor':closeWidgetEditor();return;
    case 'selectQ':selectedQ=Number(id);render();return;
    case 'copyQuestion':{const q=getQ(id);if(q){change(()=>{const copy=clone(q);copy.id=nextId(data.questions);copy.title+=' (копия)';data.questions.push(copy);selectedQ=copy.id},'Скопирован вопрос');render();toast('Вопрос скопирован')}return}
    case 'questionMenu':showPop(el,[{label:'Редактировать',icon:'edit',action:'editQuestion',id},{label:'Копировать',icon:'copy',action:'copyQuestion',id},{label:'Добавить в вариант',icon:'plus',action:'assignMenu',id},{label:'Удалить',icon:'trash',action:'deleteQuestion',id,danger:true}]);return;
    case 'assignMenu':showModal('assign',{id:Number(id)});return;
    case 'assignQuestion':{const qid=Number(el.dataset.qid),v=data.variants.find(v=>v.id===Number(id));let s=v?.sections.find(s=>s.kind==='grammar')||v?.sections[0];if(s&&!s.questions.includes(qid)){change(()=>attachToSection(qid,s),'Вопрос добавлен в вариант');toast('Вопрос добавлен')}else toast('Вопрос уже есть в варианте');modal=null;render();return}
    case 'deleteQuestion':showModal('delete',{id:Number(id)});return;
    case 'addMenu':showPop(el,[{label:'Вопрос',icon:'plus',action:'addQuestion'},{label:'Создать вариант',icon:'doc',action:'createVariant'},{label:'Сгенерировать вариант',icon:'magic',action:'generateVariant'}]);return;
    case 'filterMenu':showPop(el,[{title:'Отобрать'},{label:'Все',action:'filter',id:'all',mark:filter==='all'},{label:'Автоматическая проверка',action:'filter',id:'auto',mark:filter==='auto'},{label:'Ручная проверка',action:'filter',id:'manual',mark:filter==='manual'},{label:'Лёгкие',action:'filter',id:'easy',mark:filter==='easy'},{label:'Средние',action:'filter',id:'medium',mark:filter==='medium'},{label:'Сложные',action:'filter',id:'hard',mark:filter==='hard'}]);return;
    case 'filter':filter=id;render();return;
    case 'createVariant':showModal('variant');return;
    case 'generateVariant':if(!data.questions.length){toast('Сначала добавьте вопросы');return}showModal('variant',{generated:true});return;
    case 'openMaster':masterOpen=true;masterDocked=false;render();return;
    case 'toggleMaster':masterOpen=!masterOpen;masterDocked=false;render();return;
    case 'dockMaster':if(masterDocked){masterOpen=false;masterDocked=false}else{masterOpen=true;masterDocked=true}render();return;
    case 'expandCard':cardExpanded=!cardExpanded;render();return;
    case 'treeToggle':expanded.has(id)?expanded.delete(id):expanded.add(id);render();return;
    case 'section':setSection(id);render();return;
    case 'sectionPart':setSection(id);render();document.querySelector('.'+el.dataset.part)?.scrollIntoView({block:'nearest'});return;
    case 'showWidget':setSection(el.dataset.section);widgetId=Number(id);render();document.querySelector('#widget-'+id)?.scrollIntoView({block:'nearest'});return;
    case 'masterAddMenu':showPop(el,[{label:'Добавить раздел',icon:'doc',action:'addSection'},{label:'Добавить вопрос',icon:'plus',action:'addQuestion'},{label:'Из банка',icon:'db',action:'bank'},{label:'Добавить виджет',icon:'layers',action:'widgets'}]);return;
    case 'addSection':showModal('section');return;
    case 'sectionMenu':showPop(el,[{label:'Переименовать',icon:'edit',action:'renameSection'},{label:'Добавить виджет',icon:'plus',action:'widgets'}]);return;
    case 'renameSection':showModal('section',{rename:true});return;
    case 'device':{
      const keyboard=el.matches(':focus-visible');
      device=id;
      render();
      if(keyboard && isConstructorView())taskHost.querySelector('.ctor-resolution-options [aria-checked="true"]')?.focus({preventScroll:true});
      return;
    }
    case 'editorMenu':showPop(el,[{label:'Содержание',icon:'doc',action:'toggleMaster'},{label:'Предпросмотр',icon:'eye',action:'preview'},{label:'Настройки конструктора',icon:'gear',action:'settings'},{label:'Сбросить демоданные',icon:'undo',action:'reset'}]);return;
    case 'reset':showModal('reset');return;
    case 'resetEditor':if(editorBaseline&&JSON.stringify(data)!==JSON.stringify(editorBaseline))showModal('resetEditor');return;
    case 'undo':if(undoStack.length){redoStack.push(clone(data));data=undoStack.pop();persist();render();toast('Действие отменено')}else toast('Нет действий для отмены');return;
    case 'redo':if(redoStack.length){undoStack.push(clone(data));data=redoStack.pop();persist();render();toast('Действие повторено')}else toast('Нет действий для повтора');return;
    case 'preview':preview=!preview;masterOpen=false;masterDocked=false;constructorPanel=null;answerSelection={};render();return;
    case 'submitPreview':preview=false;render();toast('Предпросмотр завершён');return;
    case 'answer':{const q=getQ(id),i=Number(el.dataset.index);if(preview){if(multipleChoice(q.type,q.widgetConfig?.d||{})){const old=answerSelection[q.id]||[];answerSelection[q.id]=old.includes(i)?old.filter(x=>x!==i):[...old,i]}else answerSelection[q.id]=i;render()}else{change(()=>{q.correct=i;if(multipleChoice(q.type,q.widgetConfig?.d||{})&&q.widgetConfig?.d?.items?.[i])q.widgetConfig.d.items[i].key=!q.widgetConfig.d.items[i].key;syncCanvasConfig(q);widgetId=q.id},'Изменён эталонный ответ');render()}return}
    case 'bank':if(view==='editor'||isConstructorView()){showModal('bank')}else navigate('questions');return;
    case 'attachQuestion':{if(isConstructorView()){if(constructorSharedPage(sectionId)){toast('Выберите страницу с вопросами');return}if(!activeAuthorVariant()){change(()=>newAuthorVariant());constructorQuestions(constructorCurrentSection())}}let s=getS(),qid=Number(id);if(s.questions.includes(qid)){toast('Вопрос уже добавлен')}else{change(()=>attachToSection(qid,s),'Вопрос добавлен из банка');widgetId=qid;expanded.add(s.id);toast('Вопрос добавлен')}modal=null;render();return}
    case 'widgets':showModal('widgets');return;
    case 'addCustomWidget':showModal('customWidget',{kind:id});return;
    case 'instruction':showModal('instruction');return;
    case 'material':showModal('material');return;
    case 'panel':panel=panel===id?null:id;renderSide();return;
    case 'closePanel':panel=null;renderSide();return;
    case 'bulk':if(view==='editor'){toast('Массовые операции доступны в банке вопросов');return}if(view!=='questions'){navigate('questions');return}bulk=!bulk;checked.clear();render();return;
    case 'checkAll':checked=new Set(filteredQuestions().map(q=>q.id));render();return;
    case 'bulkDelete':if(checked.size&&confirm(`Удалить ${checked.size} вопросов?`)){change(()=>[...checked].forEach(removeQ),'Удалены вопросы');checked.clear();render();toast('Вопросы удалены')}return;
    case 'share':{const url=window.parent!==window?window.parent.location.href:location.href;navigator.clipboard?.writeText(url).then(()=>toast('Ссылка скопирована')).catch(()=>toast(url));if(!navigator.clipboard)toast(url);return}
    case 'closeModal':case 'dismissModal':modal=null;renderModal();return;
  }
});
document.addEventListener('input',e=>{const t=e.target;if(isConstructorView()&&preview&&t.matches('.canvas-answer')){const q=t.closest('.question-widget');if(q){answerSelection[Number(q.dataset.id)]=t.value;constructorUpdateProgress()}return}if(isProgressiveView()&&(t.hasAttribute('data-inline-title')||t.hasAttribute('data-inline-option'))){const q=getQ(t.dataset.inlineTitle||t.dataset.inlineOption);if(q){if(t.hasAttribute('data-inline-title')){q.title=t.value;document.querySelector('[data-action="progressiveQuestion"][data-id="'+q.id+'"] .ml__caption')?.replaceChildren(q.title||'Вопрос')}else{q.answers[Number(t.dataset.index)]=t.value;const mirror=t.parentElement.querySelector('[aria-hidden=true]');if(mirror)mirror.textContent=t.value||'Ответ'}syncCanvasConfig(q);persist()}return}if(e.target.id==='reg-search'){registry.state.search=e.target.value;registry.state.syntheticSearch=false;const current=screenFill[registry.screen()];if(current==='emptySearch'||current==='emptyFilter'){screenFill[registry.screen()]='typical';demoFill='typical'}backgroundRender();notifyFrame();return}if(e.target.id==='discussion-message'){const b=document.querySelector('.discussion-send');if(b)b.disabled=!e.target.value.trim()&&!attachmentName;}if(e.target.id==='search'){searchText=e.target.value;const detail=document.querySelector('.root-layout .detail');if(detail)detail.innerHTML=view==='comparison'?comparisonView():questionsView()}});
document.addEventListener('change',e=>{const t=e.target;if(isConstructorView()){if(t.matches('[data-ctor-setting]')){constructorUpdateSetting(t.dataset.ctorSetting,t.type==='checkbox'?t.checked:t.value);return}if(t.matches('[data-ctor-font]')){constructorUpdateFont(t.dataset.ctorFont,t.value);return}if(t.matches('[data-ctor-color]')){constructorUpdateColor(t.dataset.ctorColor,t.value);return}if(t.matches('[data-ctor-extra]')){constructorUpdateExtra(t);return}}if(isConstructorView()&&e.target.matches('[data-constructor-title]')){const title=e.target.value.trim()||'Новое задание';change(()=>data.title=title,'Изменено название');document.querySelectorAll('[data-constructor-title]').forEach(x=>{x.value=x.classList.contains('constructor-cover-title')&&title==='Новое задание'?'':title;if(x.classList.contains('constructor-cover-title'))x.title=title;});return}if(e.target.matches('[data-stat-check]')){const key=e.target.dataset.statCheck;e.target.checked?registry.state.selectedStat.add(key):registry.state.selectedStat.delete(key);return}if(e.target.matches('[data-issued-check]')){const key=e.target.dataset.issuedCheck;e.target.checked?registry.state.selectedIssued.add(key):registry.state.selectedIssued.delete(key);return}if(e.target.hasAttribute('data-inline-title')||e.target.hasAttribute('data-inline-option')){if(isProgressiveView())return;const t=e.target,q=getQ(t.dataset.inlineTitle||t.dataset.inlineOption);if(q){change(()=>{if(t.hasAttribute('data-inline-title'))q.title=t.value;else q.answers[Number(t.dataset.index)]=t.value;syncCanvasConfig(q)},'Изменён вопрос');if(t.hasAttribute('data-inline-title'))document.querySelector('[data-action=showWidget][data-id="'+q.id+'"] .ml__caption')?.replaceChildren(q.title);else {const mirror=t.parentElement.querySelector('[aria-hidden=true]');if(mirror)mirror.textContent=t.value||'Вариант ответа';}}return}if(e.target.id==='discussion-file'){attachmentName=e.target.files?.[0]?.name||'';const label=document.querySelector('.attachment-name');if(label)label.textContent=attachmentName;const b=document.querySelector('.discussion-send');if(b)b.disabled=!attachmentName&&!document.querySelector('#discussion-message')?.value.trim();return}if(e.target.matches('[data-check-id]')){const id=Number(e.target.dataset.checkId);e.target.checked?checked.add(id):checked.delete(id);render()}});
document.addEventListener('keydown',e=>{
 const resolution=e.target.closest('.ctor-resolution-options [role="radio"]');
 if(resolution&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
   const options=[...resolution.parentElement.querySelectorAll('[role="radio"]')];
   const offset=e.key==='ArrowLeft'?-1:1;
   const index=e.key==='Home'?0:e.key==='End'?options.length-1:(options.indexOf(resolution)+offset+options.length)%options.length;
   e.preventDefault();
   options[index].focus({preventScroll:true});
   options[index].click();
   return;
 }
 if(pop?.kind==='progressiveAdd'&&e.target.closest('.progressive-add-menu')&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){const items=[...document.querySelectorAll('.progressive-add-menu [role="menuitem"]')];const at=items.indexOf(e.target);const next=e.key==='Home'?0:e.key==='End'?items.length-1:(at+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;e.preventDefault();items.forEach((x,i)=>x.tabIndex=i===next?0:-1);items[next]?.focus();return}if(e.key==='Escape'){if(e.target.closest('.ia-edit'))return;if(widgetEditorSession){closeWidgetEditor();return}if(document.querySelector('.app-switcher')){document.querySelector('.app-switcher').remove();return}if(modal){modal=null;renderModal()}else if(pop){const anchor=['regQuickFilter','progressiveAdd','constructorResolution'].includes(pop.kind)?pop.anchor:null;pop=null;renderPop();if(anchor?.isConnected)anchor.focus({preventScroll:true})}else if(panel){panel=null;renderSide()}else if(isConstructorView()&&constructorPanel){ctorRightClose()}else if(masterOpen){masterOpen=false;masterDocked=false;render()}else if(preview){preview=false;render()}else if(cardOpen){closeTaskCard()}return}if((e.key==='Enter'||e.key===' ')&&e.target.matches('article[data-action],tr[data-action],div[role="button"][data-action],section.question-widget[data-action]')){e.preventDefault();e.target.click()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();if(isConstructorView()){saveSurveyDraft();toast('Черновик сохранён');return}if(tab==='settings'){saveTaskSettings(document.getElementById('task-settings-form'));return}if(isProgressiveView()){saveAuthorDraft();toast('Черновик сохранён');return}persist();if(view==='editor'){editorBaseline=clone(data);render()}toast('Изменения сохранены')}});
document.addEventListener('submit',e=>{
 if(e.target.id==='discussion-form'){e.preventDefault();const f=new FormData(e.target);const msg=String(f.get('message')||'').trim()+(attachmentName?' · '+attachmentName:'');if(!msg.trim())return;if(tab==='chat'){change(()=>data.comments.push(msg),'Добавлено сообщение')}else{change(()=>log(msg));}attachmentName='';render();return}

  if(e.target.id==='comment-form'){e.preventDefault();let val=new FormData(e.target).get('comment').trim();if(val){change(()=>data.comments.push(val),'Добавлен комментарий');renderSide()}return}
  if(e.target.id==='task-settings-form'){e.preventDefault();saveTaskSettings(e.target);return}
  if(e.target.id!=='modal-form'||!modal)return;e.preventDefault();const f=new FormData(e.target),m=modal;let message='Изменения сохранены';
  if(m.type==='question'){const title=String(f.get('title')).trim();if(!title)return;const answers=String(f.get('answers')).split('\n').map(x=>x.trim()).filter(Boolean);const q={title,type:String(f.get('type')),points:Number(f.get('points')),difficulty:Number(f.get('difficulty')),verification:String(f.get('verification')),answers,correct:Math.max(0,Math.min(answers.length-1,Number(f.get('correct'))-1))};change(()=>{if(m.id){Object.assign(getQ(m.id),q)}else{q.id=nextId(data.questions);data.questions.push(q);selectedQ=q.id;if(m.attach){let s=getS();attachToSection(q.id,s);widgetId=q.id;expanded.add(s.id)}}},m.id?'Отредактирован вопрос':'Добавлен вопрос');message=m.id?'Вопрос сохранён':'Вопрос добавлен'}
  else if(m.type==='threshold'){change(()=>data.threshold=Number(f.get('threshold')),'Изменён порог сдачи')}
  else if(m.type==='variant'){const id=nextId(data.variants),title=String(f.get('title')).trim()||`Вариант ${id}`;let ids=[];if(m.generated){let available=data.questions.map(q=>q.id);for(let i=available.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[available[i],available[j]]=[available[j],available[i]]}ids=available.slice(0,Number(f.get('count')))}change(()=>data.variants.push({id,title,method:m.generated?'auto':'manual',sections:sections(ids)}),`Создан ${title}`);modal=null;navigate('editor',id);toast('Вариант создан');return}
  else if(m.type==='customWidget'){change(()=>{if(isConstructorView()&&!constructorCurrentSection()){const v=newAuthorVariant();variantId=v.id;sectionId=v.sections[0].id}(isConstructorView()?constructorCurrentSection():getS()).extras.push({type:m.kind,title:String(f.get('title')).trim(),text:String(f.get('text'))})},'Добавлен виджет');message='Виджет добавлен'}
  else if(m.type==='constructorPage'){const name=String(f.get('title')).trim();if(!name)return;modal=null;if(m.rename){change(()=>constructorCurrentSection().title=name,'Переименована страница');render()}else{constructorCreatePage(name)}return}
   else if(m.type==='section'){const name=String(f.get('title')).trim();if(!name)return;change(()=>{if(m.rename)getS().title=name;else{const id='section-'+Date.now();getV().sections.splice(Math.max(1,getV().sections.length-2),0,{id,title:name,kind:'custom',questions:[],extras:[]});sectionId=id;widgetId=null;expanded.add(id)}},'Изменено содержание');message='Раздел сохранён'}
  else if(m.type==='registryFolder'){registry.createFolder(String(f.get('title')).trim());message='Папка создана'}
  else if(m.type==='settings'){let max=Number(f.get('max')),threshold=Number(f.get('threshold'));if(threshold>max){toast('Порог не может быть больше максимального балла');return}change(()=>{data.title=String(f.get('title')).trim();templateTitle=null;data.max=max;data.threshold=threshold},'Изменены настройки задания');if(!alternateLayout&&templateKey!=='test')registry.updateTemplate(templateKey,data.title,data.max)}
  else if(m.type==='delete'){change(()=>removeQ(m.id),'Удалён вопрос');message='Вопрос удалён'}
  else if(m.type==='publish'){change(()=>data.published=!data.published,data.published?'Снята публикация':'Задание опубликовано');message=data.published?'Задание опубликовано (демо)':'Задание снято с публикации'}
  else if(m.type==='instruction'){change(()=>getS().instruction=String(f.get('text')),'Изменена инструкция')}
  else if(m.type==='resetEditor'&&editorBaseline){change(()=>{data=clone(editorBaseline)});if(!getV()?.sections.some(s=>s.id===sectionId))sectionId=getV()?.sections[0]?.id;widgetId=getS()?.questions[0]||null;message='Изменения сброшены'}
  else if(m.type==='reset'){data=initial();if(alternateLayout)normalizeConstructorPages(data);persist();undoStack=[];redoStack=[];selectedQ=2;modal=null;navigate('questions');toast('Демоданные восстановлены');return}
  modal=null;render();toast(message)
});
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==window.parent||e.data?.type!=='lms-control')return;
 const {action,value}=e.data;
 if(action==='fill'){closeWidgetEditor();modal=null;pop=null;panel=null;applyFill(screenName(),value);if(view==='editor'||isConstructorView())editorBaseline=clone(data);render()}
 else if(action==='entry'){
   if(value==='home'){navigate('home');return}
   if(value.startsWith('registry')){
      if(value==='registryTeacher'){registry.setRole('admin');registry.state.teacher='abram'}
      else if(value==='registryStudent'){registry.setRole('student')}
      else {const dest={registrySchool:'school',registryStats:'statistics',registryCatalog:'catalog',registryLearn:'learn',registryProcessing:'school',registryList:'catalog'}[value]||'school';if(!registry.permitted[registry.state.role].includes(dest))registry.setRole('admin');registry.setTab(dest)}
      goRegistry();return
   }
   if(value==='questions'||value==='comparison'){navigate(value);return}if(value==='settings'&&isConstructorView()){ctorRightOpen('settings');return}
   if(value==='editor'){restoreTypical();const v=data.variants[0];if(v)navigate('editor',v.id);else{navigate('questions');toast('Сначала создайте вариант')}return}
   setCardTab(value)
 }else if(action==='role'){registry.setRole(value);screenFill[registry.screen()]='typical';goRegistry()}else if(action==='master'){masterWidth=value;render()}
 else if(action==='drawer'){if(view==='editor'&&tab==='main'){masterOpen=value!=='closed';masterDocked=value==='docked';render()}}
 else if(action==='route'&&typeof value==='string'){location.hash=value}
 else if(action==='resolution'){document.documentElement.dataset.resolution=value}
 else if(action==='quick'){
  if(value==='threshold'){if(isConstructorView()){ctorRightOpen('settings')}else showModal('threshold')}else if(value==='settings'){if(isConstructorView()){ctorRightOpen('settings')}else setCardTab('settings')}else if(value==='publish'){if(isConstructorView()?constructorCanPublish():!isProgressiveView()||saveAuthorDraft(true))showModal('publish')}else if(value==='addQuestion'){if(isConstructorView()){ctorRightOpen('shop')}else if(isProgressiveView())addAuthorItem('question');else openWidgetEditor(null,view==='editor'&&tab==='main','single')}else if(value==='createVariant'){if(isConstructorView())constructorNewVariant();else if(isProgressiveView())addAuthorItem('variant');else showModal('variant')}else if(value==='bank'){if(isConstructorView()){ctorRightOpen('bank')}else showModal('bank')}else if(value==='widgets'){if(isConstructorView()){ctorRightOpen('shop')}else showModal('widgets')}else if(isConstructorView()&&['fonts','palette'].includes(value)){ctorRightOpen(value)}else if(isConstructorView()&&value==='addPage')showModal('constructorPage')
 }
});
closeCanvasTypeMenu=installTypeNavigation((type,opener)=>{
 if(opener.dataset.constructorAdd){const after=opener.dataset.insertAfter!==undefined?Number(opener.dataset.insertAfter):null;constructorAddQuestion(type,after);return}const q=getQ(opener.dataset.widgetId);if(q&&type!==q.type&&Object.hasOwn(TYPES,type))changeCanvasType(q,type);
},{
 frame:()=>taskHost,
 onOpen:opener=>{pop=null;renderPop();opener.closest('.question-widget')?.classList.add('is-type-menu-open')},
 onClose:opener=>opener.closest('.question-widget')?.classList.remove('is-type-menu-open')
});
render();
