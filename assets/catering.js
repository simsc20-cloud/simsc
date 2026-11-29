const form=document.querySelector('#request'),out=document.querySelector('#out');
form.addEventListener('input',()=>{out.hidden=true});
form.addEventListener('submit',event=>{
 event.preventDefault();const d=new FormData(form);
 const items=[['날짜','day'],['인원','people'],['장소','place'],['제공 방식','service'],['모임','event'],['총예산','budget'],['메뉴 및 요청','menu']];
 const message=['봉암재 케이터링 문의드립니다.',...items.filter(([,key])=>d.get(key)).map(([label,key])=>label+' : '+d.get(key)+(key==='people'?'명':''))].join('\n');
 document.querySelector('#result').textContent=message;
 document.querySelector('#sms').href='sms:01086216649?body='+encodeURIComponent(message);
 out.hidden=false;out.scrollIntoView({block:'nearest'});
});
