// Moving silk and small flecks of light. Leave the portrait and text uncovered.
(() => {
  const hero = document.querySelector('.hero')
  if (!hero) return
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  canvas.className = 'silk'
  hero.querySelector('.backdrop').append(canvas)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let width, height, running, elapsed = 0, previous = 0, frame, sheen
  const flecks = Array.from({length:56}, () => ({
    x:Math.random(), y:Math.random(), rate:.027+Math.random()*.049,
    phase:Math.random()*6.28, size:.5+Math.random()*1.55
  }))
  function resize(){
    const scale = Math.min(window.devicePixelRatio || 1, 1.6)
    width = hero.clientWidth
    height = hero.clientHeight
    canvas.width = Math.round(width*scale)
    canvas.height = Math.round(height*scale)
    ctx.setTransform(scale,0,0,scale,0,0)
    sheen = ctx.createLinearGradient(0,0,width,0)
    for(const [offset,color] of [[0,'#ffdfad'],[.29,'#d5935a'],[.53,'#ffc888'],[.83,'#ffe1aa'],[1,'#c77e38']])
      sheen.addColorStop(offset,color)
    paint()
  }
  function paint(){
    const t=elapsed, small=width<760
    ctx.clearRect(0,0,width,height)
    ctx.strokeStyle=sheen
    // A varying fan of Bézier curves whose peaks travel independently.
    for(let j=0;j<28;j++){
      const k=j/27
      const u=Math.sin(t*.93+k*1.8), v=Math.cos(t*.8-k*2.4)
      const left=.72+.08*u-.19*k
      const right=.69-.165*k+.085*v
      ctx.globalAlpha=(j===0 || j===27) ? .35 : .07+.085*(1-k)
      ctx.lineWidth=j===0?1.45:.72
      ctx.beginPath()
      ctx.moveTo(-width*.03,height*left)
      ctx.bezierCurveTo(width*.17,height*(left+.16+.13*k),
        width*(.26+.05*v),height*(1.01+.055*u-.095*k),
        width*.54,height*(.85+.043*v+.05*k))
      ctx.bezierCurveTo(width*(.76+.055*u),height*(.68+.15*k+.10*v),
        width*.85,height*(right+.24+.1*u),width*1.04,height*right)
      ctx.stroke()
    }
    for(const f of flecks){
      const y=1-((f.y+t*f.rate)%1)
      const x=f.x+Math.sin(t*.83+f.phase)*.032
      if(y<.56 && (small || x>.53)) continue
      ctx.globalAlpha=(.45+.36*Math.sin(t*1.8+f.phase))*Math.min(1,5*y,6*(1-y))
      ctx.fillStyle='#ffdfa1'
      ctx.beginPath()
      ctx.arc(x*width,y*height,f.size,0,2*Math.PI)
      ctx.fill()
    }
    ctx.globalAlpha=1
  }
  function tick(now){
    if(!running)return
    if(now-previous>=33){
      if(previous)elapsed+=Math.min(now-previous,100)/1000
      previous=now
      paint()
    }
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    const active=!reduced.matches&&!hero.classList.contains('paused')&&!document.hidden
    if(active===running)return
    running=active
    if(running){previous=0;frame=requestAnimationFrame(tick)}
    else cancelAnimationFrame(frame)
  }
  new ResizeObserver(resize).observe(hero)
  new MutationObserver(sync).observe(hero,{attributes:true,attributeFilter:['class']})
  document.addEventListener('visibilitychange',sync)
  reduced.addEventListener('change',sync)
  resize()
  sync()
})()
