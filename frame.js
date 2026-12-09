'use strict';
const frame=document.getElementById('stage'),holder=document.getElementById('stage-holder');
const devices={auto:{label:'Резиновый интерфейс'},monitor:{w:1600,h:900,label:'1600×900 · монитор'},laptop:{w:1024,h:768,label:'1024x768  ноутбук (4:3)'}};
let device='auto';
let scenariosVisible;
let state={screen:'registrySchool',fill:'typical',master:'normal'};
const scenarioToggle=document.getElementById('toggle-scenarios');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FILL_LABELS={first:'Первый вход',typical:'Типовая',max:'Максимальная',emptySearch:'Пустой результат поиска',emptyFilter:'Пустой результат фильтра',emptySection:'Пустой раздел'};
const registryEntries=[['home','Главная LMS'],['registrySchool','Школа'],['registryLearn','Учусь'],['registryStats','Статистика'],['registryCatalog','Каталог']];
const cardEntries=[['registryCatalog','К каталогу шаблонов'],['questions','Вопросы'],['comparison','Сравнение вариантов'],['editor','Конструктор варианта'],['answers','Ответы'],['statistics','Аналитика'],['chat','Переписка'],['settings','Настройки задания']];
const scenario=(kind,id,title,selected)=>`<button type="button" class="df-radio ${selected?'is-on':''}" role="radio" aria-checked="${selected}" data-${kind}="${esc(id)}"><span class="df-radio__box"></span><span class="df-radio__text">${esc(title)}</span></button>`;
function fills(){if(state.screen.startsWith('registry'))return ['first','typical','max'];switch(state.screen){case 'home':return ['typical'];case 'questions':return ['first','typical','max','emptySearch','emptyFilter'];case 'comparison':return ['first','typical','max','emptySearch','emptyFilter'];case 'editor':return ['first','typical','max','emptySection'];case 'chat':case 'answers':case 'statistics':return ['first','typical','max'];default:return ['typical']}}
function update(){
 const inRegistry=state.screen.startsWith('registry');const names=inRegistry?{...FILL_LABELS,first:'Пустое',typical:'Типовое представление',max:'Макс. заполнение'}:FILL_LABELS;
 document.body.classList.add('registry-frame');fit();
 document.querySelector('#entry-heading').hidden=inRegistry;document.querySelector('#entry-options').hidden=inRegistry;
 document.querySelector('#fill-options').innerHTML=fills().map(v=>scenario('fill',v,names[v],v===state.fill)).join('');
 const entries=inRegistry||state.screen==='home'?registryEntries:cardEntries;
 document.querySelector('#entry-options').innerHTML=entries.map(([v,l])=>scenario('entry',v,l,state.screen===v)).join('');
 const masterGroup=['questions','comparison'].includes(state.screen)&&(!state.progressive||state.progressiveStructure); const editor=state.screen==='editor';
 document.querySelector('#context-options').innerHTML=inRegistry?'<div class="df-group">Роли</div><div class="df-options" role="radiogroup" aria-label="Роли">'+[['admin','Администратор'],['teacher','Преподаватель'],['expert','Проверяющий эксперт'],['student','Ученик']].map(([v,l])=>scenario('role',v,l,state.role===v)).join('')+'</div>':masterGroup?'<div class="df-group">Ширина Master / Detail</div><div class="df-options" role="radiogroup" aria-label="Ширина Master / Detail">'+[['normal','Типовая'],['wide','Мин. ширина Detail'],['narrow','Мин. ширина Master']].map(([v,l])=>scenario('master',v,l,(state.master||'normal')===v)).join('')+'</div>':editor?'<div class="df-group">Содержание</div><div class="df-options" role="radiogroup" aria-label="Состояние мастера">'+[['closed','Мастер скрыт'],['open','Мастер раскрыт'],['docked','Мастер встроен']].map(([v,l])=>scenario('drawer',v,l,state.drawer===v)).join('')+'</div>':'';
 let actions=state.screen==='home'||inRegistry?[]:state.screen==='editor'?[['addQuestion','Добавить вопрос'],['bank','Из банка'],['widgets','Добавить виджет'],['threshold','Порог сдачи'],['publish','Публикация']]:[['threshold','Порог сдачи'],['settings','Настройки задания'],['addQuestion','Добавить вопрос'],['createVariant','Создать вариант'],['publish','Публикация']];
 document.querySelector('#action-heading').hidden=!actions.length;document.querySelector('#action-options').hidden=!actions.length;document.querySelector('#action-options').innerHTML=actions.map(([v,l])=>`<button class="action-button" data-quick="${v}">${l}</button>`).join('')||'<span style="padding:5px 6px;color:var(--text-label_text-color)">Выберите точку входа</span>';
}
function signal(type,value){frame.contentWindow?.postMessage({type:'lms-control',action:type,value},location.origin)}
function fit(){
 const layout=document.querySelector('.approval-layout'),cs=getComputedStyle(document.body);
 const side=parseFloat(cs.getPropertyValue('--approval-side'))||300;
 const gap=parseFloat(cs.getPropertyValue('--approval-gap'))||10;
 const overlay=innerWidth<=1200;
 const visible=scenariosVisible??!overlay;
 const docked=visible&&!overlay;
 document.body.classList.toggle('scenarios-hidden',!visible);
 document.body.classList.toggle('scenarios-overlay',overlay);
 document.body.classList.toggle('scenarios-open',visible&&overlay);
 let available=innerWidth;
 if(docked) available-=side+gap;
 else if(!visible){
  // Keep the stage's own right-hand toolbar clear of the fixed panel toggle.
  available=Math.max(1,scenarioToggle.getBoundingClientRect().left-8);
 }
 let w=available,h=innerHeight,scale=1;
 if(device!=='auto'){
  const preset=devices[device];
  w=preset.w;
  h=preset.h;
  scale=Math.min(1,available/w,innerHeight/h);
 }
 frame.style.width=w+'px';
 frame.style.height=h+'px';
 frame.style.transform=scale===1?'none':`scale(${scale})`;
 holder.style.width=(w*scale)+'px';
 holder.style.height=(h*scale)+'px';
 layout.style.gridTemplateColumns=docked?`minmax(0,1fr) ${side}px`:'minmax(0,1fr)';
 document.querySelector('#resolution').textContent=device==='auto'?`${Math.round(w)}×${h} · резиновый`:devices[device].label;
 document.querySelectorAll('.df-device').forEach(button=>{
  const selected=button.dataset.device===device;
  button.classList.toggle('is-on',selected);
  button.setAttribute('aria-pressed',String(selected));
 });
 scenarioToggle.setAttribute('aria-expanded',String(visible));
}
scenarioToggle.addEventListener('click',()=>{
 scenariosVisible=scenarioToggle.getAttribute('aria-expanded')!=='true';
 fit();
});
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.type!=='lms-demo-state')return;state=e.data.state;update();if(e.data.route&&location.hash!==e.data.route)history.replaceState(null,'',e.data.route);});
document.querySelector('.approval-panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.device){device=b.dataset.device;fit();signal('resolution',device);}else if(b.dataset.fill)signal('fill',b.dataset.fill);else if(b.dataset.entry)signal('entry',b.dataset.entry);else if(b.dataset.role)signal('role',b.dataset.role);else if(b.dataset.master)signal('master',b.dataset.master);else if(b.dataset.drawer)signal('drawer',b.dataset.drawer);else if(b.dataset.quick)signal('quick',b.dataset.quick);});
frame.addEventListener('load',()=>{signal('resolution',device)});
window.addEventListener('hashchange',()=>signal('route',location.hash));
const initialHash=location.hash;if(initialHash){const sceneUrl=new URL(frame.getAttribute('src'),location.href);sceneUrl.hash=initialHash;frame.src=sceneUrl.href;}
window.addEventListener('resize',fit);fit();update();
