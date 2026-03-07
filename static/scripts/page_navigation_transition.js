const buttons = document.querySelectorAll('header nav a');
buttons.forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  const anim = document.querySelector('body').animate(
    [
      {opacity: 1, transform: 'translateX(0)'},
      {opacity: 0, transform: 'translateX(-150%)'}
    ],
    {
      duration: 1000,
      easing: 'linear',
      fill: 'forwards'
    }
  )
  anim.finished.then(() => window.location.href = event.target.href);
}));
