const get = id => document.getElementById(id)
const post = get('post')
const message = get('message')
function refresh() {
  const length = Array.from(post.value).length
  get('count').textContent = length + (length === 1 ? ' character' : ' characters')
  get('copy').disabled = get('save').disabled = !post.value.trim()
  message.textContent = ''
}
post.oninput = refresh
refresh()
get('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(post.value)
    message.textContent = 'Copied to clipboard.'
  } catch {
    post.select()
    message.textContent = 'Text selected. Use your device’s Copy command.'
  }
}
get('save').onclick = () => {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([post.value], {type:'text/plain;charset=utf-8'}))
  link.download = get('channel').value + '-draft.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}
