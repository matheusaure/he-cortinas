const telefone = '5542999185668'
const mensagem = 'Olá! Gostaria de solicitar um orçamento para cortinas ou persianas sob medida.'
const all = selector => [...document.querySelectorAll(selector)]
const one = selector => document.querySelector(selector)
for(const a of all('.zap')){
  a.href = 'https://wa.me/'+telefone+'?text='+encodeURIComponent(mensagem)
  a.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"><use href="#wa"/></svg>')
}
const menu = one('#menu')
const abrir = valor => menu.setAttribute('aria-expanded',valor)
menu.onclick = () => abrir(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click',e=>{if(!menu.contains(e.target)) abrir(false)})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    abrir(false)
    menu.focus()
  }
})
const tabs = all('[role=tab]')
const painel = one('#painel')
const sala = painel.innerHTML
function selecionar(tab){
  for(const item of tabs){
    item.tabIndex = item===tab ? 0 : -1
    item.setAttribute('aria-selected',item===tab)
  }
  painel.setAttribute('aria-labelledby',tab.id)
  painel.innerHTML = tab.id==='sala' ? sala : '<figure><img src="assets/ilustracoes/quarto.webp" alt="Quarto com cortinas de linho bege"><span>Ilustração por IA</span></figure><div><h3>Na hora de descansar</h3><p>Se a claridade da manhã interrompe o sono, considere tecidos mais densos. O nível de escurecimento depende do tecido e do modelo.</p></div>'
  painel.querySelectorAll('figure,div').forEach(el=>el.classList.add('show'))
}
tabs.forEach((tab,i)=>{
  tab.onclick=()=>selecionar(tab)
  tab.onkeydown=e=>{
    const next={ArrowLeft:1-i,ArrowRight:1-i,Home:0,End:1}[e.key]
    if(next===undefined)return
    e.preventDefault()
    tabs[next].focus()
    selecionar(tabs[next])
  }
})

// Reinicia as entradas apenas após o elemento sair por baixo da tela.
const entradas = all('h2, .lista article, li, [role=tablist], #painel>div, #produtos h3, section:not(.hero) p, section:not(.hero) .zap, section:not(.hero) figure, footer>*')
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const {target,isIntersecting,boundingClientRect} of entries) {
      if (isIntersecting) target.classList.add('show')
      else if (boundingClientRect.top >= innerHeight) target.classList.remove('show')
    }
  })
  entradas.forEach(el => observer.observe(el))
}
