/* Synthetic demo assets: generated photorealistic portraits of fictional people; original book illustrations. No source screenshot content. */
(()=>{
'use strict';
const toImage=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
const makeBook=(style,lang)=>{
 const base=['#164a83','#fbf5e9','#252525'][style],accent=['#ffdb55','#223c74','#cfa45c'][style],title=style===0?['English','Grammar','in Use']:style===1?(lang?['SELF','INSTRUCTOR','OF ENGLISH']:['САМОУЧИТЕЛЬ','АНГЛИЙСКОГО','ЯЗЫКА']):['ПРАВИЛА','АНГЛИЙСКОГО','ЯЗЫКА'];
 return toImage('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 100"><rect width="70" height="100" rx="5" fill="'+base+'"/><path d="M5 0v100" stroke="#888" opacity=".5"/>'+(style===1?'<rect x="5" y="12" width="65" height="23" fill="#274c82"/><path d="M5 12l65 23M5 35l65-23" stroke="#fff" stroke-width="5"/><path d="M5 12l65 23M5 35l65-23" stroke="#cc343d" stroke-width="2"/><path d="M38 12v23M5 23h65" stroke="#fff" stroke-width="7"/><path d="M38 12v23M5 23h65" stroke="#cc343d" stroke-width="3"/>':style===2?'<circle cx="36" cy="17" r="9" fill="#dc9b48"/><path d="M29 15l7 11 7-11-7-7z" fill="#f5d786"/>':'<path d="M43 0h27v25z" fill="#f5d65b"/>')+title.map((t,i)=>'<text x="38" y="'+(style===0?30+i*12:47+i*11)+'" font-family="Arial,sans-serif" font-weight="bold" font-size="'+(style===0?10:7.4)+'" text-anchor="middle" fill="'+accent+'">'+t+'</text>').join('')+'<path d="M13 73h48m-48 4h37m-37 4h44" stroke="'+accent+'" opacity=".55" stroke-width=".9"/><text x="38" y="94" font-size="5" font-family="Arial" text-anchor="middle" fill="'+accent+'">Учебное пособие</text></svg>');
};
const names=['mur','anna','olga','maria','artem','pavel','irina','abram','fedor','ustin','simon','kart','svir','abram-large','kuznetsov','vasil','petrova','smirnov','ivanov','sokolov','nikolaeva','morozov','smirnov-d','sidorov','profile'];
const obj={};names.forEach(k=>obj[k]='assets/avatars/'+(k==='abram-large'?'abram':k)+'.webp?v=1.25.2');for(let i=0;i<6;i++)obj['book'+i]=makeBook(i%3,i>=3);
window.RegistryAssets=obj;
})();
