const dialog=document.querySelector('dialog'), content=dialog.querySelector('article');
const groups=['situacoes','perfis','servicos'];
function switchGroup(){
 const id=location.hash.slice(1);
 for(const group of groups){
  const active=group===(groups.includes(id)?id:groups[0]);
  document.querySelector('#lista-'+group).hidden=!active;
  const tab=document.querySelector('.tabs a[href="#'+group+'"]');
  if(active)tab.setAttribute('aria-current','true');else tab.removeAttribute('aria-current');
 }
}
switchGroup();addEventListener('hashchange',switchGroup);
const slides=[['capacidade','Ampliar a capacidade de entrega'],['foco','Preservar o foco'],['parceria','Desenvolver novas ofertas']];
let current=0;
document.querySelectorAll('figcaption button').forEach((button,i)=>button.onclick=()=>{
 current=(current+(i?1:2))%3;
 const [art,caption]=slides[current];
 document.querySelector('figure img').src='/ix-'+art+'.svg';
 document.querySelector('#caption').innerHTML='<b>0'+(current+1)+'</b>'+caption;
});
const stack=[],back=document.querySelector('#back');
function display(body){
 content.innerHTML=body;
 const title=content.querySelector('h1');
 if(title){const h=document.createElement('h2');h.textContent=title.textContent;title.replaceWith(h)}
 back.hidden=stack.length<2;
 dialog.setAttribute('aria-label',content.querySelector('h2').textContent);
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;document.querySelector('#close').focus({preventScroll:true});
}
let request=0;
document.addEventListener('click',async event=>{
 const a=event.target.closest('a');
 if(!a||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button||a.origin!==location.origin||!a.pathname.endsWith('.html')||!dialog.showModal)return;
 event.preventDefault();
 const ticket=++request;
 try{
  const r=await fetch(a.href);if(!r.ok)throw Error();
  const article=new DOMParser().parseFromString(await r.text(),'text/html').querySelector('article');
  if(ticket!==request)return;
  stack.push(article.innerHTML);display(article.innerHTML);
 }catch{if(ticket===request)location.assign(a.href)}
});
document.querySelector('#open').onclick=()=>{
 const menu='<h2>Menu</h2><div class="links">'+document.querySelector('nav').innerHTML+'<a href="/sobre.html">Sobre Ricardo Aldana</a></div>';
 stack.push(menu);display(menu);
};
back.onclick=()=>{stack.pop();display(stack.at(-1))};
document.querySelector('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()};
dialog.onclose=()=>{request++;stack.length=0};
