const logos = Array.from(document.querySelectorAll('#table-wrapper img'));
let framesToSkip;

logos.forEach(logo => logo.addEventListener('mouseenter', event => {
  framesToSkip = 15;

  const scaleAnim = event.target.animate([
    {transform: 'scale(1)'},
    {transform: 'scale(1.1)'}
  ], {
    duration: 500,
    easing: 'ease-out',
  });
  scaleAnim.onfinish = () => {
    event.target.style.transform = 'scale(1.1)';
    scaleAnim.cancel()
  };
}))

logos.forEach(logo => logo.addEventListener('mousemove', event => {
  if (framesToSkip > 0) {framesToSkip--; return;}

  const et = event.target;
  const rect = et.getBoundingClientRect();

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  const x = event.clientX;
  const y = event.clientY;

  const offsetX = x - centerX;
  const offsetY = y - centerY;

  et.style = `transform: rotate3d(1, 0, 0, ${offsetY}deg) rotate3d(0, 1, 0, ${offsetX}deg) scale(1.1);`
}));


logos.forEach(logo => logo.addEventListener('mouseleave', event => {
  const animation = [
    {transform: `${event.target.style.transform}`},
    {transform: 'rotate(0) scale(1)'}
  ]
  const options = {
    duration: 500,
    easing: 'ease-out',
  }

  const anim = event.target.animate(animation, options);
  anim.onfinish = () => {
    event.target.style.transform = '';
    anim.cancel()
  }
}));
