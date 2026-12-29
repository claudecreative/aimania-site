/* 見本：購入の画面には進まない */
const dialog = document.querySelector('#dl');
document.querySelector('.bt').addEventListener('click', () => dialog.showModal());
dialog.addEventListener('click', event => { if (event.target === dialog || event.target.closest('button')) dialog.close(); });
