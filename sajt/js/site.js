(function(){
  var d=document; d.documentElement.classList.add('js');
  var b=d.querySelector('.menu-btn'), n=d.getElementById('huvudmeny');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
  var S=window.SITE||{};
  // Aptus-knappar
  d.querySelectorAll('[data-aptus]').forEach(function(a){
    if(S.aptus && S.aptus!=='APTUS_LANK'){a.href=S.aptus;a.removeAttribute('data-saknas');}
  });
  // Nyheter (startsida)
  var ul=d.getElementById('nyhetslista');
  if(ul&&window.NYHETER){
    ul.innerHTML='';
    window.NYHETER.slice(0,3).forEach(function(x){
      var m=/^\[SAKNAS/.test(x.rubrik||''),it=d.createElement('div');it.className='item';
      var dd=d.createElement('div');dd.className='d';
      if(x.datum){var t=d.createElement('time');t.setAttribute('datetime',x.datum);t.textContent=new Date(x.datum).toLocaleDateString('sv-SE',{day:'numeric',month:'short'});dd.appendChild(t);}
      else{dd.innerHTML='<span class="saknas">[datum]</span>';}
      var c=d.createElement('div'),h=d.createElement('div');h.className='t';
      var tx=d.createTextNode(x.rubrik||'');
      if(x.id&&!m){var a=d.createElement('a');a.href='nyhet.html?id='+encodeURIComponent(x.id);a.appendChild(tx);h.appendChild(a);}
      else if(m){var sp=d.createElement('span');sp.className='saknas';sp.appendChild(tx);h.appendChild(sp);}
      else h.appendChild(tx);
      c.appendChild(h);
      if(x.ingress){var p=d.createElement('p');p.textContent=x.ingress;c.appendChild(p);}
      it.appendChild(dd);it.appendChild(c);ul.appendChild(it);
    });
  }

  function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function datum(s,lang){return s?new Date(s+'T12:00:00').toLocaleDateString('sv-SE',lang):''}
  // Nyhetslista
  var nl=d.getElementById('alla-nyheter');
  if(nl&&window.NYHETER){
    window.NYHETER.forEach(function(x){
      var m=/^\[SAKNAS/.test(x.rubrik||''),it=el('div','item'),dd=el('div','d');
      if(x.datum){var t=el('time',null,datum(x.datum,{day:'numeric',month:'short',year:'numeric'}));t.setAttribute('datetime',x.datum);dd.appendChild(t)}else dd.innerHTML='<span class="saknas">[datum]</span>';
      var c=el('div'),h=el('div','t');
      if(x.id&&!m){var a=el('a',null,x.rubrik);a.href='nyhet.html?id='+encodeURIComponent(x.id);h.appendChild(a)}else h.appendChild(el('span',m?'saknas':null,x.rubrik));
      c.appendChild(h);if(x.ingress)c.appendChild(el('p',null,x.ingress));
      it.appendChild(dd);it.appendChild(c);nl.appendChild(it);
    });
  }
  // Enskild nyhet
  var na=d.getElementById('nyhet');
  if(na){
    var id=new URLSearchParams(location.search).get('id'),n=(window.NYHETER||[]).filter(function(x){return x.id&&x.id===id})[0];
    if(!n){na.innerHTML='';na.appendChild(el('h1',null,'Nyheten hittades inte'));na.appendChild(el('p',null,'Länken kan vara fel eller så har nyheten tagits bort.'));}
    else{
      d.title=n.rubrik+' – Brf Sågenvägen';na.innerHTML='';
      if(n.datum)na.appendChild(el('p','item-date',datum(n.datum,{day:'numeric',month:'long',year:'numeric'})));
      na.appendChild(el('h1',null,n.rubrik));
      if(n.ingress)na.appendChild(el('p','lede',n.ingress));
      (n.text||[]).forEach(function(t){na.appendChild(el('p',null,t))});
      if(n.bilaga&&n.bilaga.fil){var p=el('p'),a=el('a','btn',n.bilaga.namn||'Ladda ner bilaga');a.href=n.bilaga.fil;p.appendChild(a);na.appendChild(p)}
    }
  }
  // Felanmälan
  var fa=S.felanmalan||{};
  var fk=d.getElementById('fa-kontakt');
  if(fk){
    if(fa.visa===false){fk.remove();var ah=d.getElementById('fa-alt');if(ah)ah.hidden=false}
    else d.querySelectorAll('[data-fa]').forEach(function(e){
      var v=fa[e.getAttribute('data-fa')];
      if(v&&v!=='FRÅGA CARL'){e.className='';e.textContent=v;
        if(e.getAttribute('data-fa')==='epost'){var a=el('a',null,v);a.href='mailto:'+v;e.textContent='';e.appendChild(a)}
        if(/telefon|jour/.test(e.getAttribute('data-fa'))){var b=el('a',null,v);b.href='tel:'+v.replace(/[^+\d]/g,'');e.textContent='';e.appendChild(b)}}
    });
  }
  // Dokumentbank
  var dl=d.getElementById('dok-lista');
  if(dl&&window.DOKUMENT){
    var all=window.DOKUMENT,q=d.getElementById('dok-sok'),g=d.getElementById('dok-grupp'),y=d.getElementById('dok-ar'),cnt=d.getElementById('dok-antal');
    var grupper=(dl.getAttribute('data-grupper')||'Att vara medlem,Årsredovisningar,Stadgar,Övriga dokument,Nyhetsbrev').split(',');
    if(g)grupper.forEach(function(x){var o=el('option',null,x);o.value=x;g.appendChild(o)});
    var ar=[];all.forEach(function(x){if(x.ar&&grupper.indexOf(x.grupp)>-1&&ar.indexOf(x.ar)<0)ar.push(x.ar)});ar.sort(function(a,b){return b-a});
    if(y)ar.forEach(function(x){var o=el('option',null,x);o.value=x;y.appendChild(o)});
    function rita(){
      var t=((q&&q.value)||'').toLowerCase().trim(),gv=g?g.value:'',yv=y?y.value:'',n=0;dl.innerHTML='';
      grupper.forEach(function(gr){
        if(gv&&gv!==gr)return;
        var rader=all.filter(function(x){return x.grupp===gr&&(!yv||String(x.ar)===yv)&&(!t||(x.titel||'').toLowerCase().indexOf(t)>-1)});
        if(!rader.length)return;
        var sec=el('section','blk'),h=el('h2',null,gr);sec.appendChild(h);var ul=el('ul','dok');
        rader.forEach(function(x){n++;var li=el('li'),m=/^\[SAKNAS/.test(x.titel);
          var tt=el('span','dt');
          if(x.fil&&!m){var a=el('a',null,x.titel);a.href=x.fil;tt.appendChild(a)}else tt.appendChild(el('span',m?'saknas':null,x.titel));
          li.appendChild(tt);if(x.ar)li.appendChild(el('span','dy',x.ar));
          if(!x.fil&&!m)li.appendChild(el('span','saknas','[SAKNAS: fil]'));
          ul.appendChild(li)});
        sec.appendChild(ul);dl.appendChild(sec);
      });
      if(cnt)cnt.textContent=n+(n===1?' dokument':' dokument')+(t||gv||yv?' matchar ditt val':' visas');
      if(!n)dl.appendChild(el('p',null,'Inga dokument matchar. Prova färre sökord eller välj "Alla".'));
    }
    [q,g,y].forEach(function(e){if(e)e.addEventListener('input',rita)});
    var rb=d.getElementById('dok-rensa');if(rb&&q)rb.addEventListener('click',function(){q.value='';g.value='';y.value='';rita();q.focus()});
    rita();
  }

  // Mjuk infädning (bara om webbläsaren stödjer det och användaren inte vill ha mindre rörelse)
  var rv=d.querySelectorAll('.rv');
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(rv.length){
    if(still||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('in')})}
    else{
      var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.05});
      rv.forEach(function(e){io.observe(e)});
      setTimeout(function(){rv.forEach(function(e){e.classList.add('in')})},4000); // säkerhetsnät
    }
  }
  // Siffror som räknas upp när de kommer i bild. Slutvärdet står redan i HTML, så utan JavaScript syns rätt siffra.
  var tal=d.querySelectorAll('[data-count],[data-count-sedan]');
  tal.forEach(function(e){
    var s=e.getAttribute('data-count-sedan');
    if(s){e.setAttribute('data-count',String(new Date().getFullYear()-parseInt(s,10)));e.textContent=e.getAttribute('data-count')}
  });
  if(tal.length&&!still&&'IntersectionObserver' in window){
    var kor=function(e){
      var mal=parseInt(e.getAttribute('data-count'),10),t0=null,ms=1400;
      if(isNaN(mal))return;
      var steg=function(t){
        if(t0===null)t0=t;
        var p=Math.min((t-t0)/ms,1),v=1-Math.pow(1-p,3);
        e.textContent=String(Math.round(mal*v));
        if(p<1)requestAnimationFrame(steg);else e.textContent=String(mal);
      };
      e.textContent='0';requestAnimationFrame(steg);
    };
    var io2=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){kor(en.target);io2.unobserve(en.target)}})},{threshold:.6});
    tal.forEach(function(e){io2.observe(e)});
  }
  // Orienteringsplan: klicka på en rad i teckenförklaringen för att lysa upp platsen
  var plan=d.getElementById('plan'),lg=d.getElementById('planlegend');var ph=d.getElementById('planhint');if(ph&&plan&&lg)ph.hidden=false;
  if(plan&&lg){
    var btns=[];
    lg.querySelectorAll('li[data-k]').forEach(function(li){
      var b=d.createElement('button');b.type='button';b.className='lg';b.setAttribute('aria-pressed','false');b.setAttribute('data-k',li.getAttribute('data-k'));
      while(li.firstChild)b.appendChild(li.firstChild);li.appendChild(b);btns.push(b);
      b.addEventListener('click',function(){
        var on=b.getAttribute('aria-pressed')!=='true';
        btns.forEach(function(x){x.setAttribute('aria-pressed','false')});
        plan.querySelectorAll('.hl').forEach(function(x){x.classList.remove('hl')});
        plan.classList.toggle('dim',on);
        if(on){b.setAttribute('aria-pressed','true');plan.querySelectorAll('[data-k~="'+b.getAttribute('data-k')+'"]').forEach(function(x){x.classList.add('hl')})}
      });
    });
  }
})();
