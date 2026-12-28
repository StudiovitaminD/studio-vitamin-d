import {useState,useEffect} from 'react'
import {demo, signedIn, login, logout, list, save, upload} from './content'
import {BrandMark} from './components/BrandMark.jsx'
import { NotFoundPage } from './pages/not-found/NotFoundPage.jsx'
import { getNotFoundSEO, getPageSEO } from './data/seo.mjs'
import { applyPageSEO } from './hooks/usePageMetadata.js'
import './cms.css'

const templates = {Blog:['Article','Feature'], Work:['Case study','Gallery']}
const workCategories = ['Brand Experience Elevation','Branding & Strategy','Communication Design','Campaign Planning','Design Audit & UX Research','Design Systems','Digital Twin Solutions','Gamified Immersive Solutions','Motion Design','UX & UI','Virtual Showrooms & Training','Web & App development']
const templateLabel = template => ({'Case study':'Communication Template', Gallery:'Template 2'})[template] ?? template
const statuses = ['Draft','In review','Published','Archived']
const link = e => (e.kind==='Blog'?'/blogs/':'/case-study/') + e.slug
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')

function Detail({entry:e}) {
  const {cover,alt,credit,category,summary,body,images=[],challenge,outcome,domain,geography,services,year}=e.content
  const hero=cover && <img src={cover} alt={alt||''}/>
  const visual=['Feature','Gallery'].includes(e.template)
  if (e.kind === 'Work' && e.template === 'Case study') return <article className="cms-detail cms-template-one">
    <header className="cms-work-hero"><h1>{e.title}</h1>{hero}</header>
    <section className="cms-work-intro"><div className="cms-work-description"><p>{summary}</p><p>{body}</p></div><dl>{[['Domain',domain],['Geography',geography],['Services',services],['Year',year]].filter(([,value])=>value).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
    {challenge && <section className="cms-work-section"><h2>Challenge</h2><p>{challenge}</p></section>}
    {images.length>0 && <section className="cms-work-gallery">{images.map((src,i)=><img key={i} src={src} alt="" loading="lazy"/>)}</section>}
    {outcome && <section className="cms-work-section"><h2>Outcome</h2><p>{outcome}</p></section>}
  </article>
  return <article className="cms-detail">
    {visual && hero}
    <small>{[category,credit].filter(Boolean).join(' / ')}</small>
    <h1>{e.title}</h1><h2>{summary}</h2>
    {!visual && hero}
    {e.template==='Case study' && challenge && <><h2>Challenge</h2><p>{challenge}</p></>}
    <p>{body}</p>
    <div className={e.template==='Gallery'?'cms-grid':''}>{images.map((src,i)=><img key={i} src={src} alt="" loading="lazy"/>)}</div>
    {e.template==='Case study' && outcome && <><h2>Outcome</h2><p>{outcome}</p></>}
  </article>
}

export default function CMS({admin,kind,slug}) {
  const [authorized,setAuthorized]=useState(signedIn)
  const [rows,setRows]=useState(null)
  const [entry,edit]=useState(null)
  const [error,fail]=useState('')
  const [busy,lock]=useState(false)
  const [preview,show]=useState(false)
  const [query,search]=useState('')
  const [filter,select]=useState('All')
  const [category,selectCategory]=useState('All')
  async function run(action) {
    lock(true)
    fail('')
    try { await action() } catch(err){fail(err.message)} finally {lock(false)}
  }
  useEffect(()=>{
    if(admin && !authorized) return
    let active=true
    list(kind,slug).then(data=>{if(active)setRows(data)}).catch(err=>{if(active)fail(err.message)})
    return ()=>{active=false}
  },[authorized,kind,slug,admin])
  useEffect(()=>{
    if (admin || !slug || !rows) return
    const seo = rows.length ? getPageSEO(window.location.pathname, rows[0]) : getNotFoundSEO()
    applyPageSEO(seo)
  },[rows,slug,admin])
  const notice=error && <p role="alert">{error}</p>
  if (!admin && slug && rows && !rows.length && !error) return <NotFoundPage />
  if(!admin) return <div className="cms-public">
    {notice || (!rows?'Loading…':slug ? <Detail entry={rows[0]}/> :
      <><h1>{kind==='Blog'?'blog':'work'}</h1>
      {kind==='Work' && <div className="cms-category-tabs" role="tablist" aria-label="Work categories">
        {['All',...workCategories].map(item=><button key={item} className={category===item?'is-active':''} onClick={()=>selectCategory(item)}>{item}</button>)}
      </div>}
      {!rows.length && <p>No published entries yet.</p>}
      <div className="cms-grid cms-work-grid">{rows.filter(e=>category==='All'||(Array.isArray(e.content.category)?e.content.category:[e.content.category]).includes(category)).map(e=><a key={e.id} href={link(e)}>
        {e.content.cover && <img src={e.content.cover} alt={e.content.alt||''}/>}
        <h2>{e.title}</h2><small>{Array.isArray(e.content.category)?e.content.category.join(' · '):e.content.category}</small>
      </a>)}</div></>)}
  </div>

  function create(kind) {
    edit({id:crypto.randomUUID(),kind,title:'',slug:'',status:'Draft',template:templates[kind][0],content:{images:[]}})
  }
  const update = patch=>edit(old=>({...old,...patch}))
  const content = patch=>edit(old=>({...old,content:{...old.content,...patch}}))
  function field(name,label,long=false) {
    const Input=long?'textarea':'input'
    return <label>{label}<Input value={entry.content[name]||''} onChange={event=>content({[name]:event.target.value})}/></label>
  }
  const visible=rows?.filter(e=>(filter==='All'||filter===e.kind) && (e.title+' '+e.status+' '+e.content.category).toLowerCase().includes(query.toLowerCase()))
  return <main className="cms-admin">
    <header><BrandMark />
      {demo?<small>Local demo · This browser only</small>:authorized && <button onClick={()=>{logout(); location.reload()}}>Sign out</button>}
    </header>
    <section>
    {notice}
    {!authorized ? <form onSubmit={event=>{
      event.preventDefault()
      const data=new FormData(event.currentTarget)
      run(async()=>{await login(data.get('email'),data.get('password')); setAuthorized(true)})
    }}>
      <h1>Team sign in</h1>
      <label>Email<input type="email" required name="email"/></label>
      <label>Password<input type="password" required name="password"/></label>
      <button disabled={busy}>Sign in</button>
    </form> : !rows ? !error && 'Loading…' : !entry ? <>
      <div className="cms-bar"><h1>Content</h1><button onClick={()=>create('Blog')}>+ New blog</button><button onClick={()=>create('Work')}>+ New work</button></div>
      <div className="cms-bar">{['All','Blog','Work'].map(k=><button key={k} aria-pressed={filter===k} onClick={()=>select(k)}>{k} ({rows.filter(e=>k==='All'||e.kind===k).length})</button>)}
      <input type="search" placeholder="Search content" aria-label="Search content" value={query} onChange={e=>search(e.target.value)}/></div>
      {!visible.length && <div className="cms-empty"><h2>{rows.length?'No matches':'Your first story starts here.'}</h2>{!rows.length && 'Choose New blog or New work to start a draft.'}</div>}
      {visible.map(e=><div key={e.id} className="cms-row">
        {e.content.cover && <img src={e.content.cover} alt=""/>}
        <div><strong>{e.title}</strong>{e.status==='Published' && <span>{e.status}</span>}<br/><small>{(Array.isArray(e.content.category)?e.content.category.join(' | '):e.content.category || 'Uncategorized')} | {new Date(e.updated).toLocaleDateString()}</small></div>
        {e.status==='Published' && <a className="cms-view-link" href={link(e)}>View</a>}
        <button onClick={()=>edit(e)}>Edit</button>
      </div>)}
    </> : preview ? <><button onClick={()=>show(false)}>← Back to editor</button><Detail entry={entry}/></> :
    <form onSubmit={event=>{
      event.preventDefault()
      run(async()=>{
        await save(entry)
        setRows(await list())
        edit(null);search('');select('All')
      })
    }}>
      <fieldset disabled={busy}>
      <div className="cms-bar"><h1>{entry.kind}</h1>
        <button type="button" onClick={()=>{if(confirm('Discard unsaved changes?')){edit(null);fail('')}}}>Cancel</button>
        <button type="button" onClick={()=>show(true)}>Preview</button>
      </div>
      <label>Title<input required value={entry.title} onChange={({target:t})=>update({title:t.value,slug:entry.slug===slugify(entry.title)?slugify(t.value):entry.slug})}/></label>
      <label>URL slug<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={entry.slug} onChange={e=>update({slug:e.target.value})}/></label>
      {entry.kind === 'Work' ? (
        <fieldset>
          <legend>Work template</legend>
          <div className="cms-templates">
            {templates.Work.map(template => (
              <label key={template}>
                <input type="radio" name="work-template" value={template}
                  checked={entry.template === template} onChange={() => update({ template })} />
                <strong>{templateLabel(template)}</strong>
                <small>{template === 'Case study' ? 'Challenge, approach and outcome' : 'Cover image and photo grid'}</small>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <label>Template<select value={entry.template} onChange={e=>update({template:e.target.value})}>{templates.Blog.map(t=><option key={t}>{t}</option>)}</select></label>
      )}
      {entry.kind==='Blog' && field('credit','Author')}
      {entry.kind==='Work' ? <fieldset><legend>Categories</legend><div className="cms-admin-category-tabs">{workCategories.map(item=>{const selected=Array.isArray(entry.content.category)?entry.content.category:entry.content.category?[entry.content.category]:[];return <button key={item} type="button" className={selected.includes(item)?'is-active':''} aria-pressed={selected.includes(item)} onClick={()=>content({category:selected.includes(item)?selected.filter(value=>value!==item):[...selected,item]})}>{item}</button>})}</div></fieldset> : field('category','Category')}
      {field('summary','Summary')}
      {entry.kind==='Work' && <div className="cms-meta-fields">{field('domain','Domain')}{field('geography','Geography')}{field('services','Services')}{field('year','Year')}</div>}
      <label>Cover image · public upload<input type="file" accept="image/*" onChange={e=>{
        const file=e.target.files[0]
        if(file) run(async()=>content({cover:await upload(file)}))
      }}/></label>
      {entry.content.cover && <><img width="160" src={entry.content.cover} alt=""/>{field('alt','Cover description')}</>}
      {entry.kind==='Work' && entry.template==='Case study' && <div className="cms-template-fields">
        {field('bannerVideo','Banner video URL')}
        {field('boardLogo','Board logo URL')}
        {field('objective','Objective',true)}
        {field('researchStrategyTitle','Research / Strategy title')}
        {field('strategyHighlightTitle','Strategy highlight title')}
        {field('strategySubtitle','Strategy subtitle')}
        {field('strategyDescription','Strategy description',true)}
        {field('strategyImage1','Strategy image 1 URL')}
        {field('strategyImage2','Strategy image 2 URL')}
        {field('processVisualLanguage','Process / visual language')}
        {field('processVisualDescription','Process / visual description',true)}
        {field('processVisualImage1','Process / visual image 1 URL')}
        {field('processVisualLanguage2','Process / visual language 2')}
        {field('processVisualDescription2','Process / visual description 2',true)}
        {field('processVisualImage2','Process / visual image 2 URL')}
      </div>}
      {field('body',entry.kind==='Blog'?'Article text':'Project description',true)}
      {entry.template==='Case study' && field('outcome','Outcome',true)}
      <label>Gallery · public uploads<input type="file" multiple accept="image/*" onChange={e=>{
        const files=Array.from(e.target.files)
        run(async()=>content({images:[...entry.content.images,...await Promise.all(files.map(upload))]}))
      }}/></label>
      {entry.content.images.map((src,i)=><button key={i} type="button" aria-label="Remove gallery image" onClick={()=>content({images:entry.content.images.filter((_,j)=>i!==j)})}><img width="70" src={src} alt=""/> ×</button>)}
      <label>Status<select value={entry.status} onChange={e=>update({status:e.target.value})}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
      <button>{busy?'Working…':entry.status==='Published'?'Publish':'Save changes'}</button>
      {notice}
      </fieldset>
    </form>}
    </section>
  </main>
}
