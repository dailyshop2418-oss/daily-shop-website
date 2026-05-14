const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    navToggle.classList.toggle('open');
  });
}

const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    navToggle.classList.toggle('open');
  });
}

// Hide hero placeholder when screenshot loads
const screenshotImg = document.querySelector('.mockup-screen img');
const screenshotPlaceholder = document.querySelector('.app-screen-placeholder');
if (screenshotImg && screenshotPlaceholder) {
  screenshotImg.addEventListener('load', () => {
    screenshotPlaceholder.style.display = 'none';
  });
  screenshotImg.addEventListener('error', () => {
    screenshotPlaceholder.style.display = 'grid';
  });
}

// Hide gallery placeholders when images load
const galleryImages = document.querySelectorAll('.gallery-card img');
galleryImages.forEach((img) => {
  const placeholder = img.previousElementSibling;
  img.addEventListener('load', () => {
    if (placeholder && placeholder.classList.contains('gallery-placeholder')) {
      placeholder.style.display = 'none';
    }
  });
  img.addEventListener('error', () => {
    if (placeholder && placeholder.classList.contains('gallery-placeholder')) {
      placeholder.style.display = 'grid';
    }
  });
});

// Hide preview placeholders when images load
const previewImages = document.querySelectorAll('.download-preview img, .glass-panel img');
previewImages.forEach((img) => {
  const placeholder = img.previousElementSibling;
  img.addEventListener('load', () => {
    if (placeholder && placeholder.classList.contains('preview-placeholder')) {
      placeholder.style.display = 'none';
    }
  });
  img.addEventListener('error', () => {
    if (placeholder && placeholder.classList.contains('preview-placeholder')) {
      placeholder.style.display = 'grid';
    }
  });
});

const scrollReveal = () => {
  const sections = document.querySelectorAll('section');
  const revealPoint = window.innerHeight * 0.85;
  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    if (top < revealPoint) {
      section.classList.add('revealed');
    }
  });
};

window.addEventListener('scroll', scrollReveal);
window.addEventListener('load', scrollReveal);
