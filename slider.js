for (const input of document.querySelectorAll('.slider input[type="range"]')) {
  const rail = input.closest('.rail');

  function updateFill() {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const ratio = max > min ? (input.valueAsNumber - min) / (max - min) : 0;
    // Native range controls reserve half a thumb at each end.
    const center = `calc(${ratio * 100}% + ${0.5 - ratio} * var(--thumb))`;
    rail.style.setProperty('--position', center);
  }

  input.addEventListener('input', updateFill);
  updateFill();
}
