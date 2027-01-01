function check(raw,base){
const fail=t=>{throw Error(t)}, valid=x=>typeof x==='string'&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(x)
let c;try{c=JSON.parse(raw)}catch{fail('Expected a single JSON response. Check the Network preview.')}
if(Array.isArray(c)&&c.length===1)c=c[0]
const skipped=[];const counts={user:0,assistant:0,system:0,tool:0,other:0,hidden:0,nontext:0}
if(Array.isArray(c?.messages)){
const a=c.messages,g=c.page_info
if(g?.has_previous_page!==false||g?.has_next_page!==false)fail('Incomplete or unknown pagination. Keep this capture outside the Library.')
if(!a.length||a[0]?.id!==g.start_cursor||a.at(-1)?.id!==g.end_cursor||g.end_cursor!==c.current_node)fail('Page boundaries do not match the active conversation.')
if(c.mapping)fail('Ambiguous format.')
const mapping=Object.create(null),root='client-created-root'
mapping[root]={id:root,parent:null,children:[],message:null}
let prev=root
for(const p of a){
if(!valid(p?.id)||Object.hasOwn(mapping,p.id))fail('Invalid or repeated message ID.')
mapping[p.id]={id:p.id,parent:prev,children:[],message:p}
mapping[prev].children.push(p.id)
prev=p.id
}
c={...c,mapping}
}
const id=c?.conversation_id||c?.id,m=c?.mapping
if(!valid(id)||!m||Array.isArray(m)||!c.current_node||!c.title||typeof c.title!=='string'||!Number.isFinite(c.create_time)||!Number.isFinite(c.update_time))fail('Missing chat ID, mapping, current node, title or dates. No archive created.')
if(c.id&&c.id!==id)fail('Conflicting IDs.')
const seen=new Set,rows=[]
let key=c.current_node
while(key!==null){
if(!Object.hasOwn(m,key)||seen.has(key))fail('Broken or circular message chain.')
seen.add(key)
let n=m[key],p=n.message
if(n.id!==key||n.parent===undefined)fail('Incomplete node.')
if(p){
let role=p.author?.role
if(!['user','assistant'].includes(role))counts[['system','tool'].includes(role)?role:'other']++
else if(exclusion(p))counts.hidden++
else{
if(p.status&&p.status!=='finished_successfully')fail('Unfinished message. Recheck the chat before exporting.')
if(!valid(p.id)||p.id!==key)fail('Missing or mismatched speaker message ID.')
let parts=p.content?.parts
if(!['text','multimodal_text'].includes(p.content?.content_type)||!Array.isArray(parts)) {counts.nontext++;parts=[]}
let clean=parts.map(v=>{if(typeof v==='string')return v;counts.nontext++;return '[Non-text item omitted]'})
if(!parts.some(x=>typeof x==='string'&&x.trim())){
skipped.push(role+' • '+String(p.content?.content_type||'unknown').slice(0,60)+' • '+key.slice(0,8)+' • no supported text')
}else{
counts[role]++
rows.push({id:p.id,body:clean.join('\n'),role,message:{id:p.id,...(p.channel==='commentary'?{channel:'commentary'}:{}),author:{role,name:null,metadata:{}},content:{content_type:'text',parts:clean},metadata:{},recipient:'all',status:'finished_successfully',weight:1,create_time:p.create_time??null,update_time:p.update_time??null}})
}}}
if(n.parent===null&&p&&['assistant','user'].includes(p.author?.role))fail('The chain begins inside a conversation.')
key=n.parent
}
rows.reverse()
if(!rows.some(x=>x.role==='user')||!rows.some(x=>x.role==='assistant')||new Set(rows.map(x=>x.id)).size!==rows.length)fail('Missing speaker or duplicate messages.')
let status='No reference note. Completeness is unverified.'
if(base!==null){
if(base.match(/^conversation_id:\s*["']?([\w-]+)/m)?.[1]!==id)fail('Reference belongs to a different chat or lacks a conversation ID.')
let old=[...base.matchAll(/^<!-- UID: (.+?) -->\s*$/gm)].map(x=>x[1])
if(!old.length||old.length!==(base.match(/^>\[!nexus_\w+/gm)||[]).length)fail('Reference UID count could not be verified.')
let artifacts=old.filter(x=>x.startsWith('nexus-library-artifact-')).length
old=old.filter(x=>!x.startsWith('nexus-library-artifact-'))
if(!old.length)fail('No comparable message IDs.')
let mismatch=old.findIndex((v,i)=>rows[i]?.id!==v)
if(mismatch!==-1)fail('First ID mismatch at message '+(mismatch+1)+' of '+old.length+'. Check missing history, branches or different UID formats.')
status=old.length+' IDs match in order. '+artifacts+' Nexus artifact IDs excluded. '+(rows.length-old.length)+' additional messages. Text changes are not compared.'
}
const root='client-created-root',mapping={[root]:{id:root,parent:null,children:[],message:null}}
let prev=root
for(const r of rows){
mapping[r.id]={id:r.id,parent:prev,children:[],message:r.message}
mapping[prev].children.push(r.id)
prev=r.id
}
return {id,rows,status,counts,skipped:skipped.reverse(),c:{title:c.title,id,conversation_id:id,create_time:c.create_time,update_time:c.update_time,mapping,current_node:prev},other:Object.keys(m).length-seen.size}
}
function zip(c){
const enc=new TextEncoder(),name=enc.encode("conversations.json"),data=enc.encode(JSON.stringify([c]))
let crc=-1
for(let v of data){crc^=v;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
const u=x=>[x&255,(x>>>8)&255],l=x=>[...u(x),...u(x>>>16)]
let h=[...u(20),0,0,0,0,0,0,33,0,...l(~crc),...l(data.length),...l(data.length),...u(name.length),0,0]
let a=new Uint8Array([...l(0x04034b50),...h,...name]),b=new Uint8Array([...l(0x02014b50),20,0,...h,...Array(14).fill(0),...name])
return new Blob([a,data,b,new Uint8Array([...l(0x06054b50),0,0,0,0,1,0,1,0,...l(b.length),...l(a.length+data.length),0,0])],{type:'application/zip'})
}
