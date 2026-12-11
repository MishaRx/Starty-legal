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
  });
})();
