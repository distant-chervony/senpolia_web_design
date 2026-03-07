const navMenu = document.querySelectorAll('#table-wrapper div:not(.dialog-wrapper, .dialog-headers-wrapper)');
const menuButtons = document.querySelectorAll('main nav button');

menuButtons[0].classList.add('active');
menuButtons.forEach(menuBtn => {
  menuBtn.addEventListener('click', event => {
    if (event.target.classList.contains('active')) return;
    switch (event.target.id) {
      case 'web-dev-skills-button':
        const webdev = navMenu[0];
        navMenu.forEach(element => element.style.display = 'none');
        menuButtons.forEach(btn => btn.className = '');
        event.target.classList.add('active');
        webdev.style.display = 'flex';
        break;

      case 'coding-skills-button':
        const coding = navMenu[1];
        navMenu.forEach(element => element.style.display = 'none');
        menuButtons.forEach(btn => btn.className = '');
        event.target.classList.add('active');
        coding.style.display = 'flex';
        break;

      case 'other-skills-button':
        const other = navMenu[2];
        navMenu.forEach(element => element.style.display = 'none');
        menuButtons.forEach(btn => btn.className = '');
        event.target.classList.add('active');
        other.style.display = 'flex';
        break;
    }
  })
});
