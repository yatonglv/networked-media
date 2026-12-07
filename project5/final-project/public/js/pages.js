const pages = document.querySelectorAll('.page');
const pageButton = document.querySelector('#page-button');

// switch page 1and2
pageButton.addEventListener('click', () => {
  pages[0].classList.toggle('show');
  pages[1].classList.toggle('show');
  if (pages[1].classList.contains('show')) {
    pageButton.textContent = '← Back to page 1';
  } else {
    pageButton.textContent = 'Next page →';
  }
});

// when page full, stop
pages.forEach((page) => {
  page.addEventListener('input', () => {
    while (page.scrollHeight > page.clientHeight) {
      page.value = page.value.slice(0, -1);
    }
  });
});