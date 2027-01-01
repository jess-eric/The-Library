// Offline inspection is independent of live capture and never writes to IndexedDB.
el('sample').onchange=async e=>{
 const input=e.target,file=input.files[0],out=el('sampleResult')
 if(!file)return
 try{
  const data=JSON.parse(await file.text())
  if(!Array.isArray(data?.messages)||!data.messages.length||!data.page_info)throw Error()
  const rows=data.messages.map(project),r=audit(rows,new Map())
  out.textContent=r.summary+'\n'+r.detail
 }catch{out.textContent='Choose a single saved messages page in JSON format.'}
 finally{input.value=''}
}
el('dismiss').onclick=()=>{el('sampleResult').textContent=''}
