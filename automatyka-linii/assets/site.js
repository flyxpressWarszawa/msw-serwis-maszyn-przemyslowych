
  const toggle=document.querySelector('.menu-toggle'); const nav=document.querySelector('.nav');
  toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);toggle.textContent=open?'×':'☰';});
  document.querySelectorAll('.intake-form').forEach(form=>form.addEventListener('submit',e=>{
    e.preventDefault(); const data=new FormData(form);
    const message=['MSW — zgłoszenie serwisu automatyki','Firma / imię: '+(data.get('name')||''),'Lokalizacja: '+(data.get('place')||''),'Maszyna i model: '+(data.get('machine')||''),'Kod alarmu: '+(data.get('alarm')||'brak'),'Opis: '+(data.get('description')||'')].join('\n');
    window.open('https://wa.me/48570933114?text='+encodeURIComponent(message),'_blank','noopener');
  }));
  const search=document.getElementById('service-search');
  search?.addEventListener('input',()=>{const q=search.value.toLocaleLowerCase('pl').trim();let visible=0;document.querySelectorAll('.service-card').forEach(card=>{const show=card.textContent.toLocaleLowerCase('pl').includes(q);card.hidden=!show;if(show)visible++});document.querySelector('.empty-search').hidden=visible>0;});
