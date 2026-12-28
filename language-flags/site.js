'use strict';
const translations=JSON.parse(document.getElementById('translations').textContent);
const select=document.querySelector('select');
const current=Number(document.body.dataset.page);
const title=document.body.dataset.brand;
const links=Array.from(document.querySelectorAll('nav a'));
const prefix=current?'../':'./';
const locales=Object.keys(translations);
for(const code of locales){
 let name=code;
 try{name=new Intl.DisplayNames([code],{type:'language'}).of(code)}catch{}
 const option=new Option(name,code);
 option.lang=code;option.dir='auto';select.add(option);
}
function render(search){
 const raw=new URLSearchParams(search).get('lang');
 const code=Object.hasOwn(translations,raw)?raw:'en-US';
 const t=translations[code],suffix=code==='en-US'?'':'?lang='+code;
 document.documentElement.lang=select.value=code;
 document.documentElement.dir=['ar-SA','ur-PK','he'].includes(code)?'rtl':'ltr';
 document.title=title+' | '+t.heading;
 document.querySelector('meta[name=description]').content=t.lead;
 select.setAttribute('aria-label',t.language);
 document.querySelector('.brand').href=prefix+suffix;
 links.forEach((a,i)=>{
  a.textContent=[title,t.support,t.privacy][i];
  a.href=prefix+['','support/','privacy/'][i]+suffix;
 });
 for(const field of document.querySelectorAll('[data-field]')){
  const text=t[field.dataset.field];
  field.textContent=text;
  field.hidden=!text;
 }
}
select.onchange=()=>{
 const search=select.value==='en-US'?'':'?lang='+select.value;
 if(location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+search);
 render(search);
};
window.addEventListener('popstate',()=>render(location.search));
render(location.search);
