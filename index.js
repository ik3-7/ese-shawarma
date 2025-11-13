

  // Mobile nav toggle
  const ham=document.getElementById('ham');
  const ul=document.querySelector('nav ul');
  ham.addEventListener('click',()=>{
    ul.style.display = ul.style.display==='flex'?'none':'flex';
  });
   