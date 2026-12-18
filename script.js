const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const closeButton = lightbox.querySelector('.lightbox-close');

document.querySelectorAll('.zoomable').forEach((image) => {
  image.addEventListener('click', () => {
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.toggle('is-editorial', Boolean(image.closest('.editorial')));
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('is-open', 'is-editorial');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

closeButton.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
    closeLightbox();
  }
});


// Keep short Russian prepositions/conjunctions with the following word
// to avoid typographic "hanging" words at the end of a line.
(function keepShortWordsTogether() {
  const shortWords = /^(а|в|во|и|к|ко|на|но|о|об|от|по|с|со|у|из|за|до|без|для|при|про|над|под|перед|между|через|после)$/i;
  const targets = document.querySelectorAll('h1, h2, .intro');

  targets.forEach((element) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((node) => {
      if (!node.nodeValue.trim()) return;
      const parts = node.nodeValue.split(/(\s+)/);
      const fragment = document.createDocumentFragment();

      for (let i = 0; i < parts.length; i++) {
        if (/^\s+$/.test(parts[i]) && i > 0 && i < parts.length - 1) {
          const prev = parts[i - 1].trim();
          const next = parts[i + 1].trim();
          if (shortWords.test(prev) && next) {
            fragment.appendChild(document.createTextNode('\u00A0'));
            continue;
          }
        }
        if (parts[i]) fragment.appendChild(document.createTextNode(parts[i]));
      }
      node.parentNode.replaceChild(fragment, node);
    });
  });
})();
