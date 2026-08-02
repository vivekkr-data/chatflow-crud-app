document.querySelectorAll('[data-confirm]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    if (!window.confirm(form.dataset.confirm)) event.preventDefault();
  });
});

const textarea = document.querySelector('textarea[maxlength]');
const counter = document.querySelector('[data-character-count]');
if (textarea && counter) {
  const updateCount = () => { counter.textContent = `${textarea.value.length} / ${textarea.maxLength}`; };
  textarea.addEventListener('input', updateCount);
  updateCount();
}
