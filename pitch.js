const picker = document.getElementById('city-picker');
const cityImage = document.getElementById('city-image');
const cityButton = document.getElementById('city-image-button');
picker.addEventListener('change', () => {
  const name = picker.selectedOptions[0].textContent;
  const source = 'assets/' + picker.value + '.svg';
  cityImage.src = source;
  cityImage.alt = name + ' City Rescue board artwork';
  cityButton.dataset.zoom = source;
  cityButton.dataset.caption = name + ' City Rescue — board artwork from the game repository';
  cityButton.setAttribute('aria-label', 'Enlarge ' + name + ' City Rescue board');
  document.getElementById('city-caption').textContent = name + ' · Board artwork from City Rescue';
});
const themes = {
  space: ['SPACE STATION', 'Explore the station’s inner and outer rings through its corridors.', 'Roll, move and use corridors to switch rings.', 'Three red cases solved? Return to the Shuttle Dock.'],
  city: ['CITY RESCUE', 'Explore the city’s inner and outer routes through its named connectors.', 'Roll, move and use connectors to switch routes.', 'Three red cases solved? Return to Finish.']
};
document.querySelectorAll('[data-theme]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-theme]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  ['logic-theme', 'logic-setting', 'route-copy', 'finish-copy'].forEach((id, i) => { document.getElementById(id).textContent = themes[button.dataset.theme][i]; });
}));
const viewer = document.getElementById('image-viewer');
document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
  const image = document.getElementById('viewer-image');
  image.src = button.dataset.zoom;
  image.alt = button.dataset.caption;
  document.getElementById('image-title').textContent = button.dataset.caption.split(' — ')[0];
  document.getElementById('viewer-caption').textContent = button.dataset.caption;
  viewer.showModal();
}));
document.getElementById('close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) { const r = viewer.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) viewer.close(); } });
document.getElementById('print-pitch').addEventListener('click', () => window.print());
