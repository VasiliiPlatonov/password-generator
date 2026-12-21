const sets = { letters: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', digits: '0123456789', special: '!@#$%^&*()-_=+[]{};:,.?' };
const randomIndex = (size) => {
  const buffer = new Uint32Array(1);
  const limit = Math.floor(2 ** 32 / size) * size;
  do { crypto.getRandomValues(buffer); } while (buffer[0] >= limit);
  return buffer[0] % size;
};
function generatePassword(length, groups) {
  if (!Number.isInteger(length) || length < 4 || length > 128 || groups.length === 0) throw new Error('Укажите длину от 4 до 128 и выберите хотя бы один тип символов.');
  const all = groups.join('');
  const password = groups.map(group => group[randomIndex(group.length)]);
  while (password.length < length) password.push(all[randomIndex(all.length)]);
  for (let i = password.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [password[i], password[j]] = [password[j], password[i]];
  }
  return password.join('');
}
const form = document.querySelector('form');
const result = document.querySelector('#result');
const copy = document.querySelector('#copy');
const status = document.querySelector('#status');
form.addEventListener('submit', event => {
  event.preventDefault();
  const groups = [...form.querySelectorAll('input[type=checkbox]:checked')].map(input => sets[input.value]);
  try {
    result.value = generatePassword(Number(document.querySelector('#length').value), groups);
    copy.disabled = false;
    status.textContent = 'Пароль готов.';
  } catch (error) {
    result.value = '';
    copy.disabled = true;
    status.textContent = error.message;
  }
});
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(result.value); status.textContent = 'Пароль скопирован.'; }
  catch { result.select(); status.textContent = 'Выделили пароль — скопируйте его вручную.'; }
});
