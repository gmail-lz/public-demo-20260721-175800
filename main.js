const timeEl = document.getElementById('time')
const countEl = document.getElementById('count')
const btnEl = document.getElementById('btn')

let count = 0

function renderTime() {
  const now = new Date()
  timeEl.textContent = `当前时间：${now.toLocaleString('zh-CN')}`
}

btnEl?.addEventListener('click', () => {
  count += 1
  countEl.textContent = String(count)
})

renderTime()
setInterval(renderTime, 1000)
