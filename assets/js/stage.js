/* Case study 3D stage: scale the 1600x900 canvas to fit, tilt with the pointer, float the phones */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelectorAll('[data-stage]').forEach(stage => {
    const canvas = stage.querySelector('.st-canvas')
    const plane = stage.querySelector('.st-plane')
    /* Phones and touch screens get the pre-rendered photo of this scene: live 3D
       (preserve-3d, blur, stacked layers) renders unreliably in mobile browsers */
    const still = document.createElement('img')
    const slug = location.pathname.split('/').pop().replace(/\.html$/, '')
    still.className = 'st-still'; still.alt = ''; still.decoding = 'async'
    still.src = '../assets/img/pn/cover-' + slug + '.webp'
    still.onerror = () => { stage.classList.remove('is-still'); still.remove() }
    stage.appendChild(still)
    const small = matchMedia('(hover: none), (max-width: 760px)')
    const mode = () => stage.classList.toggle('is-still', small.matches)
    mode(); small.addEventListener ? small.addEventListener('change', mode) : small.addListener(mode)
    const fit = () => {
      const w = stage.clientWidth, h = stage.clientHeight
      if (w / h > 1.7) { canvas.style.transform = 'scale(' + w / 1600 + ')'; return }
      /* narrow (phone) stage: zoom in on the phone group and crop the empty sides */
      const k = h / 900 * 1.04
      canvas.style.transform = 'translate(' + (w / 2 - 860 * k) + 'px,' + (h / 2 - 470 * k) + 'px) scale(' + k + ')'
    }
    fit()
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(stage)
    else addEventListener('resize', fit)
    if (reduce) return
    stage.classList.add('is-live')
    stage.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return
      const r = stage.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      plane.style.setProperty('--rx', (56 - y * 8) + 'deg')
      plane.style.setProperty('--rz', (-36 + x * 10) + 'deg')
    })
    stage.addEventListener('pointerleave', () => { plane.style.removeProperty('--rx'); plane.style.removeProperty('--rz') })
  })
})()
