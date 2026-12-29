import {useState} from 'react'
import {EditorContent,useEditor} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import {articleBlocks,cleanArticle} from './Article'
import {ImageField} from './UXTemplate'

const types={heading:'Section heading',paragraph:'Paragraph',highlight:'Highlighted text',quote:'Quote',image:'Image',divider:'Divider',list:'List'}
const extensions=[StarterKit.configure({
  heading:false,blockquote:false,bulletList:false,orderedList:false,listItem:false,
  code:false,codeBlock:false,horizontalRule:false,strike:false,link:{openOnClick:false,defaultProtocol:'https'}
})]

function RichText({block,update}) {
  const editor=useEditor({
    extensions,content:cleanArticle(block.html || ''),
    editorProps:{attributes:{role:'textbox','aria-label':types[block.type],'aria-multiline':'true'}},
    onUpdate:({editor})=>update({html:editor.isEmpty?'':editor.getHTML()})
  })
  if(!editor) return null
  function link(){
    const url=prompt('Link URL (leave blank to remove)',editor.getAttributes('link').href || '')
    if(url===null) return
    const chain=editor.chain().focus().extendMarkRange('link')
    if(!url.trim()) return chain.unsetLink().run()
    const href=/^(https?:|mailto:|tel:|\/|#)/i.test(url.trim())?url.trim():'https://'+url.trim()
    chain.setLink({href}).run()
  }
  return <>
    <div className="ux-actions" onMouseDown={event=>event.preventDefault()}>
      <button type="button" onClick={()=>editor.chain().focus().toggleBold().run()}>Bold</button>
      <button type="button" onClick={()=>editor.chain().focus().toggleItalic().run()}>Italic</button>
      <button type="button" onClick={()=>editor.chain().focus().toggleUnderline().run()}>Underline</button>
      <button type="button" onClick={link}>Link</button>
      <button type="button" onClick={()=>editor.chain().focus().setHardBreak().run()}>Line break</button>
    </div>
    <EditorContent editor={editor}/>
  </>
}

export default function ArticleFields({entry,content,field,run}) {
  const c=entry.content
  const blocks=articleBlocks(c)
  const [type,select]=useState('paragraph')
  function change(transform){
    content(current=>({blocks:transform(articleBlocks(current))}))
  }
  function move(i,offset){
    change(items=>{
      const next=items.slice()
      next.splice(i+offset,0,...next.splice(i,1))
      return next
    })
  }
  return <div className="ux-fields article-fields">
    {field('subtitle','Subtitle')}
    <h2>Article content</h2>
    {blocks.map((b,i)=>{
      const update=patch=>change(items=>items.map(item=>item.id===b.id?{...item,...patch}:item))
      return <fieldset key={b.id}>
        <legend>{i+1}. {types[b.type]}</legend>
        {['paragraph','highlight'].includes(b.type) && <RichText block={b} update={update}/>}
        {b.type==='image' && <>
          <ImageField label="Image" value={b.image} run={run} change={image=>update({image})}/>
          <label>Image alt text<input value={b.alt || ''} onChange={e=>update({alt:e.target.value})}/></label>
          <label>Image caption<input value={b.caption || ''} onChange={e=>update({caption:e.target.value})}/></label>
        </>}
        {b.type==='heading' && <label>Section heading<input value={b.text || ''} onChange={e=>update({text:e.target.value})}/></label>}
        {b.type==='list' && <label>List style<select value={b.numbered?'number':'bullet'} onChange={e=>update({numbered:e.target.value==='number'})}><option value="bullet">Bulleted</option><option value="number">Numbered</option></select></label>}
        {['list','quote'].includes(b.type) && <label>{b.type==='list'?'List items (one per line)':'Quote'}<textarea value={b.text || ''} onChange={e=>update({text:e.target.value})}/></label>}
        {b.type==='divider' && <hr/>}
        <div className="ux-actions">
          <button type="button" disabled={!i} onClick={()=>move(i,-1)}>Move up</button>
          <button type="button" disabled={i===blocks.length-1} onClick={()=>move(i,1)}>Move down</button>
          <button type="button" onClick={()=>change(items=>items.filter(item=>item.id!==b.id))}>Remove</button>
        </div>
      </fieldset>
    })}
    <div className="cms-bar">
      <select aria-label="Block type" value={type} onChange={e=>select(e.target.value)}>
        {Object.entries(types).map(([key,label])=><option key={key} value={key}>{label}</option>)}
      </select>
      <button type="button" onClick={()=>{
        const block={type,id:crypto.randomUUID()}
        change(items=>[...items,block])
      }}>+ Add</button>
    </div>
    <fieldset><legend>SEO settings</legend>
      {field('metaTitle','Meta title')}
      {field('metaDescription','Meta description',true)}
      <ImageField label="Social sharing image" value={c.socialImage} run={run} change={socialImage=>content({socialImage})}/>
    </fieldset>
  </div>
}
