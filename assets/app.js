(function(){
  var list=document.getElementById('list'); if(!list) return;
  var items=[].slice.call(list.querySelectorAll('.item'));
  var q=document.getElementById('q'), count=document.getElementById('count'), empty=document.getElementById('empty');
  var t='all', c='all';
  function apply(){
    var s=(q.value||'').trim().toLowerCase(), n=0;
    items.forEach(function(el){
      var ok=(t==='all'||el.dataset.town===t)&&(c==='all'||el.dataset.cat===c)&&(!s||s.split(/\s+/).every(function(w){return el.dataset.text.indexOf(w)>-1}));
      el.hidden=!ok; if(ok) n++;
    });
    count.textContent='Showing '+n+' place'+(n===1?'':'s'); empty.hidden=n>0;
  }
  function wire(id,key,set){
    document.getElementById(id).addEventListener('click',function(ev){
      var b=ev.target.closest('button'); if(!b) return;
      [].forEach.call(this.querySelectorAll('button'),function(x){x.classList.remove('on')});
      b.classList.add('on'); set(b.dataset[key]); apply();
    });
  }
  wire('tchips','t',function(v){t=v}); wire('cchips','c',function(v){c=v});
  q.addEventListener('input',apply);
  // deep links like /?town=albany&type=beaches
  var p=new URLSearchParams(location.search);
  if(p.get('q')) q.value=p.get('q');
  apply();
})();
