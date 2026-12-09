/* Alternative card panels. UI-kit shop/right-sidebar/switch provide the component styling. */
export const FONT_ROLES=[
 ['h1','Заголовок 1',40,600,'heading'],['h2','Заголовок 2',28,400,'heading'],['h3','Заголовок 3',28,400,'heading'],['h4','Заголовок 4',28,400,'heading'],
 ['question','Вопрос',20,600,'text'],['answer','Ответ',16,400,'text'],['body','Основной текст',16,400,'text'],['caption','Дополнительный текст',14,400,'text']
];
export const COLOR_ROLES=[
 ['accent','Акцентный','Кнопки и основные действия'],['secondary','Дополнительный','Рамка и маркеры виджета'],['heading','Заголовки','Заголовки страниц и блоков'],
 ['text','Текст','Вопросы и основной текст'],['surface','Поверхности','Карточка и поля'],['link','Ссылки','Текстовые действия'],['label','Метки','Описание и второстепенная информация'],['page','Фон страницы','Рабочее поле']
];
export const COLOR_DEFAULTS={
 light:{accent:'#0085ee',secondary:'#7b62f8',heading:'#434b67',text:'#000000',surface:'#ffffff',link:'#2562aa',label:'#8991a9',page:'#d9d9d9'},
 dark:{accent:'#2699f4',secondary:'#ac99ff',heading:'#e0e6fb',text:'#f4f5f8',surface:'#262d38',link:'#90bdff',label:'#adb7cb',page:'#1e242e'}
};
export const FONT_CHOICES=['Inter','Arial','Georgia','system-ui'];
export const SETTINGS_DEFAULTS={width:900,padX:0,padY:40,passMode:'points',passPercent:0,progress:false,availability:'assigned',issuance:'same',attempts:1,timeMinutes:0,dueDays:0,allowLate:false,notify:false,showResult:true,showScore:true,showAnswers:false,completion:'stay',cover:true};
const safeNumber=(v,min,max,fallback)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):fallback;
const safeColor=(v,fallback)=>/^#[0-9a-f]{6}$/i.test(String(v))?String(v).toLowerCase():fallback;
const safeFont=(v)=>FONT_CHOICES.includes(v)?v:'Inter';
export function designDefaults(){return {settings:{...SETTINGS_DEFAULTS},theme:'light',palette:{light:{...COLOR_DEFAULTS.light},dark:{...COLOR_DEFAULTS.dark}},fonts:{heading:'Inter',text:'Inter',roles:Object.fromEntries(FONT_ROLES.map(([key,,size,weight])=>[key,{size,weight}]))}}}
export function constructorDesign(data){
 const base=designDefaults(),old=data.constructorDesign||{};base.settings={...base.settings,...old.settings};base.settings.width=safeNumber(base.settings.width,320,1200,900);base.settings.padX=safeNumber(base.settings.padX,0,120,0);base.settings.padY=safeNumber(base.settings.padY,0,100,40);
 base.theme=old.theme==='dark'?'dark':'light';
 for(const theme of ['light','dark'])for(const key of Object.keys(COLOR_DEFAULTS[theme]))base.palette[theme][key]=safeColor(old.palette?.[theme]?.[key],COLOR_DEFAULTS[theme][key]);
 base.fonts.heading=safeFont(old.fonts?.heading);base.fonts.text=safeFont(old.fonts?.text);
 for(const [key,,size,weight] of FONT_ROLES){const f=old.fonts?.roles?.[key];base.fonts.roles[key]={size:safeNumber(f?.size,10,72,size),weight:[400,500,600,700].includes(Number(f?.weight))?Number(f.weight):weight}}
 if(data.constructorCover===false&&!old.settings)base.settings.cover=false;
 return base;
}
export function constructorStyleVars(data){
 const d=constructorDesign(data),s=d.settings,p=d.palette[d.theme],f=d.fonts;
 const css=Object.entries(p).map(([k,v])=>'--ctor-'+k+':'+v);
 css.push('--ctor-width:'+s.width+'px','--ctor-pad-x:'+s.padX+'px','--ctor-pad-y:'+s.padY+'px','--ctor-heading-font:'+f.heading+',Inter,sans-serif','--ctor-text-font:'+f.text+',Inter,sans-serif');
 for(const [key,v] of Object.entries(f.roles))css.push('--ctor-'+key+'-size:'+v.size+'px','--ctor-'+key+'-weight:'+v.weight);
 return css.join(';');
}
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el=(label,control)=>'<div class="ctor-setting-row"><span class="ctor-setting-label">'+e(label)+'</span><div class="ctor-setting-control">'+control+'</div></div>';
const opt=(items,value)=>items.map(([v,l])=>'<option value="'+e(v)+'" '+(String(v)===String(value)?'selected':'')+'>'+e(l)+'</option>').join('');
const sel=(key,items,value,kind='setting',label='')=>'<select data-ctor-'+kind+'="'+e(key)+'" aria-label="'+e(label||key)+'">'+opt(items,value)+'</select>';
const num=(key,value,min,max,kind='setting',label='')=>'<input type="number" min="'+min+'" max="'+max+'" data-ctor-'+kind+'="'+e(key)+'" aria-label="'+e(label||key)+'" value="'+e(value)+'">';
const unit=(control,text)=>'<span class="ctor-unit">'+control+'<small>'+e(text)+'</small></span>';
const sw=(key,label,value)=>el(label,'<label class="switch switch--size-m"><input class="switch__input" type="checkbox" role="switch" data-ctor-setting="'+key+'" aria-label="'+e(label)+'" '+(value?'checked':'')+'><span class="switch__button"></span></label>');
const section=(title,rows)=>'<section class="ctor-setting-group"><h4>'+e(title)+'</h4>'+rows+'</section>';
const themeToggle=d=>'<div class="ctor-theme-toggle" role="group" aria-label="Тема содержимого"><button data-action="constructorTheme" data-id="light" aria-pressed="'+(d.theme==='light')+'">☼ Светлая</button><button data-action="constructorTheme" data-id="dark" aria-pressed="'+(d.theme==='dark')+'">☾ Тёмная</button></div>';
const panelHeader=(title,extra,ui)=>'<header class="rsb__head"><div class="rsb__title"><h3 class="rsb__name">'+e(title)+'</h3>'+extra+'</div><div class="rsb__tools">'+ui.ib('x','constructorClosePanel','Закрыть панель')+'</div></header>';
const wrap=(content,title,extra,ui)=>'<aside class="rsb__panel is-open ctor-side-panel" aria-label="'+e(title)+'">'+panelHeader(title,extra,ui)+'<div class="ctor-panel-scroll">'+content+'</div></aside>';
const shopWidget=(id,text,icon,act='constructorShopQuestion')=>'<button type="button" class="shop__widget shop__widget--medium" data-action="'+act+'" data-id="'+e(id)+'" title="'+e(text)+'"><span class="shop__widget-icon">'+icon+'</span><span class="shop__widget-name">'+e(text)+'</span></button>';
const shopGroup=(title,items)=>'<section class="shop__section"><h4 class="shop__section-title">'+e(title)+'</h4><div class="shop__grid shop__grid--medium">'+items.join('')+'</div></section>';
function shop(data,ui){
 const glyph=code=>'&#x'+code+';';
 const small=(id,name,icon,action)=>'<button class="shop__widget shop__widget--small" data-action="'+action+'" data-id="'+id+'" title="'+e(name)+'" aria-label="'+e(name)+'"><span class="shop__widget-icon">'+icon+'</span><span class="shop__widget-name">'+e(name)+'</span></button>';
 const q=(id,label,icon)=>shopWidget(id,label,icon);
 const basic=(id,label,icon)=>shopWidget(id,label,icon,'constructorExtraAdd');
 const list=[q('single','Один ответ',ui.widgetTypeIcon('single')),q('multi','Несколько ответов',ui.widgetTypeIcon('multi')),q('text','Текстовый ответ','<span class="ctor-shop-sample">АБ</span>'),q('number','Числовой ответ','<span class="ctor-shop-sample">123</span>'),q('essay','Развернутый ответ',glyph('ec12')),q('file','Загрузка файла',glyph('ec31')),q('boolean','Верно / Неверно',glyph('eab0')),q('image-choice','Выбор изображения',glyph('e6c9'))];
 return '<aside class="rsb__panel rsb__panel--bare is-open ctor-side-panel ctor-shop-panel" aria-label="Магазин виджетов"><section class="shop"><div class="shop__head">'+panelHeader('Виджеты','',ui)+'</div><div class="shop__body"><div class="shop__list"><div class="shop__grid shop__grid--small">'+small('page','Добавить страницу',ui.ico('doc'),'constructorPageDialog')+small('variant','Добавить вариант',ui.ico('layers'),'constructorNewVariant')+small('welcome','Приветствие',ui.ico('flag'),'constructorSpecialPage')+small('result','Итоговая',ui.ico('check'),'constructorSpecialPage')+'</div>'+shopGroup('Вопросы',list)+shopGroup('Базовые',[
 basic('heading','Заголовок','H₁'),basic('text','Текст',glyph('eac9')),basic('image','Изображение',glyph('e6c9')),basic('video','Видео',ui.ico('video')),basic('divider','Разделитель','—'),basic('button','Кнопка',ui.ico('link'))
 ])+shopGroup('Расширенные',[basic('instruction','Инструкция',ui.ico('doc')),basic('materials','Материалы',ui.ico('db'))])+'</div></div></section></aside>';
}
function settings(data,d,ui){
 const s=d.settings,p=s.passMode==='percent',passValue=p?s.passPercent:data.threshold;
 const widths=[['900','Широкая'],['700','Средняя'],['540','Узкая'],['custom','Своя']];
 const widthPreset=[900,700,540].includes(Number(s.width))?String(s.width):'custom';
 return wrap(
 section('Содержимое',
 el('Ширина контента','<div class="ctor-inline">'+sel('widthPreset',widths,widthPreset,'setting','Ширина контента')+unit(num('width',s.width,320,1200,'setting','Ширина, px'),'px')+'</div>')+
 el('Отступы','<div class="ctor-inline">'+unit(num('padX',s.padX,0,120,'setting','Горизонтальный отступ'),'↔')+unit(num('padY',s.padY,0,100,'setting','Вертикальный интервал'),'↕')+'</div>')+sw('cover','Показывать обложку',s.cover))+
 section('Прохождение',
 el('Доступность',sel('availability',[['assigned','По назначению'],['network','Всем в сети'],['link','По ссылке']],s.availability,'setting','Доступность'))+
 el('Максимальный балл',unit(num('max',data.max,1,10000,'setting','Максимальный балл'),'балл.'))+
 el('Порог прохождения','<div class="ctor-inline">'+num('passValue',passValue,0,p?100:data.max,'setting','Порог прохождения')+sel('passMode',[['points','баллы'],['percent','%']],s.passMode,'setting','Единица порога')+'</div>')+
 el('Выдача вариантов',sel('issuance',[['same','Один для всех'],['random','Случайный'],['assigned','Назначить вручную']],s.issuance,'setting','Выдача вариантов'))+
 el('Количество попыток',unit(num('attempts',s.attempts,0,99,'setting','Количество попыток'),'0 = ∞'))+
 el('Время попытки',unit(num('timeMinutes',s.timeMinutes,0,1440,'setting','Время попытки'),'мин'))+
 el('Срок выполнения',unit(num('dueDays',s.dueDays,0,365,'setting','Срок выполнения'),'дней'))+
 sw('allowLate','Разрешить просрочку',s.allowLate)+sw('progress','Показать прогресс',s.progress)+sw('notify','Уведомлять об ответах',s.notify))+
 section('Завершение',sw('showResult','Показать результат',s.showResult)+sw('showScore','Показать баллы',s.showScore)+sw('showAnswers','Показать ответы',s.showAnswers)+el('При завершении',sel('completion',[['stay','Остаться на странице'],['close','Закрыть задание']],s.completion,'setting','При завершении'))) +
 '<p class="ctor-panel-note">Настройки сохраняются в шаблоне прототипа. Выдача, ограничения попыток и сроков моделируются без сервера.</p>',
 'Настройки','',ui);
}
const panelCommands=(kind,d,ui)=>'<div class="ctor-design-commands">'+ui.ib('restore','constructorPanelReset','Вернуть настройки по умолчанию','',kind)+ui.ib('save','constructorPanelSave','Сохранить '+(kind==='fonts'?'стили':'палитру'))+themeToggle(d)+'</div>';
function fonts(d,ui,expanded){
 const f=d.fonts,items=FONT_CHOICES.map(x=>[x,x]);
 const cards=FONT_ROLES.map(([key,label,,,group])=>{
  const x=f.roles[key],font=group==='heading'?f.heading:f.text;
  return '<div class="ctor-style-card"><button type="button" class="ctor-style-preview" data-action="constructorExpandFont" data-id="'+key+'" aria-expanded="'+(expanded===key)+'"><span style="font-family:'+e(font)+';font-size:'+x.size+'px;font-weight:'+x.weight+';color:'+(group==='heading'?d.palette[d.theme].heading:d.palette[d.theme].text)+';background:'+d.palette[d.theme].surface+'">'+e(label)+'</span><small>'+e(font)+' '+x.size+'px</small></button>'+(expanded===key?'<div class="ctor-style-edit">'+el('Размер',unit(num(key+'.size',x.size,10,72,'font','Размер '+label),'px'))+el('Насыщенность',sel(key+'.weight',[[400,'Обычный'],[500,'Средний'],[600,'Полужирный'],[700,'Жирный']],x.weight,'font','Насыщенность '+label))+'</div>':'')+'</div>';
 }).join('');
 return wrap(panelCommands('fonts',d,ui)+'<div class="ctor-font-family"><label>Заголовки'+sel('heading',items,f.heading,'font','Шрифт заголовков')+'</label><label>Текст'+sel('text',items,f.text,'font','Шрифт текста')+'</label></div><div class="ctor-panel-label">Стили текста</div>'+cards,'Шрифты','<span class="ctor-preset">Базовые</span>',ui);
}
function palette(d,ui,expanded){
 const p=d.palette[d.theme],tokens={accent:'--ctor-accent',secondary:'--border-info_border-color',heading:'--ctor-heading',text:'--text-text-color',surface:'--background-background-color',link:'--text-link_text-color',label:'--text-label_text-color',page:'--ctor-page'};
 const rows=COLOR_ROLES.map(([key,label,desc])=>'<div class="ctor-color-entry"><button type="button" class="ctor-color-row" data-action="constructorExpandColor" data-id="'+key+'" aria-expanded="'+(expanded===key)+'"><span class="ctor-color-swatch" style="background:'+p[key]+'"></span><span>'+e(label)+'</span>'+ui.ico('chevron')+'</button>'+(expanded===key?'<div class="ctor-color-edit"><span class="ctor-panel-note">'+e(desc)+'<br><code>'+e(tokens[key])+'</code></span><div class="ctor-inline"><input type="color" data-ctor-color="'+key+'" aria-label="Цвет '+e(label)+'" value="'+p[key]+'"><input type="text" data-ctor-color="'+key+'" aria-label="HEX '+e(label)+'" value="'+p[key]+'" pattern="#[0-9a-fA-F]{6}" maxlength="7"></div></div>':'')+'</div>');
 return wrap(panelCommands('palette',d,ui)+rows.slice(0,7).join('')+'<div class="ctor-panel-label">Другие элементы</div>'+rows[7],'Палитра','<span class="ctor-preset">Классическая</span>',ui);
}
function bank(data,ui,section){
 const existing=new Set(section?.questions||[]);
 return wrap('<div class="ctor-bank-list">'+(data.questions.length?data.questions.map(q=>'<button class="ctor-bank-row" data-action="constructorBankQuestion" data-id="'+q.id+'" '+(existing.has(q.id)?'disabled':'')+'>'+ui.widgetTypeIcon(q.type)+'<span>'+e(q.title||'Вопрос')+'</span><small>'+q.points+'</small></button>').join(''):'<p class="ctor-panel-note">В банке пока нет вопросов.</p>')+'</div>','Банк вопросов','',ui);
}
function constructorLayers(data,ui,section){
 const qs=(section?.questions||[]).map(id=>data.questions.find(q=>q.id===id)).filter(Boolean),extras=section?.extras||[];
 const layer=(id,kind,label,icon,active=false)=>'<button class="rsb__layer '+(active?'is-active':'')+'" data-action="constructorSelectLayer" data-kind="'+e(kind)+'" data-id="'+e(id)+'" aria-pressed="'+active+'"><span class="rsb__arrow rsb__arrow--empty" aria-hidden="true"></span><span class="rsb__row-icon">'+icon+'</span><span class="rsb__row-name">'+e(label)+'</span></button>';
 const rows=qs.map(q=>layer(q.id,'question',q.title||'Вопрос',ui.widgetTypeIcon(q.type),q.id===ui.activeWidgetId)).concat(extras.map((w,i)=>layer(w.id||'legacy-'+i,'extra',w.title||EXTRA_LABELS[w.type]||'Виджет',ui.ico('doc'))));
 return wrap('<div class="rsb__content">'+(rows.length?rows.join(''):'<p class="ctor-panel-note">На странице пока нет виджетов.</p>')+'</div>','Слои','',ui);
}

