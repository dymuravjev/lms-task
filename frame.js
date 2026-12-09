'use strict';
const frame=document.getElementById('stage'),holder=document.getElementById('stage-holder');
const scenarioToggle = document.getElementById('toggle-scenarios');
const devices = {
 auto: {label: 'Adaptiv'},
 monitor: {w: 1600, h: 900, label: '1600 × 900'},
 laptop: {w: 1024, h: 768, label: '1024 × 768'},
};
let device='auto',state={screen:location.hash==='#closed'?'registrySchool':'questions',fill:'typical',role:'admin'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cardFills = [
 ['first', 'Пусто/первый вход'],
 ['oneQuestion', '1 вопрос'],
 ['twoQuestions', '2 вопроса'],
 ['twoQuestionVariants', '2 вопроса, 2 варианта'],
 ['typical', 'Типовое представление'],
 ['max', 'Макс. заполнение'],
];
const registryFills = [
 ['typical', 'Типовое представление'],
 ['first', 'Пустое'],
 ['max', 'Макс. заполненное представление'],
];
const registryEntries=[['home','Главная LMS'],['registrySchool','Школа'],['registryLearn','Учусь'],['registryStats','Статистика'],['registryCatalog','Каталог']];
const cardEntries=[['questions','Вопросы'],['comparison','Сравнение вариантов'],['editor','Конструктор варианта'],['answers','Ответы'],['statistics','Аналитика'],['chat','Переписка'],['settings','Настройки задания']];
const scenario=(kind,id,title,selected)=>`<button type="button" class="df-radio ${selected?'is-on':''}" role="radio" aria-checked="${selected}" data-${kind}="${esc(id)}"><span class="df-radio__box"></span><span class="df-radio__text">${esc(title)}</span></button>`;
function update() {
 const inRegistry = state.screen.startsWith('registry');
 const fills = inRegistry ? registryFills : cardFills;
 document.querySelector('#entry-heading').hidden = inRegistry;
 document.querySelector('#entry-options').hidden = inRegistry;
 document.querySelector('#fill-options').innerHTML = fills
  .map(([id, label]) => scenario('fill', id, label, state.fill === id)).join('');

 const entries = inRegistry || state.screen === 'home' ? registryEntries : cardEntries;
 document.querySelector('#entry-options').innerHTML = entries
  .map(([id, label]) => scenario('entry', id, label, state.screen === id)).join('');

 const context = document.querySelector('#context-options');
 if (inRegistry) {
  const roles = [['admin','Администратор'],['teacher','Преподаватель'],['expert','Проверяющий эксперт'],['student','Ученик']];
  context.innerHTML = '<div class="df-group">Роли</div><div class="df-options" role="radiogroup" aria-label="Роли">'
   + roles.map(([id, label]) => scenario('role', id, label, state.role === id)).join('') + '</div>';
 } else if (state.screen === 'editor') {
  const drawers = [['closed','Мастер скрыт'],['open','Мастер раскрыт'],['docked','Мастер встроен']];
  context.innerHTML = '<div class="df-group">Содержание</div><div class="df-options" role="radiogroup" aria-label="Состояние мастера">'
   + drawers.map(([id, label]) => scenario('drawer', id, label, state.drawer === id)).join('') + '</div>';
 } else {
  context.replaceChildren();
 }
}
function signal(type,value){frame.contentWindow?.postMessage({type:'lms-control',action:type,value},location.origin)}
function fit() {
 const layout = document.querySelector('.approval-layout');
 const styles = getComputedStyle(document.body);
 const side = parseFloat(styles.getPropertyValue('--approval-side')) || 300;
 const gap = parseFloat(styles.getPropertyValue('--approval-gap')) || 10;
 const overlay = innerWidth <= 1200;
 const hidden = document.body.classList.contains('scenarios-hidden');
 document.body.classList.toggle('scenarios-overlay', overlay);

 const available = Math.max(1, innerWidth - (overlay || hidden ? 0 : side + gap));
 const preset = devices[device];
 const width = preset.w ?? available;
 const height = preset.h ?? innerHeight;
 const scale = device === 'auto' ? 1 : Math.min(1, available / width, innerHeight / height);
 frame.style.width = width + 'px';
 frame.style.height = height + 'px';
 frame.style.transform = scale === 1 ? 'none' : `scale(${scale})`;
 holder.style.width = width * scale + 'px';
 holder.style.height = height * scale + 'px';
 layout.style.gridTemplateColumns = overlay || hidden ? 'minmax(0,1fr)' : `minmax(0,1fr) ${side}px`;

 document.querySelector('#resolution').textContent = preset.label;
 document.querySelectorAll('.df-device').forEach(button => {
  const selected = button.dataset.device === device;
  button.classList.toggle('is-on', selected);
  button.setAttribute('aria-pressed', String(selected));
 });
 const expanded = overlay ? document.body.classList.contains('scenarios-open') : !hidden;
 const toggleLabel = expanded ? 'Скрыть вспомогательную область' : 'Показать вспомогательную область';
 scenarioToggle.setAttribute('aria-expanded', String(expanded));
 scenarioToggle.setAttribute('aria-label', toggleLabel);
 scenarioToggle.title = toggleLabel;
}
scenarioToggle.addEventListener('click', () => {
 const panelState = innerWidth <= 1200 ? 'scenarios-open' : 'scenarios-hidden';
 document.body.classList.toggle(panelState);
 fit();
});
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.type!=='lms-demo-state')return;state=e.data.state;update();if(e.data.route&&location.hash!==e.data.route)history.replaceState(null,'',e.data.route);});
document.querySelector('.approval-panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.device){device=b.dataset.device;fit();signal('resolution',device);}else if(b.dataset.fill)signal('fill',b.dataset.fill);else if(b.dataset.entry)signal('entry',b.dataset.entry);else if(b.dataset.role)signal('role',b.dataset.role);else if(b.dataset.drawer)signal('drawer',b.dataset.drawer);});
frame.addEventListener('load',()=>{signal('resolution',device)});
window.addEventListener('hashchange',()=>signal('route',location.hash));
const initialHash=location.hash;if(initialHash){const sceneUrl=new URL(frame.getAttribute('src'),location.href);sceneUrl.hash=initialHash;frame.src=sceneUrl.href;}
window.addEventListener('resize',fit);fit();update();
