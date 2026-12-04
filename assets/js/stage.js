/* Case study 3D stage: scale the 1600x900 canvas to fit, tilt with the pointer, float the phones */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelectorAll('[data-stage]').forEach(stage => {
    const canvas = stage.querySelector('.st-canvas')
    const plane = stage.querySelector('.st-plane')
    const fit = () => {
      const w = stage.clientWidth, h = stage.clientHeight
      if (w / h > 1.7) { canvas.style.transform = 'scale(' + w / 1600 + ')'; return }
      /* narrow (phone) stage: zoom in on the phone group and crop the empty sides */
      const k = h / 900 * 1.12
      canvas.style.transform = 'translate(' + (w / 2 - 720 * k) + 'px,' + (h / 2 - 450 * k) + 'px) scale(' + k + ')'
    }
    fit()
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(stage)
    else addEventListener('resize', fit)
    if (reduce) return
    stage.classList.add('is-live')
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      plane.style.setProperty('--rx', (56 - y * 8) + 'deg')
      plane.style.setProperty('--rz', (-36 + x * 10) + 'deg')
    })
    stage.addEventListener('pointerleave', () => { plane.style.removeProperty('--rx'); plane.style.removeProperty('--rz') })
  })
})()
