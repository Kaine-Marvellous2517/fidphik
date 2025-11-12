// go back to the top of the page
let backToTopButton = document.querySelector('.back-to-top-btn');
backToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
})
window.addEventListener('scroll', () => {
  if (window.scrollY >= 400) {
    backToTopButton.style.display = 'block';
  } else {
    backToTopButton.style.display = 'none';
  }
});