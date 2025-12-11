// safer, robust implementation

// elements
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('navLinks');
const filterBtns = document.querySelectorAll('.filter-btn');
const images = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

// 1) Mobile menu toggle using class
if (menuBtn){
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

// 2) Filter logic
function filterImages(category, btnEl){
  // handle active class
  if (btnEl){
    filterBtns.forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }

  images.forEach(img => {
    // contains category?
    if (category === 'all' || img.classList.contains(category)){
      img.classList.remove('hidden');
      img.style.display = ''; // ensure displayed (for layout)
    } else {
      img.classList.add('hidden');
      // keep in layout: we keep element but hide via opacity + pointer-events
    }
  });
}

// attach click to each filter button (progressive enhancement)
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.getAttribute('data-cat') || 'all';
    filterImages(cat, btn);
  });
});

// 3) Lightbox open/close
function openLightbox(src){
  lightboxImg.src = src;
  lightbox.style.display = 'flex';
  lightbox.setAttribute('aria-hidden','false');
}

// clicking an image opens lightbox
images.forEach(img => {
  img.addEventListener('click', () => openLightbox(img.src));
});

// close handlers
function closeLightbox(){
  lightbox.style.display = 'none';
  lightboxImg.src = '';
  lightbox.setAttribute('aria-hidden','true');
}
lightboxClose.addEventListener('click', closeLightbox);

// prevent closing when clicking image itself
lightboxImg.addEventListener('click', (e) => e.stopPropagation());

// clicking outside the image (on overlay) closes
lightbox.addEventListener('click', closeLightbox);

// initialize: show all
filterImages('all');
