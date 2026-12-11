(function(){
  var supported=['ru','en','es','pt-BR','fr','de','it'];
  function normalize(code){var base=String(code||'').toLowerCase().split(/[-_]/)[0];return base==='pt'?'pt-BR':(supported.indexOf(base)>=0?base:null);}
  var saved,query;try{saved=localStorage.getItem('starty_legal_lang');}catch(e){}
  try{query=normalize(new URLSearchParams(location.search).get('lang'));}catch(e){}
  var lang=query||normalize(saved);
  if(!lang){var preferred=navigator.languages||[navigator.language];for(var i=0;i<preferred.length&&!lang;i++)lang=normalize(preferred[i]);}
  lang=lang||'en';document.documentElement.dataset.lang=lang;document.documentElement.lang=lang;
  window.startyLegalLanguages=supported;
})();
