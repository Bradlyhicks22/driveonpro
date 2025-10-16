export const LS_KEY = 'driveon_mechanics_react'
export const seed = [
  { name:'DriveON Pro — OKC Metro', area:'Oklahoma City Metro', subdomain:'okc', phone:'+1 (405) 555-0100', page_url:'' }
]

export function readData(){
  try{
    const raw = localStorage.getItem(LS_KEY)
    if (raw) return JSON.parse(raw)
  }catch(_){}
  return seed
}
export function writeData(arr){
  localStorage.setItem(LS_KEY, JSON.stringify(arr))
}
export function telSanitize(s){ return (s||'').replace(/[^0-9+]/g,'') }
export function computeUrl(item){
  if (item.page_url && item.page_url.trim()) return item.page_url.trim()
  if (item.subdomain && item.subdomain.trim()) return `https://${item.subdomain}.driveonpro.com`
  return '#'
}
