'use strict';
const picker=document.querySelector('select'),nav=[...document.querySelectorAll('nav a')];
const page=Number(document.body.dataset.page),base=page?'../':'./';
const paths=['','support/','privacy/'];
const nameOf=code=>{try{return new Intl.DisplayNames([code],{type:'language'}).of(code)}catch{return code}};
for(const code of Object.keys(copy)){
 const o=new Option(nameOf(code)+' — '+code,code);
 o.dir=copy[code].dir;picker.add(o);
}
function render(){
 const param=new URLSearchParams(location.search).get('lang');
 const lang=Object.hasOwn(copy,param)?param:'en-US';
 const x=copy[lang],suffix=lang==='en-US'?'':'?lang='+lang;
 const root=document.documentElement;
 root.lang=lang;root.dir=x.dir;picker.value=lang;
 picker.setAttribute('aria-label',x.nav[3]);
 document.querySelector('.brand').href=base+suffix;
 for(const [i,a] of nav.entries()){
  a.href=base+paths[i]+suffix;
  a.textContent=x.nav[i];
 }
 const [tag,title,intro,...rows]=x.views[page];
 document.title=brand+' | '+title;
 document.querySelector('article strong').textContent=tag;
 document.querySelector('h1').textContent=title;
 document.querySelector('article p').textContent=intro;
 const list=document.querySelector('#rows');
 list.replaceChildren();
 for(const [label,value,mail] of rows){
  const section=document.createElement('section'),h=document.createElement('h2'),p=document.createElement('p');
  h.textContent=label;p.textContent=value;
  if(mail){
   const a=document.createElement('a');
   a.href=contact;a.dir='ltr';a.textContent=contact.slice(7).split('?')[0];
   p.append(document.createElement('br'),a);
  }
  section.append(h,p);list.append(section);
 }
 document.querySelector('footer a').textContent=x.nav[page===1?2:1];
 document.querySelector('footer a').href=nav[page===1?2:1].href;
}
picker.onchange=()=>{
 const u=new URL(location.href);
 u.search=picker.value==='en-US'?'':'?lang='+picker.value;
 history.replaceState(null,'',u);render();
};
addEventListener('popstate',render);render();
