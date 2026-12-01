const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const narrowScreen = window.matchMedia('(max-width: 40rem)');

function setMenu(open) {
  navigation.hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
}

function syncNavigation() {
  menu.hidden = !narrowScreen.matches;
  setMenu(!narrowScreen.matches);
}

menu.addEventListener('click', () => setMenu(navigation.hidden));

navigation.addEventListener('click', (event) => {
  if (narrowScreen.matches && event.target.closest('a')) {
    setMenu(false);
  }
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && narrowScreen.matches && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});

narrowScreen.addEventListener('change', syncNavigation);
syncNavigation();
