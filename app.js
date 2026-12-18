const version = document.getElementById('version');
const selected = document.getElementById('selected-version');
const message = document.getElementById('message');

version.addEventListener('change', () => {
  selected.textContent = `Minecraft ${version.value}`;
  message.textContent = `Minecraft ${version.value} selected.`;
});

document.getElementById('launch').addEventListener('click', () => {
  message.textContent =
    `Minecraft ${version.value} is selected. The browser runtime is not connected yet, so the game cannot launch from this page.`;
});
