// Only retain supported speaker text. Paths reference a shared ID index.
function addVersions(old,anchor,groups,main){
 if(!uuid.test(anchor)||!main.has(anchor))throw Error('Load the page containing this message first.')
 if(!Array.isArray(groups)||!groups.length)throw Error('No version groups returned.')
 const messages=new Map(old.messages),paths=new Map(old.paths)
 let omitted=0;const reasons={}
 const reports=[]
 const sequences=groups.map(group=>{
  if(!Array.isArray(group)||!group.length)throw Error('Unknown version format.')
  const ids=[],seen=new Set(),counts={}
  let media=0,internal=0
  for(const p of group){
   if(typeof p?.id!=='string'||!uuid.test(p.id)||seen.has(p.id))throw Error('Invalid or repeated record ID.')
   seen.add(p.id)
   const role=p.author?.role
   const reason=exclusion(p)
   if(reason){
    counts[reason]=(counts[reason]||0)+1
    reasons[reason]=(reasons[reason]||0)+1
    omitted++
    if(['hidden','system','tool'].includes(reason)||p.content?.content_type==='model_editable_context')internal++
    else if(reason==='no readable text' && p.content.content_type==='multimodal_text' &&
      Array.isArray(p.content.parts) && p.content.parts.some(part=>['image_asset_pointer','audio_asset_pointer','video_asset_pointer'].includes(part?.content_type)))media++
    continue
   }
   if(p.status && p.status!=='finished_successfully')throw Error('Unfinished version.')
   const parts=p.content.parts
   if(!Array.isArray(parts)||!parts.some(v=>typeof v==='string'&&v.trim())){omitted++;continue}
   const row={id:p.id,role,channel:p.channel??null,time:Number.isFinite(p.create_time)?p.create_time:null,
    parts:parts.map(v=>typeof v==='string'?v:null)}
   if(messages.has(p.id)&&JSON.stringify(messages.get(p.id))!==JSON.stringify(row))throw Error('Different content for a saved ID.')
   messages.set(p.id,row);ids.push(p.id)
  }
  const kind=ids.length?'Readable text':internal===group.length?'Internal or hidden only':
   media && media+internal===group.length?'Media without readable text':'Other exclusions only'
  reports.push({kind,counts,media})
  return ids
 })
 const batch={anchor,sequences,omitted,reasons,reports}
 if(paths.has(anchor)&&JSON.stringify(paths.get(anchor))!==JSON.stringify(batch))throw Error('Versions changed for this message. Previous copy retained.')
 paths.set(anchor,batch)
 return {messages,paths}
}
function branchData(s){
 const main=new Set([...s.pages.values()].flatMap(p=>p.items.map(x=>x.id)))
 const messages=[...s.alt.messages.values()].map(x=>({...x,alsoInLoadedPages:main.has(x.id)}))
 return {format:'Frankie 5.5 • observed versions only',conversation_id:s.id,messages,groups:[...s.alt.paths.values()]}
}
function branchText(d){
 const lookup=new Map(d.messages.map(x=>[x.id,x]))
 const out=['Observed versions • '+d.conversation_id,'Only opened paths. Shared messages repeat in context. Files omitted.']
 for(const g of d.groups){
  out.push('Selected message • '+g.anchor+' • '+g.omitted+' excluded records across paths',Object.entries(g.reasons).map(([k,n])=>k+' '+n).join(' • '))
  g.sequences.forEach((seq,i)=>{
   out.push('–––– Path '+(i+1)+' • '+seq.length+' readable messages ––––')
   const report=g.reports?.[i]
   if(report)out.push([report.kind,...Object.entries(report.counts).map(([k,v])=>k+' '+v)].join(' • '))
   for(const id of seq){
    const x=lookup.get(id)
    out.push(x.role+' • '+(x.time?new Date(x.time*1000).toISOString()+' • ':'')+id+'\n'+x.parts.map(v=>v??'[Non-text item omitted]').join('\n'))
   }
  })
 }
 return out.join('\n\n')
}
