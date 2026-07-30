document.querySelectorAll('.tasks button').forEach((button) => {
  button.addEventListener('click', () => {
    const task = button.closest('li');
    task.classList.toggle('done');
    button.textContent = task.classList.contains('done') ? '✓' : '';
  });
});

document.querySelector('.play').addEventListener('click', (event) => {
  event.currentTarget.textContent = event.currentTarget.textContent === '▶' ? 'Ⅱ' : '▶';
});
