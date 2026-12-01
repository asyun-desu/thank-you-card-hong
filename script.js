var s=document.getElementById('stage'),e=document.getElementById('env'),go=false;
function openIt(){if(go)return;go=true;s.classList.add('s1');
setTimeout(function(){s.classList.add('s2')},500);
setTimeout(function(){s.classList.add('s3')},1700);
setTimeout(function(){s.classList.add('open')},2900)}
e.addEventListener('click',openIt);
e.addEventListener('keydown',function(k){if(k.key==='Enter'||k.key===' '){k.preventDefault();openIt()}});
