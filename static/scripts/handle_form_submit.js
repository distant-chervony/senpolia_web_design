const inputs = Array.from(document.querySelectorAll('form input, form textarea'));
const shadows = {
  success: 'inset 0px 0px 12px darkgreen, 0px 0px 12px darkgreen',
  failure: 'inset 0px 0px 12px darkred, 0px 0px 12px darkred'
};

inputs.forEach(inputArea => inputArea.addEventListener('change', ev => {
  const et = ev.target;

  switch (et.id) {
    case 'name':
      /^.+/.test(et.value) ? et.style.boxShadow = shadows.success : et.style.boxShadow = shadows.failure;
      break;

    case 'email':
      et.checkValidity() && et.value.length > 0 ? et.style.boxShadow = shadows.success : et.style.boxShadow = shadows.failure;
      break;
    case 'message':
      et.value.length >= 20 ? et.style.boxShadow = shadows.success : et.style.boxShadow = shadows.failure;;
      break;
  }
}));

const form = document.querySelector('form');
form.addEventListener('submit', ev => {
  ev.preventDefault();

  const formMessage = document.createElement('pre');
  formMessage.style.fontSize = 'clamp(17px, 3.1vw, 20px)';
  formMessage.style.textShadow = '0.15em 0.15em darkred, 0.17em 0.17em darkred, 0.18em 0.18em darkblue, 0.2em 0.2em darkblue, 0.21em 0.21em darkgreen, 0.23em 0.23em darkgreen';
  formMessage.style.textAlign = 'center';
  formMessage.setAttribute('id', 'form-message');

  if (isValid(validate())) {
    const formData = new FormData(form);
    fetch('/', {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams(formData).toString()
    })
    .then(() => formMessage.textContent = 'Transmission successful.\nSignal received and decoded')
    .catch(() => formMessage.textContent = 'Server anomaly detected.\nSignal lost beyond the relay')
    .finally(() => form.reset());
  } else {
    formMessage.textContent = 'Signal malformed.\nInput fields contain invalid data';
    form.reset();
  }

  if (document.querySelector('#form-message')) document.querySelector('#form-message').remove();

  const btn = document.querySelector('main button');
  btn.insertAdjacentElement('beforebegin', formMessage);
  formMessage.animate(
    [
      {opacity: 0},
      {opacity: 1}
    ],
    {
      duration: 1000,
      fill: 'forwards',
      easing: 'ease-out'
    }
  )
})

function validate() {
  return {
    name: /^.+/.test(inputs[0].value) ? true : false,
    email: inputs[1].checkValidity() && inputs[1].value.length > 0 ? true : false,
    message: inputs[2].value.length >= 20 ? true : false
  }
}

function isValid(obj) {
  return Object.values(obj).filter(item => item !== null).every(Boolean) ? true : false;
}
