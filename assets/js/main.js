(function(){
  var btn=document.getElementById('menuBtn'), nav=document.getElementById('nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      btn.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    nav.addEventListener('click',function(e){
      if(e.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}
    });
  }
  var f=document.getElementById('reqForm');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){return (f.elements[n].value||'').trim();};
      var msg=document.getElementById('formMsg');
      if(!v('name')||!v('phone')){msg.textContent='Please fill in your name and phone number.';return;}
      var lines=['Service request from '+v('name'),'Phone: '+v('phone')];
      if(v('email'))lines.push('Email: '+v('email'));
      if(v('where'))lines.push('Address/Town: '+v('where'));
      if(v('prop'))lines.push('Property: '+v('prop'));
      lines.push('Service: '+(v('service')||'Not sure / other'));
      if(v('details'))lines.push('Job details: '+v('details'));
      lines.push('Preferred day: '+(v('day')||'No preference'));
      lines.push('Preferred time: '+(v('time')||'Any time'));
      lines.push('Best way to reach me: '+v('contact'));
      var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
      window.location.href='sms:+18598051782'+(ios?'&':'?')+'body='+encodeURIComponent(lines.join('\n'));
      msg.textContent='Opening your messages app. If nothing opens, call 859-805-1782.';
    });
  }
})();
