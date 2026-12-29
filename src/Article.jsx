import DOMPurify from 'dompurify'

export function articleBlocks(c) {
  return c.blocks ?? [
    ...(c.body ? [{id:'body',type:'paragraph',html:c.body.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('\n','<br>')}] : []),
    ...(c.images || []).map((image,i)=>({id:'image-'+i,type:'image',image}))
  ]
}

export function cleanArticle(html) {
  return DOMPurify.sanitize(html,{ALLOWED_TAGS:['p','strong','em','u','br','a','b','i'],ALLOWED_ATTR:['href']})
}

function Block({block:b}) {
  switch(b.type){
    case 'heading': return b.text && <h2>{b.text}</h2>
    case 'quote': return b.text && <blockquote>{b.text}</blockquote>
    case 'divider': return <hr/>
    case 'image': return b.image && <figure><img src={b.image} alt={b.alt || ''}/>{b.caption && <figcaption>{b.caption}</figcaption>}</figure>
    case 'list': {
      const List=b.numbered?'ol':'ul'
      const items=(b.text || '').split('\n').filter(line=>line.trim())
      return items.length ? <List>{items.map((line,i)=><li key={i}>{line}</li>)}</List> : null
    }
    case 'highlight':
    case 'paragraph': return b.html && <div className={'article-'+b.type} dangerouslySetInnerHTML={{__html:cleanArticle(b.html)}}/>
    default: return null
  }
}

export function Article({entry}) {
  const c=entry.content
  const subtitle=c.subtitle ?? (!c.blocks ? c.summary : '')
  const date=c.publishedDate && new Date(c.publishedDate+'T00:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
  return <article className="cms-article">
    <div className="article-intro">
    <a href="/blogs">blogs</a>
    <h1>{entry.title}</h1>
    {(c.credit || date) && <p>{[c.credit,date].filter(Boolean).join(' | ')}</p>}
    </div>
    {c.cover && <img src={c.cover} alt={c.alt || ''}/>}
    <div className="article-body">
    {subtitle && <h2 className="article-subtitle">{subtitle}</h2>}
    {articleBlocks(c).map(block=><div key={block.id} className="article-block" data-spacing={block.spacing} data-lead={block.lead}>
      <Block block={block}/>
    </div>)}
    </div>
  </article>
}
