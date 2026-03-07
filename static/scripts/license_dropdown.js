const ackButtons = Array.from(document.querySelectorAll('.acknowledgements-buttons'));

const ackDialog = document.querySelector('#acknowledgements-dialog');

ackButtons.forEach(btn => {
  btn.addEventListener('click', event => {
    const et = event.currentTarget;
    const bk = et.nextElementSibling.firstElementChild;
    let animation;

    et.classList.toggle('ack-opened');

    if (et.classList.contains('ack-opened')) {
      if (ackButtons.indexOf(et) & 1 === 1) {
        et.animate(
          [
            {transform: 'translateX(0)'},
            {transform: `translateX(${(ackDialog.getBoundingClientRect().width / 2) - (ackButtons[0].getBoundingClientRect().width / 2)}px)`}
          ],{
            duration: 400,
            easing: 'ease-out',
            fill: 'forwards'
          }
        )
        .finished.then(() => {
          bk.style.display = 'block';
          bk.animate(
            [
              {transform: 'translateY(-25%)'},
              {transform: 'translateY(25%)'},
              {transform: 'translateY(0)'}
            ],
            {duration: 550, easing: 'ease-out'}
          )
        })
      } else {
        et.animate(
          [
            {transform: 'translateX(0)'},
            {transform: `translateX(-${(ackDialog.getBoundingClientRect().width / 2) - (ackButtons[0].getBoundingClientRect().width / 2)}px)`}
          ],{
            duration: 400,
            easing: 'ease-out',
            fill: 'forwards'
          }
        )
        .finished.then(() => {
          bk.style.display = 'block';
          bk.animate(
            [
              {transform: 'translateY(-25%)'},
              {transform: 'translateY(25%)'},
              {transform: 'translateY(0)'}
            ],
            {duration: 550, easing: 'ease-out'}
          )
        })
      }
    } else {
      if (ackButtons.indexOf(et) & 1 === 1) {
        et.animate(
          [
            {transform: `translateX(${(ackDialog.getBoundingClientRect().width / 2) - (ackButtons[0].getBoundingClientRect().width / 2)}px)`},
            {transform: 'translateX(0)'}
          ],{
            duration: 400,
            easing: 'ease-in',
            fill: 'forwards'
          }
        )
        .finished.then(() => {
          bk.animate(
          [
            {transform: 'translateY(0)'},
            {transform: 'translateY(25%)'},
            {transform: 'translateY(-100%)'}
          ],
            {duration: 400, easing: 'ease-in'}
          )
          .finished.then(() => bk.style.display = 'none');
        })
      } else {
        et.animate(
          [
            {transform: `translateX(-${(ackDialog.getBoundingClientRect().width / 2) - (ackButtons[0].getBoundingClientRect().width / 2)}px)`},
            {transform: 'translateX(0)'}
          ],{
            duration: 400,
            easing: 'ease-in',
            fill: 'forwards'
          }
        )
        .finished.then(() => {
          bk.animate(
          [
            {transform: 'translateY(0)'},
            {transform: 'translateY(25%)'},
            {transform: 'translateY(-100%)'}
          ],
            {duration: 400, easing: 'ease-in'}
          )
          .finished.then(() => bk.style.display = 'none');
        })
      }
    }
  })
});

ackButtons.forEach(btn => {
  btn.addEventListener('mouseenter', ev => {
    const et = ev.currentTarget;
    if (et.classList.contains('ack-opened')) return;
    if (ackButtons.indexOf(et) & 1 === 1) {
      et.animate(
        [
          {transform: 'translateX(0)'},
          {transform: 'translateX(3%)'}
        ], {
          duration: 400,
          easing: 'ease-in',
          fill: 'forwards'
        }
      )
    } else {
      et.animate(
        [
          {transform: 'translateX(0)'},
          {transform: 'translateX(-3%)'}
        ], {
          duration: 400,
          easing: 'ease-in',
          fill: 'forwards'
        }
      )
    }
  })
});

ackButtons.forEach(btn => {
  btn.addEventListener('mouseleave', ev => {
    const et = ev.currentTarget;
    if (et.classList.contains('ack-opened')) return;
    if (ackButtons.indexOf(et) & 1 === 1) {
      et.animate(
        [
          {transform: 'translateX(3%)'},
          {transform: 'translateX(0)'}
        ], {
          duration: 400,
          easing: 'ease-in',
          fill: 'forwards'
        }
      )
    } else {
      et.animate(
        [
          {transform: 'translateX(-3%)'},
          {transform: 'translateX(0)'}
        ], {
          duration: 400,
          easing: 'ease-in',
          fill: 'forwards'
        }
      )
    }
  })
});
