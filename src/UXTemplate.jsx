import {demo, upload} from './content'
import {originalProjects} from './esls'

function projectOptions(rows,entry) {
  const options = demo ? [...rows,...originalProjects] : rows
  return options.filter(row=>row.kind==='Work' && row.id!==entry.id && row.status==='Published')
}

const groups = [
  ['challenges','Challenge','Challenges we found'],
  ['solutions','Solution','Solution Approach'],
  ['results','Result','What got better']
]

export function ImageField({label,value,change,run}) {
  return <div className="ux-upload">
    <label>{label}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={event=>{
      const file = event.target.files[0]
      event.target.value = ''
      if(file) run(async()=>change(await upload(file)))
    }}/></label>
    {value && <><img src={value} width="90" alt={label}/>
      <button type="button" onClick={()=>change('')}>Remove {label}</button></>}
  </div>
}

export function UXFields({entry,rows,content,field,run}) {
  const c = entry.content
  const projects = projectOptions(rows,entry)
  return <div className="ux-fields">
    <ImageField label="Banner image" value={c.banner} run={run} change={banner=>content({banner})}/>
    {field('body','Project description',true)}
    {field('domain','Domain')}
    {field('geography','Geography')}
    {field('services','Services offered',true)}
    {field('platform','Platform')}
    {groups.map(([key,name,heading])=>{
      const items = c[key] || []
      const set = next=>content({[key]:next})
      function move(index,offset) {
        const next = [...items]
        next.splice(index+offset,0,...next.splice(index,1))
        set(next)
      }
      return <fieldset key={key}>
        <legend>{heading}</legend>
        <label>{name} section title<input value={c[key+'Title'] ?? heading}
          onChange={event=>content({[key+'Title']:event.target.value})}/></label>
        {items.map((item,index)=>{
          const update = patch=>set(items.map((row,i)=>i===index?{...row,...patch}:row))
          return <fieldset key={item.id}>
            <legend>{name} {index+1}</legend>
            <div className="ux-actions">
              <button type="button" disabled={!index} onClick={()=>move(index,-1)}>↑ Move up</button>
              <button type="button" disabled={index===items.length-1} onClick={()=>move(index,1)}>↓ Move down</button>
              <button type="button" onClick={()=>{
                if(!(item.title || item.description || item.image) || confirm('Remove this '+name.toLowerCase()+'?')) set(items.filter((_,i)=>i!==index))
              }}>Remove</button>
            </div>
            {key!=='results' && <label>Title<input value={item.title || ''} onChange={e=>update({title:e.target.value})}/></label>}
            <label>Description<textarea value={item.description || ''} onChange={e=>update({description:e.target.value})}/></label>
            {key!=='challenges' && <ImageField label={key==='results'?'Result icon':'Solution image'}
              value={item.image} run={run} change={image=>update({image})}/>}
          </fieldset>
        })}
        <button type="button" onClick={()=>set([...items,{id:crypto.randomUUID()}])}>+ Add {name.toLowerCase()}</button>
        {key==='solutions' && <ImageField label="Full-width showcase image" value={c.showcase} run={run} change={showcase=>content({showcase})}/>}
      </fieldset>
    })}
    <fieldset><legend>Similar work</legend>
      {[1,2].map(n=><label key={n}>Similar work {n}
        <select value={c['related'+n] || ''} onChange={e=>content({['related'+n]:e.target.value})}>
          <option value="">None</option>
          {projects.map(row=><option key={row.id} value={row.id} disabled={row.id===c['related'+(3-n)]}>{row.title}</option>)}
        </select>
      </label>)}
    </fieldset>
  </div>
}

export function UXDetail({entry,rows}) {
  const c = entry.content
  const facts = [['Domain',c.domain],['Geography',c.geography],['Services offered',c.services],['Platform',c.platform]].filter(([,value])=>value)
  const projects = projectOptions(rows,entry)
  const related = [c.related1,c.related2].map(id=>projects.find(row=>row.id===id)).filter(Boolean)
  return <article className="ux-detail">
    <h1>{entry.title}</h1>
    {(c.banner || c.cover) && <img src={c.banner || c.cover} alt={c.alt || entry.title}/>}
    <div className="ux-intro">
      {(c.summary || c.body) && <div>
        {c.summary && <p>{c.summary}</p>}
        {c.body && <p>{c.body}</p>}
      </div>}
      {!!facts.length && <dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>}
    </div>
    {groups.map(([key,,heading])=>{
      const items = (c[key] || []).filter(item=>item.title?.trim() || item.description?.trim() || item.image)
      const title = c[key+'Title'] ?? heading
      const showcase = key==='solutions' && c.showcase
      if(!items.length && !showcase) return null
      return <div key={key} className={'ux-section ux-section-'+key}>
        {title && <h2>{title}</h2>}
        <div className={'ux-'+key}>
          {items.map(item=><div key={item.id}>
            {item.image && <img loading="lazy" src={item.image} alt=""/>}
            {(item.title || item.description) && <div>
              {item.title && <h3>{item.title}</h3>}
              {item.description && <p>{item.description}</p>}
            </div>}
          </div>)}
        </div>
        {showcase && <img className="ux-showcase" src={showcase} alt="" loading="lazy"/>}
      </div>
    })}
    {c.images?.map((src,i)=><img key={i} src={src} loading="lazy" alt=""/>)}
    {!!related.length && <div className="ux-related"><h2>Similar work</h2><div className="cms-grid cms-work-grid">
      {related.map(row=><a key={row.id} href={(originalProjects.includes(row)?'https://www.vitamin-d.in':'')+'/case-study/'+row.slug}>
        {row.content.cover && <img src={row.content.cover} alt={row.content.alt || ''}/>}
        <h3>{row.title}</h3>
        {[row.content.category].flat().filter(Boolean).map(category=><small key={category}>{category}</small>)}
      </a>)}
    </div></div>}
  </article>
}
