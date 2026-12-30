const menu=document.querySelector('#menu'), nav=document.querySelector('#navigation');
function toggle(show){menu.setAttribute('aria-expanded',String(show));nav.classList.toggle('open',show)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const copy=document.getElementById('copy');
copy.onclick=async()=>{const f=document.querySelector('#feedback');try{await navigator.clipboard.writeText(copy.previousElementSibling.textContent);f.textContent='Email copied'}catch{const r=document.createRange();r.selectNodeContents(copy.previousElementSibling);const s=window.getSelection();s.removeAllRanges();s.addRange(r);f.textContent='Email selected for copying'}setTimeout(()=>f.textContent='',2800)};
document.querySelectorAll('[data-set]').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));document.querySelectorAll('[data-image]').forEach(im=>{im.src='field'+(Number(im.dataset.image)+Number(btn.dataset.set))+'.webp';im.alt=btn.textContent+' in '+im.nextElementSibling.textContent})});

const topicNav = document.querySelector('.project-tabs');
if (topicNav) {
  const links = Array.from(topicNav.querySelectorAll('a'));
  function showTopic() {
    const active = links.find(link => link.hash === location.hash) || links[0];
    for (const link of links) {
      const selected = link === active;
      document.getElementById(link.hash.slice(1)).hidden = !selected;
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', showTopic);
  showTopic();
}
