const root = document.documentElement;
const toggle = document.querySelector('header button');
function setLanguage(language) {
  root.lang = language;
  root.dir = language === 'fa' ? 'rtl' : 'ltr';
}
setLanguage(new URLSearchParams(location.search).get('lang') === 'fa' ? 'fa' : 'en');
toggle.addEventListener('click', () => {
  setLanguage(root.lang === 'en' ? 'fa' : 'en');
  const url = new URL(location.href);
  url.searchParams.set('lang', root.lang);
  history.replaceState(null, '', url);
});
