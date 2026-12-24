const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
export const demo = import.meta.env.DEV && !url && !key
const demoEntries = [{
  id: 'demo-kumbha-mela', kind: 'Work', title: 'Multi-sensorial Invite for Kumbh 2027', slug: 'kumbha-mela', status: 'Published', template: 'Case study', updated: new Date().toISOString(),
  content: {
    cover: 'https://framerusercontent.com/images/DQ7G1QnA47iQvOqjcgzkJPZbYE.png?width=2880&height=1620', alt: 'Multi-sensorial invite for Kumbh 2027',
    summary: 'Conceived as a first glimpse into the Kumbh experience, this invitation kit brings its stories, sights and traditions to delegates even before they arrive.',
    body: 'Created for the Government of Maharashtra’s Nashik–Trimbakeshwar Simhastha Kumbh Mela, the project was developed as a thoughtful introduction to one of India’s most significant cultural gatherings.',
    domain: 'Spiritual & Cultural Experience', geography: 'India', services: 'Experience design', year: '2027', category: ['Communication Design'], credit: 'Studio Vitamin-D',
    challenge: 'How might an invitation become the first sensory encounter with the Kumbh Mela?', outcome: 'A tactile, story-led invitation that creates anticipation before delegates arrive.',
    images: [
      'https://framerusercontent.com/images/5ByLrmQlDxyV6nzH570oBryJaug.png?width=2880&height=1412',
      'https://framerusercontent.com/images/T1KUhIuBJMtNd5MHIpTf96Fo0.png?width=2610&height=1250'
    ]
  }
}]
const table = '/rest/v1/studio_entries'
let token = sessionStorage.getItem('studio-token')

async function request(path, options = {}, auth = true) {
  if (!url || !key) throw Error('Connect Supabase to enable the CMS.')
  const response = await fetch(url + path, {
    ...options,
    headers: {
      apikey: key,
      ...(auth && token ? { Authorization: 'Bearer ' + token } : {}),
      'Content-Type': 'application/json',
      ...options.headers
    }
  })
  const data = await response.json().catch(() => null)
  if (!response.ok) throw Error(data?.message || data?.error_description || 'Request failed. Please sign in again.')
  return data
}

export async function login(email,password) {
  const result = await request('/auth/v1/token?grant_type=password', {
    method:'POST', body: JSON.stringify({email,password})
  }, false)
  token = result.access_token
  sessionStorage.setItem('studio-token',token)
}
export function logout() {
  if (token) request('/auth/v1/logout',{method:'POST'}).catch(()=>{})
  token = null
  sessionStorage.removeItem('studio-token')
}
export const signedIn = () => demo || !!token
const local = () => JSON.parse(localStorage.getItem('studio-content') || '[]')
export async function list(kind,slug) {
  if (demo) return Array.from(new Map([...demoEntries,...local()].map(e=>[e.id,e])).values()).filter(e=>!kind || (e.kind===kind && e.status==='Published' && (!slug || e.slug===slug)))
  if (!kind && !(await request('/rest/v1/rpc/studio_editor',{method:'POST',body:'{}'}))) throw Error('Editor access required.')
  return request(table+'?order=updated.desc'+(kind?'&status=eq.Published&kind=eq.'+kind+(slug?'&slug=eq.'+encodeURIComponent(slug):''):''),{},!kind)
}
export async function save(entry) {
  const row = {...entry,updated:new Date().toISOString()}
  if (demo) {
    const rest = local().filter(e=>e.id!==row.id)
    if(rest.some(e=>e.kind===row.kind && e.slug===row.slug)) throw Error('This URL is taken.')
    localStorage.setItem('studio-content',JSON.stringify([row,...rest]))
    return
  }
  await request(table+'?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify(row)})
}
export async function upload(file) {
  if (!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type) || file.size>5000000) throw Error('Choose JPG, PNG, AVIF or WebP up to 5 MB.')
  if (demo) return new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result)
    reader.onerror=()=>reject(reader.error)
    reader.readAsDataURL(file)
  })
  const path='/studio-media/'+crypto.randomUUID()+'.'+file.type.split('/')[1]
  await request('/storage/v1/object'+path,{method:'POST',headers:{'Content-Type':file.type},body:file})
  return url+'/storage/v1/object/public'+path
}
