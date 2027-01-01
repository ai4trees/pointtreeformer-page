document.addEventListener('DOMContentLoaded', function () {
  var slider = document.getElementById('teaser-slider');
  if (!slider) return;

  var range = slider.querySelector('.compare-range');
  range.addEventListener('input', function () {
    slider.style.setProperty('--position', range.value + '%');
  });
});

document.addEventListener('DOMContentLoaded', function () {
  var button = document.getElementById('copy-bibtex');
  var bibtex = document.getElementById('bibtex');
  if (!button || !bibtex || !navigator.clipboard) {
    if (button) button.style.display = 'none';
    return;
  }

  var label = button.querySelector('span:last-child');
  button.addEventListener('click', function () {
    navigator.clipboard.writeText(bibtex.textContent).then(function () {
      label.textContent = 'Copied';
      setTimeout(function () { label.textContent = 'Copy'; }, 2000);
    });
  });
});
