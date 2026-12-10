'use strict';
const frame=document.getElementById('stage'),holder=document.getElementById('stage-holder');
const scenarioToggle = document.getElementById('toggle-scenarios');
const devices={auto:{label:'Резиновый интерфейс'},monitor:{w:1600,h:900,label:'1600×900 · монитор'},laptop:{w:1024,h:768,label:'1024×768 · ноутбук (4:3)'}};
const registryView = new URLSearchParams(location.search).get('view') === 'registry';
let device = 'auto';
let state = registryView ? {screen: 'registrySchool', fill: 'typical', role: 'admin'} : {screen: 'questions', fill: 'first'};
let route = location.hash;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FILL_LABELS={first:'Первый вход',typical:'Типовая',max:'Максимальная',emptySearch:'Пустой результат поиска',emptyFilter:'Пустой результат фильтра',emptySection:'Пустой раздел'};
const surveyFills = {
 first: 'Пусто / первый вход',
 oneQuestion: '1 вопрос',
 twoQuestions: '2 вопроса',
 twoVariants: '2 вопроса, 2 варианта',
 typical: 'Типовое представление',
 max: 'Макс. заполнение',
};
const scenario=(kind,id,title,selected)=>`<button type="button" class="df-radio ${selected?'is-on':''}" role="radio" aria-checked="${selected}" data-${kind}="${esc(id)}"><span class="df-radio__box"></span><span class="df-radio__text">${esc(title)}</span></button>`;
function fills(){if(state.screen.startsWith('registry'))return ['typical','first','max'];switch(state.screen){case 'home':return ['typical'];case 'questions':return ['first','typical','max','emptySearch','emptyFilter'];case 'comparison':return ['first','typical','max','emptySearch','emptyFilter'];case 'editor':return ['first','typical','max','emptySection'];case 'chat':case 'answers':case 'statistics':return ['first','typical','max'];default:return ['typical']}}
function update(){
 const closed = !registryView && route === '#closed';
 const inRegistry = registryView && state.screen.startsWith('registry');
 const names = inRegistry ? {...FILL_LABELS, first:'Пустое', typical:'Типовое представление', max:'Макс. заполненное представление'} : registryView ? FILL_LABELS : surveyFills;
 const fillOptions = registryView ? fills() : Object.keys(surveyFills);
 document.querySelector('.df-card--scen').hidden = closed;
 document.querySelector('#fill-options').innerHTML = closed ? '' : fillOptions.map(v => scenario('fill', v, names[v], v === state.fill)).join('');
 const masterGroup=registryView&&['questions','comparison'].includes(state.screen)&&(!state.progressive||state.progressiveStructure); const editor=registryView&&state.screen==='editor';
 document.querySelector('#context-options').innerHTML=inRegistry?'<div class="df-group">Роли</div><div class="df-options" role="radiogroup" aria-label="Роли">'+[['admin','Администратор'],['teacher','Преподаватель'],['expert','Проверяющий эксперт'],['student','Ученик']].map(([v,l])=>scenario('role',v,l,state.role===v)).join('')+'</div>':masterGroup?'<div class="df-group">Ширина Master / Detail</div><div class="df-options" role="radiogroup" aria-label="Ширина Master / Detail">'+[['normal','Типовая'],['wide','Мин. ширина Detail'],['narrow','Мин. ширина Master']].map(([v,l])=>scenario('master',v,l,(state.master||'normal')===v)).join('')+'</div>':editor?'<div class="df-group">Содержание</div><div class="df-options" role="radiogroup" aria-label="Состояние мастера">'+[['closed','Мастер скрыт'],['open','Мастер раскрыт'],['docked','Мастер встроен']].map(([v,l])=>scenario('drawer',v,l,state.drawer===v)).join('')+'</div>':'';
 const actions=closed?[]:!registryView?[['widgets','Магазин виджетов'],['settings','Настройки задания'],['fonts','Шрифты'],['palette','Палитра'],['addPage','Добавить страницу'],['createVariant','Создать вариант'],['publish','Публикация']]:state.screen==='home'||inRegistry?[]:state.screen==='editor'?[['addQuestion','Добавить вопрос'],['bank','Из банка'],['widgets','Добавить виджет'],['threshold','Порог сдачи'],['publish','Публикация']]:[['threshold','Порог сдачи'],['settings','Настройки задания'],['addQuestion','Добавить вопрос'],['createVariant','Создать вариант'],['publish','Публикация']];
 document.querySelector('#action-heading').hidden=!actions.length;document.querySelector('#action-options').hidden=!actions.length;document.querySelector('#action-options').innerHTML=actions.map(([v,l])=>`<button class="action-button" data-quick="${v}">${l}</button>`).join('');
}
function signal(type,value){frame.contentWindow?.postMessage({type:'lms-control',action:type,value},location.origin)}
function fit(){const layout=document.querySelector('.approval-layout'),cs=getComputedStyle(document.body),side=parseFloat(cs.getPropertyValue('--approval-side'))||300,gap=parseFloat(cs.getPropertyValue('--approval-gap'))||10,overlay=innerWidth<=1200,hidden=document.body.classList.contains('scenarios-hidden');document.body.classList.toggle('scenarios-overlay',overlay);const available=Math.max(1,innerWidth-(overlay||hidden?0:side+gap));let w=available,h=innerHeight,scale=1;if(device!=='auto'){const d=devices[device];w=d.w;h=d.h;scale=Math.min(1,available/w,innerHeight/h)}frame.style.width=w+'px';frame.style.height=h+'px';frame.style.transform=scale===1?'none':`scale(${scale})`;holder.style.width=(w*scale)+'px';holder.style.height=(h*scale)+'px';layout.style.gridTemplateColumns=overlay||hidden?'minmax(0,1fr)':`minmax(0,1fr) ${side}px`;layout.style.height='100%';document.querySelector('#resolution').textContent=device==='auto'?`${Math.round(w)}×${h} · резиновый`:devices[device].label;document.querySelectorAll('.df-device').forEach(b=>{const on=b.dataset.device===device;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on))});updateScenarioToggle(overlay ? document.body.classList.contains('scenarios-open') : !hidden);}
function updateScenarioToggle(open) {
 const label = open ? 'Скрыть вспомогательную область' : 'Открыть вспомогательную область';
 scenarioToggle.setAttribute('aria-expanded', String(open));
 scenarioToggle.setAttribute('aria-label', label);
 scenarioToggle.title = label;
}
scenarioToggle.addEventListener('click',()=>{if(innerWidth<=1200)document.body.classList.toggle('scenarios-open');else document.body.classList.toggle('scenarios-hidden');fit()});
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.type!=='lms-demo-state')return;state=e.data.state;route=e.data.route;update();if(route&&location.hash!==route)history.replaceState(null,'',route);});
document.querySelector('.approval-panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.device){device=b.dataset.device;fit();signal('resolution',device);}else if(b.dataset.fill)signal('fill',b.dataset.fill);else if(b.dataset.role)signal('role',b.dataset.role);else if(b.dataset.master)signal('master',b.dataset.master);else if(b.dataset.drawer)signal('drawer',b.dataset.drawer);else if(b.dataset.quick)signal('quick',b.dataset.quick);});
frame.addEventListener('load',()=>{signal('resolution',device)});
window.addEventListener('hashchange',()=>signal('route',location.hash));
const sceneUrl = new URL('demo.html?v=contents-plus-1&verify=0000747c', location.href);
if (registryView) sceneUrl.searchParams.set('view', 'registry');
sceneUrl.hash = route;
frame.src = sceneUrl.href;
window.addEventListener('resize',fit);fit();update();
