const picker = document.querySelector('#language');
const languages = ['ja', ...["en", "ar", "zh-Hans", "zh-Hant", "ko", "es", "eo"]];
const storageKey = 'toreki-language';
const sharedKey = 'ec2045-basic-language';

function browserLanguage() {
  for (const preference of navigator.languages || [navigator.language]) {
      const locale = String(preference).toLowerCase();
      const base = locale.split('-')[0];
      const key = base === 'zh' ? (/^zh-(?:hant|tw|hk|mo)(?:-|$)/.test(locale) ? 'zh-Hant' : 'zh-Hans') : base;
      if (languages.includes(key)) return key;
    }
    return 'en';
}

function preference() {
  const fromUrl = new URL(location.href).searchParams.get('lang');
  if (languages.includes(fromUrl)) return fromUrl;
  try {
    return localStorage.getItem(sharedKey) || localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

let active = document.documentElement.lang;
let request = 0;

async function translate(lang, save = false) {
  const id = ++request;
  const response = await fetch('lang/' + document.body.dataset.site + '/' + lang + '.lang?v=20261230-locales');
  if (!response.ok) throw new Error('Translation unavailable: ' + lang);
  const dict = await response.json();
  if (id !== request) return;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    if (Object.hasOwn(dict, element.dataset.i18n)) element.textContent = dict[element.dataset.i18n];
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = dict.pageTitle;
  picker.value = active = lang;
  document.dispatchEvent(new CustomEvent('toreki-language', {detail: {lang, dict}}));
  if (save) {
    try {
      localStorage.setItem(storageKey, lang);
      localStorage.setItem(sharedKey, lang);
    } catch {}
  }
}

const saved = preference();
translate(languages.includes(saved) ? saved : browserLanguage()).catch(() => { picker.value = active; });
picker.addEventListener('change', () => translate(picker.value, true).catch(() => { picker.value = active; }));
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('[data-category]').forEach(x=>x.hidden=b.dataset.filter!=='all'&&x.dataset.category!==b.dataset.filter)}));document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('#os-demo').dataset.view=b.dataset.mode;}));
