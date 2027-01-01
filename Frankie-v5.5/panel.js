const el=id=>document.getElementById(id), info=el('info'),save=el('save'),review=el('review')
let active,result
const uuid=/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i
function clearAll(note){
 active=null;el('audit').textContent='';el('counts').textContent='';showPaths();result=null;review.textContent='';save.disabled=true;info.textContent=note;controls()
}
const disk=el('disk'), resume=el('resume'),start=el('start'),forget=el('forget')
let db,stored,writing=0,failed=false
function controls(){
 start.disabled=!!(active||writing||stored||!db)
 resume.disabled=!!(active||writing||!stored||!db)
 forget.disabled=!!(active||writing||!db)
 el('stop').disabled=!active
}
function describe(){
 disk.textContent=stored?'Saved locally • '+stored.pages.length+' pages • '+stored.alt.messages.size+' version IDs • '+new Date(stored.time).toLocaleString()+' • Paste the same chat address to resume. Pause before deleting.':'No saved capture.'
 controls()
}
controls()
const opening=indexedDB.open('Frankie55',1)
opening.onupgradeneeded=()=>opening.result.createObjectStore('capture')
function unavailable(){db=null;disk.textContent='Cannot open checkpoint storage. Check Chrome storage and reopen this panel.';controls()}
opening.onerror=unavailable
opening.onsuccess=()=>{
 const conn=opening.result,tx=conn.transaction('capture'),req=tx.objectStore('capture').get('slot')
 tx.onabort=unavailable
 tx.oncomplete=()=>{db=conn;stored=req.result;describe()}
}
function write(value){
 writing++;controls()
 disk.textContent=value?'Saving '+value.pages.length+' pages locally…':'Deleting…'
 function finish(ok){
 writing--
 if(ok){stored=value;failed=false}else failed=true
 if(!writing){
 describe()
 if(failed)disk.textContent='Storage error. Keep panel open. Last confirmed save • '+(stored?.pages.length||0)+' pages.'
 }
 }
 try{
 const tx=db.transaction('capture','readwrite',{durability:'strict'})
 const os=tx.objectStore('capture')
 if(value)os.put(value,'slot');else os.delete('slot')
 tx.onabort=()=>finish(false)
 tx.oncomplete=()=>finish(true)
 }catch{finish(false)}
}
function checkpoint(s,keys){
 if(!keys.size||(keys.size<=s.saved && s.savedGroups===s.alt.paths.size && !failed))return
 s.saved=keys.size;s.savedGroups=s.alt.paths.size
 write({alt:s.alt,id:s.id,time:Date.now(),pages:Array.from(keys,k=>[k,s.pages.get(k)])})
}
function address(){
 try{
 const u=new URL(el('url').value.trim()),id=u.pathname.match(/\/c\/([^/]+)\/?$/)?.[1]
 if(u.origin==='https://chatgpt.com'&&uuid.test(id))return id
 }catch{}
}
forget.onclick=()=>{if(!forget.disabled&&confirm('Erase the local checkpoint? This cannot be undone.')){write(null);clearAll('Idle')}}
el('stop').onclick=()=>{el('url').value='';clearAll('Paused. Resume from the last confirmed save.')}
start.onclick=()=>{
 if(start.disabled)return
 const id=address()
 if(!id){info.textContent='Paste the chat address first.';return}
 active={alt:{messages:new Map(),paths:new Map()},id,pages:new Map(),pending:0,saved:0}
 controls()
 info.textContent='Listening • Reload the selected chat once. Wait for the first page count.'
}
resume.onclick=()=>{
 if(resume.disabled)return
 if(address()!==stored.id){info.textContent='Paste the original chat address. Saved progress is unchanged.';return}
 active={alt:stored.alt,savedGroups:stored.alt.paths.size,id:stored.id,pages:new Map(stored.pages),pending:0,saved:stored.pages.length}
 controls()
 try{showPaths();render(active)
 if(!result)info.textContent+=' Restored. After a restart reload the chat once. Counts stay fixed until you scroll past saved pages.'
 }catch(e){clearAll('Restore blocked • '+e.message)}
}
function requirePage(ok){if(!ok)throw Error('Unrecognized page or conflicting boundaries. Saved copy retained. Check that the chat and branch are unchanged.')}
function collect(s,before,d){
 const g=d.page_info,a=d.messages
 requirePage(Array.isArray(a)&&a.length&&g&&g.start_cursor===a[0]?.id&&g.end_cursor===a.at(-1)?.id&&typeof g.has_previous_page==='boolean'&&g.has_next_page===Boolean(before))
 for(const k of ['conversation_id','id'])if(d[k])requirePage(d[k]===s.id)
 if(!before)requirePage((d.conversation_id||d.id)===s.id&&d.current_node===g.end_cursor)
 else requirePage(uuid.test(before))
 const items=a.map(project)
 const page={items,more:g.has_previous_page}
 if(!before)page.meta={conversation_id:s.id,title:d.title,current_node:d.current_node,create_time:d.create_time,update_time:d.update_time}
 if(s.pages.has(before))requirePage(JSON.stringify(s.pages.get(before))===JSON.stringify(page))
 s.pages.set(before,page);if(s.alt.paths.size)showPaths()
}
function render(s){
 result=null;save.disabled=true;review.textContent=''
 if(s.pending){info.textContent='Reading selected response…';return}
 const auditResult=audit([...s.pages.values()].flatMap(p=>p.items),s.alt.paths)
 el('audit').textContent=auditResult.detail
 el('counts').textContent=auditResult.summary
 let cursor='',chain=[],used=new Set()
 while(true){
 const p=s.pages.get(cursor)
 if(!p){checkpoint(s,used);info.textContent=chain.length?chain.length+' pages linked • '+chain.reduce((n,x)=>n+x.length,0)+' records. Scroll up for earlier messages.':'Waiting for the newest page. Reload the chat if needed.';return}
 requirePage(!used.has(cursor));used.add(cursor);chain.push(p.items)
 if(!p.more)break
 cursor=p.items[0].id
 }
 requirePage(used.size===s.pages.size)
 const messages=chain.reverse().flat()
 const d={...s.pages.get('').meta,messages,page_info:{start_cursor:messages[0].id,end_cursor:messages.at(-1).id,has_previous_page:false,has_next_page:false}}
 const r=check(JSON.stringify(d),null),q=r.counts
 info.textContent=[d.title,chain.length+' pages linked from end to beginning',q.user+' user • '+q.assistant+' assistant • '+q.nontext+' omitted items in mixed messages','First • '+r.rows[0].body.slice(0,160),'Last • '+r.rows.at(-1).body.slice(-160)].join('\n')
 review.textContent=r.rows.map(x=>x.role+' • '+x.body).join('\n\n')
 checkpoint(s,used);result=r;save.disabled=false
}
chrome.devtools.network.onRequestFinished.addListener(entry=>{
 const s=active
 if(!s||entry.request.method!=='GET'||entry.response.status!==200)return
 const u=new URL(entry.request.url),path=u.pathname.replace(/\/$/,'')
 if(u.origin!=='https://chatgpt.com')return
 // Project and standard HTML navigation URLs end in the same UUID as the initial data.
 if(path.endsWith('/c/'+s.id)||entry._resourceType==='document'||/html/i.test(entry.response.content?.mimeType||''))return
 if(path.endsWith('/'+s.id+'/versions') || (path.endsWith('/versions') && path.split('/').includes(s.id))){
  const anchor=u.searchParams.get('message_id')
  if(!uuid.test(anchor))return
  el('warning').textContent='Reading versions…'
  entry.getContent((body,encoding)=>{
   if(active!==s)return
   try{
    if(encoding==='base64')body=new TextDecoder().decode(Uint8Array.from(atob(body),x=>x.charCodeAt(0)))
    let data
    try{data=JSON.parse(body)}catch{throw Error('Unreadable version response.')}
    const main=new Set([...s.pages.values()].flatMap(p=>p.items.map(x=>x.id)))
    s.alt=addVersions(s.alt,anchor,data,main)
    el('warning').textContent=''
    showPaths();render(s)
   }catch(e){el('warning').textContent='Version capture issue • '+e.message}
  })
  return
 }
 const older=path.endsWith('/'+s.id+'/messages')
 if(!older&&!path.endsWith('/'+s.id))return
 const before=u.searchParams.get('before')||''
 if(older&&!before)return
 s.pending++;render(s)
 entry.getContent((body,encoding)=>{
 if(s!==active)return
 try{
 if(!body)throw Error('Empty '+(older?'older':'initial')+' response. No ZIP created.')
 if(encoding==='base64')body=new TextDecoder().decode(Uint8Array.from(atob(body),x=>x.charCodeAt(0)))
 if(/^\s*</.test(body)&&!older){s.pending--;render(s);return}
 let d;try{d=JSON.parse(body)}catch{throw Error((older?'Older':'Initial')+' response was not readable JSON. No ZIP created.')}
 if(older||d?.messages)collect(s,before,d)
 s.pending--;render(s)
 }catch(e){clearAll('Export blocked • '+e.message)}
 })
})
save.onclick=()=>{
 if(!result)return
 const a=document.createElement('a');a.href=URL.createObjectURL(zip(result.c));a.download='Frankie-'+result.id+'.zip'
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function showPaths(){
 const d=active&&branchData(active)
 el('plain').disabled=el('json').disabled=!d?.groups.length
 if(!active)el('warning').textContent=''
 el('summary').textContent=d?.groups.length?
  'Selections '+d.groups.length+' • Paths '+d.groups.reduce((n,g)=>n+g.sequences.length,0)+' • '+d.messages.length+' unique readable IDs • '+d.messages.filter(x=>!x.alsoInLoadedPages).length+' outside loaded pages • '+
  d.groups.flatMap(g=>g.sequences).filter(seq=>!seq.length).length+' paths without text (see review)':
  'No versions captured.'
 el('preview').textContent=d?.groups.length?branchText(d):''
}
for(const type of ['plain','json'])el(type).onclick=()=>{
 if(!active?.alt.paths.size)return
 const d=branchData(active),json=type==='json',a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([json?JSON.stringify(d,null,2):branchText(d)],{type:json?'application/json':'text/plain;charset=utf-8'}))
 a.download='Frankie-'+active.id+'-versions.'+(json?'json':'txt')
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
