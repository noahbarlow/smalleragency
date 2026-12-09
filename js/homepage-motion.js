(() => {
  const page = document.body;
  requestAnimationFrame(() => page.classList.add('ready'));

  const proof = document.querySelector('.sequence-feature-media');
  const stage = proof.querySelector('.proof-aperture');
  const status = proof.querySelector('[data-proof-status]');
  const controls = proof.querySelector('.proof-controls');
  const buttons = [...controls.querySelectorAll('button[data-shot]')];
  const hand = stage.querySelector('.proof-image--in-hand');
  const cherry = stage.querySelector('.proof-image--cherry');
  controls.hidden = false;
  let desired = 'hand';
  let secondImage;
  function loadCherry() {
    if (!secondImage) {
      cherry.sizes = cherry.getAttribute('sizes');
      cherry.srcset = cherry.dataset.srcset;
      cherry.src = cherry.dataset.src;
      secondImage = cherry.decode().catch(err => {
        secondImage = undefined;
        cherry.removeAttribute('src');
        cherry.removeAttribute('srcset');
        throw err;
      });
    }
    return secondImage;
  }
  async function selectShot(which) {
    desired = which;
    if(which === 'cherry'){
      stage.setAttribute('aria-busy','true');
      status.textContent = 'Loading Cherry Poppers photograph.';
      try { await loadCherry(); }
      catch{
        if(desired==='cherry'){
          stage.removeAttribute('aria-busy');
          status.textContent = 'Couldn’t load that photograph. Try again.';
        }
        return;
      }
    }
    if (desired !== which) return;
    stage.removeAttribute('aria-busy');
    proof.dataset.supaShot = which;
    for (const v of buttons) v.setAttribute('aria-pressed',String(v.dataset.shot === which));
    hand.setAttribute('aria-hidden',String(which !== 'hand'));
    cherry.setAttribute('aria-hidden',String(which !== 'cherry'));
    status.textContent = which === 'cherry' ? 'Showing Cherry Poppers.' : 'Showing the In hand photograph.';
  }
  for(const b of buttons) b.addEventListener('click',() => selectShot(b.dataset.shot));
  controls.addEventListener('keydown', e => {
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    const index = buttons.indexOf(e.target);
    if(index<0)return;
    e.preventDefault();
    const next = e.key === 'Home' ? buttons[0] : e.key === 'End' ? buttons.at(-1) : buttons[(index+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length];
    next.focus();
    selectShot(next.dataset.shot);
  });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const olive = document.querySelector('.no-one--services');
  const scenes = [olive,proof];
  const nearby = new Set(scenes);
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for(const {target,isIntersecting} of entries)isIntersecting ? nearby.add(target) : nearby.delete(target);
    queue();
  },{rootMargin:'35% 0px 50% 0px'}) : null;
  for(const scene of scenes)observer?.observe(scene);

  let pending = 0;
  const last = new Map();
  const clamp = n => Math.max(0,Math.min(1,n));
  const ease = n => n * n * (3 - 2 * n);
  const unit = (a,u) => a.toFixed(3) + u;
  function set(el, entries){
    const prev=last.get(el)||{};
    for(const [key,value] of Object.entries(entries)) if(prev[key]!==value){
      el.style.setProperty(key,value);
      prev[key]=value;
    }
    last.set(el,prev);
  }
  function paint(){
    pending = 0;
    if(reduced.matches || !nearby.size) return;
    const h = window.innerHeight;
    const narrow = window.innerWidth <= 760;
    const services = nearby.has(olive) ? olive.getBoundingClientRect() : null;
    const print = nearby.has(proof) ? proof.getBoundingClientRect() : null;
    if(services){
      const f=ease(clamp((h-services.top)/(h+services.height)));
      set(olive,{'--olive-x':unit(144*(f-.3)*(narrow?.61:1),'px'),'--olive-y':unit(60*(f-.3),'px'),'--olive-rule':unit(clamp((h*.77-services.top)/(services.height*.79)),'')});
    }
    if(print){
      const d=1-ease(clamp((h*.96-print.top)/(h*.55)));
      set(proof,{
        '--paper-y':unit(d*(narrow?15:27),'px'),'--paper-x':unit(d*(narrow?3:7),'deg'),
        '--paper-yaw':unit(d*(narrow?-2:-6),'deg'),'--paper-z':unit(d*(narrow?-1.9:-3.6),'deg'),
        '--stock-x':unit(d*(narrow?9:26),'px'),'--stock-y':unit(d*(narrow?6:15),'px'),'--stock-z':unit(d*(narrow?1.8:3.9),'deg')
      });
    }
  }
  function queue(){
    if(!pending && !reduced.matches && nearby.size)pending=requestAnimationFrame(paint);
  }
  function allowance(){
    if(reduced.matches){
      if(pending)cancelAnimationFrame(pending);
      pending=0;
      for(const [el,dict] of last)for(const key of Object.keys(dict))el.style.removeProperty(key);
      last.clear();
    }else queue();
  }
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true});
  window.addEventListener('pageshow',queue,{passive:true});
  document.fonts?.ready.then(queue);
  reduced.addEventListener('change',allowance);
  allowance();
})();
