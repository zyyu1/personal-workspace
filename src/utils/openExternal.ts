/** Open a blank tab first so the destination never receives an opener. */
export function openExternal(url:string){
  const tab=window.open('about:blank','_blank')
  if(tab===null)return false
  tab.opener=null
  const link=tab.document.createElement('a')
  link.href=url
  link.rel='noreferrer'
  link.click()
  return true
}
