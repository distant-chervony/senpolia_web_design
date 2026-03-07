const tiles = Array.from(document.querySelectorAll('#table-wrapper div img'));

const closeButtons = Array.from(document.querySelectorAll('.close-dialog'));
closeButtons.forEach(btn => btn.addEventListener('click', event => event.target.parentElement.parentElement.close()));

tiles.forEach(tile => tile.addEventListener('click', event => {
  switch (event.target.parentElement.id) {
    case 'web-dev-skills':
      switch (event.target.id) {
        case 'html':
          document.getElementById('html-dialog').showModal();
          break;
        case 'css':
          document.getElementById('css-dialog').showModal();
          break;
        case 'js':
          document.getElementById('js-dialog').showModal();
          break;
      }
      break;
    case 'coding-skills':
      switch (event.target.id) {
        case 'python':
          document.getElementById('python-dialog').showModal();
          break;
        case 'ruby':
          document.getElementById('ruby-dialog').showModal();
          break;
        case 'bash':
          document.getElementById('bash-dialog').showModal();
          break;
      }
      break;
    case 'other-skills':
      switch (event.target.id) {
        case 'arch':
          document.getElementById('arch-dialog').showModal();
          break;
        case 'debian':
          document.getElementById('debian-dialog').showModal();
          break;
        case 'neovim':
          document.getElementById('neovim-dialog').showModal();
          break;
        case 'git':
          document.getElementById('git-dialog').showModal();
          break;
        case 'markdown':
          document.getElementById('markdown-dialog').showModal();
          break;
      }
  }
}));

document.addEventListener('keydown', ev => {
  if (ev.key === 'Enter' || ev.key === ' ') {
    ev.preventDefault();
    
    if (document.activeElement) {
      document.activeElement.click();
    }
  }
});
