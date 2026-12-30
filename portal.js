const dialog=document.querySelector('dialog'), content=dialog.querySelector('article');
const groups=['perfis','servicos','situacoes'];
function switchGroup(){
 const id=location.hash.slice(1);
 for(const group of groups){
  const active=group===(groups.includes(id)?id:groups[0]);
  document.querySelector('#lista-'+group).hidden=!active;
  document.querySelectorAll('a[href="#'+group+'"]').forEach(tab=>{
   if(active)tab.setAttribute('aria-current','true');else tab.removeAttribute('aria-current');
  });
 }
}
switchGroup();
addEventListener('hashchange',switchGroup);
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 if(dialog.open)dialog.close();
 if(location.hash!==link.hash)history.pushState(null,'',link.hash);
 switchGroup();
 if(!link.closest('.tabs')){
  document.querySelector('.tabs a[aria-current]').focus({preventScroll:true});
  document.querySelector('.browse').scrollIntoView({block:'start'});
 }
});
const slides=[
 ['capacidade','Ampliando a capacidade de entrega',document.querySelector('#detail').textContent],
 ['foco','Preservando o foco','Quando você precisa se concentrar em ações estratégicas, eu atuo nas atividades complementares.'],
 ['parceria','Desenvolvendo novas ofertas','Juntos desenvolvemos inovações que permitem novas entregas, ampliando o seu repertório e portfólio.']
];
let current=0;
function moveSlide(delta){
 current=(current+delta+slides.length)%slides.length;
 const [art,caption,detail]=slides[current];
 document.querySelector('#detail').textContent=detail;
 document.querySelector('figure img').src='/ix-'+art+'.svg?v=2';
 document.querySelector('#caption').textContent=caption;
 document.querySelector('#step').textContent=String(current+1).padStart(2,'0');
 document.querySelector('#upcoming').textContent=slides[(current+1)%slides.length][1];
}
document.querySelector('#previous').onclick=()=>moveSlide(-1);
document.querySelector('#advance').onclick=()=>moveSlide(1);
document.querySelector('.controls').addEventListener('keydown',e=>{
 if(!e.altKey&&!e.metaKey&&!e.ctrlKey&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();
  moveSlide(e.key==='ArrowRight'?1:-1);
 }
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
 if(!a||['/producao-tecnica.html','/treinamentos-e-conteudos.html','/solucoes-digitais.html','/gestao-de-projetos.html','/aprendizagem.html','/desempenho.html'].includes(a.pathname)||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button||a.origin!==location.origin||!a.pathname.endsWith('.html')||!dialog.showModal)return;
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
 const menu='<h2>Menu</h2><div class="links">'+document.querySelector('nav').innerHTML+document.querySelector('.more').innerHTML+'<a href="/sobre.html">Sobre Ricardo Aldana</a></div>';
 stack.push(menu);display(menu);
};
back.onclick=()=>{stack.pop();display(stack.at(-1))};
document.querySelector('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()};
dialog.onclose=()=>{request++;stack.length=0};
