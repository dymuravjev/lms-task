/* Original synthetic artwork for the public demo. No photos or source screenshot content. */
(()=>{
'use strict';
const toImage=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
const avatar=(seed,female=false)=>{
 const bg=['#e5e8e7','#f0eee9','#eee6e4','#e6e9e8','#e4e9ef','#fbf5ec'][seed%6],skin=['#dbac8c','#a76e50','#e6bfa5','#c99578','#edc8ae'][seed%5],hair=['#553e31','#9b6e48','#302821','#c09c6d','#6d6b66'][seed%5],shirt=['#505d48','#928677','#394c64','#a67581','#e7e6df','#313a43'][seed%6];
 return toImage('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="5" fill="'+bg+'"/>'+(female?'<path d="M7 22V12c0-7 5-10 10-10s10 4 10 11v13Z" fill="'+hair+'"/>':'')+'<path d="M1 32v-2c2-6 9-8 12-9h6c4 1 11 3 12 9v2" fill="'+shirt+'"/><path d="M12 19h8v5l-4 3-4-3Z" fill="'+skin+'"/><ellipse cx="16" cy="12.8" rx="7.6" ry="9" fill="'+skin+'"/><path d="M8.5 13C6 5 11 2 16 2c7 0 9 4 8 10l-2-4-4 1-5-3-3 6Z" fill="'+hair+'"/><path d="M12 13h.6m6.7 0h.6" stroke="#43392f" stroke-linecap="round" stroke-width="1.2"/><path d="M14 18q2 1 4 0" stroke="#9d6557" stroke-width=".7" fill="none"/>'+(seed%7===3?'<g stroke="#575757" fill="none" stroke-width=".7"><rect x="9.4" y="11.4" width="5.8" height="3.5" rx="1.2"/><rect x="17" y="11.4" width="5.8" height="3.5" rx="1.2"/><path d="M15 12.8h2"/></g>':'')+'</svg>');
};
const makeBook=(style,lang)=>{
 const base=['#164a83','#fbf5e9','#252525'][style],accent=['#ffdb55','#223c74','#cfa45c'][style],title=style===0?['English','Grammar','in Use']:style===1?(lang?['SELF','INSTRUCTOR','OF ENGLISH']:['САМОУЧИТЕЛЬ','АНГЛИЙСКОГО','ЯЗЫКА']):['ПРАВИЛА','АНГЛИЙСКОГО','ЯЗЫКА'];
 return toImage('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 100"><rect width="70" height="100" rx="5" fill="'+base+'"/><path d="M5 0v100" stroke="#888" opacity=".5"/>'+(style===1?'<rect x="5" y="12" width="65" height="23" fill="#274c82"/><path d="M5 12l65 23M5 35l65-23" stroke="#fff" stroke-width="5"/><path d="M5 12l65 23M5 35l65-23" stroke="#cc343d" stroke-width="2"/><path d="M38 12v23M5 23h65" stroke="#fff" stroke-width="7"/><path d="M38 12v23M5 23h65" stroke="#cc343d" stroke-width="3"/>':style===2?'<circle cx="36" cy="17" r="9" fill="#dc9b48"/><path d="M29 15l7 11 7-11-7-7z" fill="#f5d786"/>':'<path d="M43 0h27v25z" fill="#f5d65b"/>')+title.map((t,i)=>'<text x="38" y="'+(style===0?30+i*12:47+i*11)+'" font-family="Arial,sans-serif" font-weight="bold" font-size="'+(style===0?10:7.4)+'" text-anchor="middle" fill="'+accent+'">'+t+'</text>').join('')+'<path d="M13 73h48m-48 4h37m-37 4h44" stroke="'+accent+'" opacity=".55" stroke-width=".9"/><text x="38" y="94" font-size="5" font-family="Arial" text-anchor="middle" fill="'+accent+'">Учебное пособие</text></svg>');
};
const names=['mur','anna','olga','maria','artem','pavel','irina','abram','fedor','ustin','simon','kart','svir','abram-large','kuznetsov','vasil','petrova','smirnov','ivanov','sokolov','nikolaeva','morozov','smirnov-d','sidorov','profile'];
const women=new Set(['anna','olga','maria','irina','abram','abram-large','kart','svir','vasil','petrova','nikolaeva']);
const obj={};names.forEach((k,i)=>obj[k]=avatar(k==='abram-large'?7:i,women.has(k)));for(let i=0;i<6;i++)obj['book'+i]=makeBook(i%3,i>=3);
window.RegistryAssets=obj;
})();
