const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.box').forEach(box => {
  box.addEventListener('click', () => {
    const id = box.dataset.modal;
    modalTitle.textContent = `Área ${id}`;
    modal.style.display = 'flex';
  });
});

closeBtn.onclick = () => {
  modal.style.display = 'none';
};

window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
};