// Only public speaker text. Never retain excluded bodies in checkpoints or reports.
function exclusion(p){
 const role=p.author?.role
 if(role!=='assistant'&&role!=='user')return ['tool','system'].includes(role)?role:'other role'
 if(p.metadata?.is_visually_hidden_from_conversation)return 'hidden'
 if(p.recipient!=null&&p.recipient!=='all')return 'directed'
 if(p.channel==='commentary'){
  if(role!=='assistant'||p.recipient!=='all'||p.status!=='finished_successfully'||p.content?.content_type!=='text')return 'unsupported commentary'
 }else if(p.channel!=null&&p.channel!=='final')return 'other channel'
 if(!['text','multimodal_text'].includes(p.content?.content_type))return 'unsupported content'
 if(!Array.isArray(p.content.parts)||!p.content.parts.some(t=>typeof t==='string'&&t.trim()))return 'no readable text'
 return ''
}
function project(p){
 requirePage(typeof p?.id==='string'&&uuid.test(p.id))
 const reason=exclusion(p)
 if(reason)return {id:p.id,author:{role:'other'},reason}
 const role=p.author.role
 return {id:p.id,author:{role},channel:p.channel??null,recipient:p.recipient??null,
  hint:p.has_versions===true||p.metadata?.has_versions===true,
  status:p.status,create_time:p.create_time,update_time:p.update_time,
  content:{content_type:p.content.content_type,parts:p.content.parts.map(v=>typeof v==='string'?v:null)}}
}
function audit(items,paths){
 const reasons=new Map(),hints=[],updates=[],excluded=[]
 for(const p of items){
  if(p.reason){
   reasons.set(p.reason,(reasons.get(p.reason)||0)+1)
   excluded.push(p.id+' • '+p.reason)
  }
  if(p.hint)hints.push((paths.has(p.id)?(paths.get(p.id).sequences.some(seq=>seq.length)?'Reviewed with text':'Reviewed without text'):'Check Versions')+' • '+p.id+' • '+p.content.parts.filter(v=>typeof v==='string').join(' ').slice(0,90))
  if(p.channel==='commentary')updates.push(p.id+' • '+p.content.parts.join(' ').slice(0,120))
 }
 return {summary:[updates.length+' commentary included',excluded.length+' excluded',hints.length+' version flags'].join(' • '),
 detail:['Possible alternate paths',...hints.length?hints:['No explicit flags seen. Unmarked versions may exist.'],'','Commentary',...updates,'','Exclusions by first matching rule',...[...reasons].map(([k,v])=>k+' • '+v),'',...excluded].join('\n')}
}
