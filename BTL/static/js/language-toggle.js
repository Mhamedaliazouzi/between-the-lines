// The stylesheet shows .en-text or .ar-text depending on <html lang>.
function setLanguage(language) {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
}

function toggleLanguage() {
    const language = document.documentElement.lang === 'ar' ? 'en' : 'ar';
    setLanguage(language);
    localStorage.setItem('language', language);
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language } }));
}

setLanguage(localStorage.getItem('language') === 'ar' ? 'ar' : 'en');
