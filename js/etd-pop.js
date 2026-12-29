/* Liten popup om sammenslåingen med ETD. Vises én gang per besøk, etter at feltet øverst er rullet forbi. */
(function(){
  var K='etd-pop',topp=document.querySelector('.etd-nytt'),en=document.documentElement.lang.slice(0,2)==='en',t;
  try{if(sessionStorage.getItem(K))return;}catch(e){}
  if(!topp)return;
  function lukk(){var p=document.querySelector('.etd-pop');if(p)p.remove();document.removeEventListener('keydown',esc);}
  function esc(e){if(e.key==='Escape')lukk();}
  function vis(){
    if(topp.getBoundingClientRect().bottom>0)return;
    clearInterval(t);try{sessionStorage.setItem(K,'1');}catch(e){}
    var p=document.createElement('div');p.className='etd-pop';p.setAttribute('role','dialog');p.setAttribute('aria-label',en?'We are now ETD Consulting':'Vi er nå ETD Consulting');p.setAttribute('data-nosnippet','');
    p.innerHTML='<button type="button" aria-label="'+(en?'Close':'Lukk')+'">&times;</button><p class="etd-pop-navn">'+(en?'We are now ETD&nbsp;Consulting':'Vi er nå ETD&nbsp;Consulting')+'</p><p>'+(en?'Read more about what we offer on our new website.':'Les mer om hva vi tilbyr på den nye nettsiden vår.')+'</p><a class="etd-knapp"></a>';
    var a=p.querySelector('a');a.href=topp.href;a.textContent=topp.querySelector('.etd-knapp').textContent;
    p.querySelector('button').addEventListener('click',lukk);document.addEventListener('keydown',esc);document.body.appendChild(p);
  }
  t=setInterval(vis,700);
})();
