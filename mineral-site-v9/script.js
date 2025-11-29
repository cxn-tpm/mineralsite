document.addEventListener('DOMContentLoaded', () => {
  const archiveList = document.getElementById('archiveList');
  const mineralList = document.getElementById('mineralList');
  const player = document.getElementById('player');

  for (let i = 1; i <= 8; i++) {
    const li = document.createElement('li');
    li.textContent = `Archive ${i}`;
    li.dataset.src = `Videos/archive${i}.mp4`;
    archiveList.appendChild(li);
  }

  for (let i = 1; i <= 80; i++) {
    const li = document.createElement('li');
    li.textContent = `Mineral ${i}`;
    li.dataset.src = `Videos/mineral${i}.mp4`;
    mineralList.appendChild(li);
  }

  function attachListeners(list) {
    const items = list.querySelectorAll('li');
    items.forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('li').forEach(x => x.classList.remove('active'));
        item.classList.add('active');

        player.src = item.dataset.src;
        player.play().catch(() => {});
      });
    });
  }

  attachListeners(archiveList);
  attachListeners(mineralList);
});