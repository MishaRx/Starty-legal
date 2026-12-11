(function(){
  function apply(lang){
    if(window.startyLegalLanguages.indexOf(lang)<0)return;
    document.documentElement.dataset.lang=lang;document.documentElement.lang=lang;
    var select=document.getElementById('legal-language');if(select)select.value=lang;
    var labels={ru:'Язык',en:'Language',es:'Idioma','pt-BR':'Idioma',fr:'Langue',de:'Sprache',it:'Lingua'};
    if(select)select.setAttribute('aria-label',labels[lang]);
    var title=document.querySelector('h1 .lang-'+lang);if(title)document.title=title.textContent+' — Starty';
    document.querySelectorAll('a[href]').forEach(function(a){var href=a.getAttribute('href');if(!/^[\w-]+\.html(?:[?#]|$)/.test(href))return;var url=new URL(href,location.href);url.searchParams.set('lang',lang);a.setAttribute('href',url.pathname.split('/').pop()+url.search+url.hash);});
  }
  document.addEventListener('DOMContentLoaded',function(){
    apply(document.documentElement.dataset.lang||'en');
    var select=document.getElementById('legal-language');if(!select)return;
    select.addEventListener('change',function(){var lang=select.value;apply(lang);try{localStorage.setItem('starty_legal_lang',lang);}catch(e){}
      try{var url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);}catch(e){}
    });
    // Keep the native select as a no-script fallback and a single source of value.
    var wrapper=select.parentElement;
    var trigger=document.createElement('button');trigger.type='button';trigger.id='legal-language-button';
    trigger.className='language-trigger';trigger.setAttribute('aria-haspopup','menu');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls','legal-language-menu');
    trigger.innerHTML='<svg class="language-globe" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></svg><span class="language-current"></span><svg class="language-chevron" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m5 7 5 5 5-5"/></svg>';
    var menu=document.createElement('div');menu.id='legal-language-menu';menu.className='language-menu';menu.setAttribute('role','menu');menu.setAttribute('aria-labelledby',trigger.id);menu.hidden=true;
    var items=[];
    Array.from(select.options).forEach(function(option){
      var item=document.createElement('button');item.type='button';item.className='language-option';item.setAttribute('role','menuitemradio');item.tabIndex=-1;item.dataset.lang=option.value;item.lang=option.value;
      var label=document.createElement('span');label.textContent=option.text;item.appendChild(label);
      item.insertAdjacentHTML('beforeend','<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>');
      item.addEventListener('click',function(){select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));sync();close(true);});menu.appendChild(item);items.push(item);
    });
    function sync(){
      trigger.querySelector('.language-current').textContent=select.options[select.selectedIndex].text;
      trigger.setAttribute('aria-label',select.getAttribute('aria-label')+': '+select.options[select.selectedIndex].text);
      items.forEach(function(item){item.setAttribute('aria-checked',String(item.dataset.lang===select.value));});
    }
    function position(){
      var r=trigger.getBoundingClientRect(),margin=12,width=Math.min(232,innerWidth-2*margin);
      menu.style.width=width+'px';menu.style.maxHeight=Math.max(80,innerHeight-2*margin)+'px';
      var height=menu.offsetHeight,below=innerHeight-r.bottom-8-margin,above=r.top-8-margin;
      var upwards=below<height&&above>below;
      menu.style.maxHeight=Math.max(80,upwards?above:below)+'px';height=menu.offsetHeight;
      menu.style.left=Math.max(margin,Math.min(r.right-width,innerWidth-width-margin))+'px';
      menu.style.top=Math.max(margin,upwards?r.top-height-8:r.bottom+8)+'px';
      menu.style.transformOrigin=upwards?'bottom right':'top right';
    }
    function open(){sync();menu.hidden=false;position();trigger.setAttribute('aria-expanded','true');items[select.selectedIndex].focus({preventScroll:true});}
    function close(restore){menu.hidden=true;trigger.setAttribute('aria-expanded','false');if(restore)trigger.focus({preventScroll:true});}
    trigger.addEventListener('click',function(){if(menu.hidden)open();else close(true);});
    trigger.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open();}});
    var typed='',typedTimer;
    menu.addEventListener('keydown',function(e){
      var at=items.indexOf(document.activeElement),next;
      if(e.key==='Escape'){e.preventDefault();close(true);return;}
      if(e.key==='Tab'){close(true);return;}
      if(e.key==='ArrowDown')next=(at+1)%items.length;
      if(e.key==='ArrowUp')next=(at+items.length-1)%items.length;
      if(e.key==='Home')next=0;if(e.key==='End')next=items.length-1;
      if(next!==undefined){e.preventDefault();items[next].focus();return;}
      if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key!==' '){
        typed+=e.key.toLocaleLowerCase();clearTimeout(typedTimer);typedTimer=setTimeout(function(){typed='';},650);
        var match=items.find(function(item){return item.textContent.toLocaleLowerCase().startsWith(typed);});if(match){e.preventDefault();match.focus();}
      }
    });
    document.addEventListener('pointerdown',function(e){if(!menu.hidden&&!menu.contains(e.target)&&!trigger.contains(e.target))close(false);});
    document.addEventListener('focusin',function(e){if(!menu.hidden&&!menu.contains(e.target)&&!trigger.contains(e.target))close(false);});
    window.addEventListener('resize',function(){if(!menu.hidden)position();});
    window.addEventListener('scroll',function(e){if(!menu.hidden&&!menu.contains(e.target))position();},true);
    select.addEventListener('change',sync);select.hidden=true;wrapper.classList.add('language-picker');wrapper.appendChild(trigger);document.body.appendChild(menu);sync();
  });
})();
