(function(){var n=document.querySelector('.topnav'),b=n&&n.querySelector('.tn-burger');if(!b)return;
function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu');}
b.addEventListener('click',function(){set(!n.classList.contains('open'));});
n.querySelectorAll('.tn-links a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus();}});})();