export function renderConstructorPanel(panel,data,ui,section,expandedFont,expandedColor){
 const d=constructorDesign(data);
 if(panel==='shop')return shop(data,ui);
 if(panel==='settings')return settings(data,d,ui);
 if(panel==='fonts')return fonts(d,ui,expandedFont);
 if(panel==='palette')return palette(d,ui,expandedColor);
 if(panel==='bank')return bank(data,ui,section);
 if(panel==='layers')return constructorLayers(data,ui,section);
 return '';
}
export const EXTRA_LABELS={heading:'Заголовок',text:'Текст',image:'Изображение',video:'Видео',divider:'Разделитель',button:'Кнопка',instruction:'Инструкция',materials:'Материалы',doc:'Материалы'};
export const safeMediaUrl=(url,allowData=false)=>{if(allowData&&/^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(url||''))return url;try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
export function renderConstructorExtra(w,preview,ui){
 const id=e(w.id),type=w.type||'text',label=EXTRA_LABELS[type]||'Виджет',title=w.title||'',value=w.text||'',url=safeMediaUrl(w.url,type==='image');
 const input=(key,val,placeholder)=>'<input class="ctor-extra-input" data-ctor-extra="'+id+'" data-ctor-field="'+key+'" value="'+e(val)+'" placeholder="'+e(placeholder)+'" aria-label="'+e(placeholder)+'">';
 const area=(key,val,placeholder)=>'<textarea class="ctor-extra-input" data-ctor-extra="'+id+'" data-ctor-field="'+key+'" placeholder="'+e(placeholder)+'" aria-label="'+e(placeholder)+'" rows="2">'+e(val)+'</textarea>';
 let content='';
 if(type==='divider')content='<hr class="ctor-divider">';
 else if(type==='heading'){const level=['h1','h2','h3','h4'].includes(w.level)?w.level:'h2';content=preview?'<'+level+'>'+e(title||'Заголовок')+'</'+level+'>':'<div class="ctor-extra-heading"><select aria-label="Стиль заголовка" data-ctor-extra="'+id+'" data-ctor-field="level">'+opt([['h1','Заголовок 1'],['h2','Заголовок 2'],['h3','Заголовок 3'],['h4','Заголовок 4']],level)+'</select><input class="ctor-extra-title ctor-role-'+level+'" data-ctor-extra="'+id+'" data-ctor-field="title" aria-label="Заголовок" placeholder="Заголовок" value="'+e(title)+'"></div>';}
 else if(type==='image')content=(url?'<img src="'+e(url)+'" class="ctor-media" alt="'+e(title)+'">':'<div class="ctor-media-placeholder">'+ui.ico('image')+' Изображение</div>')+(preview?'':input('url',w.url?.startsWith('data:')?'':w.url||'','Ссылка на изображение')+'<label class="ctor-file-select">Загрузить изображение<input type="file" data-ctor-extra="'+id+'" data-ctor-field="imageFile" accept="image/png,image/jpeg,image/webp,image/gif"></label>');
 else if(type==='video')content=(url?'<video class="ctor-media" controls preload="metadata" src="'+e(url)+'"></video>':'<div class="ctor-media-placeholder">'+ui.ico('video')+' Видео</div>')+(preview?'':input('url',w.url||'','Ссылка на видеофайл'));
 else if(type==='button')content='<button type="button" class="ctor-content-button" '+(preview?'data-action="ctorExtraLink" data-id="'+id+'"':'disabled')+'>'+e(title||'Кнопка')+'</button>'+(preview?'':input('title',title,'Текст кнопки')+input('url',w.url||'','Ссылка'));
 else if(type==='materials'||type==='doc')content='<div class="ctor-materials">'+ui.ico('doc')+'<span>'+e(title||'Материалы')+'</span></div>'+(preview?(url?'<a href="'+e(url)+'" target="_blank" rel="noopener">Открыть материал</a>':''):input('title',title,'Название материала')+input('url',w.url||'','Ссылка на материал'));
 else content=(type==='instruction'?'<strong>Инструкция</strong>':'')+(preview?'<p>'+e(value||title)+'</p>':area('text',value,'Введите текст'));
 return '<div class="ctor-extra ctor-extra-'+e(type)+'">'+(!preview?'<div class="ctor-extra-tools"><span>'+e(label)+'</span>'+ui.ib('trash','constructorExtraDelete','Удалить виджет','',w.id)+'</div>':'')+content+'</div>';
}
