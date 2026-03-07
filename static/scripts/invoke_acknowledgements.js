const ackBtn = document.querySelector('#acknowledgements');
const ackDlg = document.querySelector('#acknowledgements-dialog');
const closeBtn = document.querySelector('#ack-close');

ackBtn.addEventListener('click', () => ackDlg.showModal());
closeBtn.addEventListener('click', () => ackDlg.close());
