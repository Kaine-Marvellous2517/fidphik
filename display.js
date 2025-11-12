// menu button
let bodyTag = document.querySelector('body');
let menuBtn = document.querySelector('.menu-btn');
let menu = document.querySelector('.menu');
if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    if (menu.style.display === 'flex') {
      menu.style.display = 'none';
      menuBtn.style.color = 'black';
      menuBtn.innerHTML = '&#9776;';
    } else {
      menu.style.display = 'flex';
      menuBtn.style.color = 'red';
      menuBtn.innerHTML = '&times;';
    }
  })
}
/* display and responsiveness starts here */
// window onload
if (window.innerWidth < 1024) {
  bodyTag.style.paddingLeft = '0'
  menu.style.display = 'none';
  menuBtn.style.color = 'black';
  menuBtn.innerHTML = '&#9776;';
  menuBtn.style.display = 'inline';
} else if (window.innerWidth >= 1024) {
  bodyTag.style.paddingLeft = '240px'
  menu.style.display = 'flex';
  menuBtn.style.color = 'red';
  menuBtn.innerHTML = '&times;';
  menuBtn.style.display = 'none';
}
// window onresize
window.addEventListener('resize', () => {
  if (window.innerWidth < 1024) {
    bodyTag.style.paddingLeft = '0'
    menu.style.display = 'none';
    menuBtn.style.color = 'black';
    menuBtn.innerHTML = '&#9776;';
    menuBtn.style.display = 'inline';
  } else if (window.innerWidth >= 1024) {
    bodyTag.style.paddingLeft = '240px'
    menu.style.display = 'flex';
    menuBtn.style.color = 'red';
    menuBtn.innerHTML = '&times;';
    menuBtn.style.display = 'none';
  }
})
