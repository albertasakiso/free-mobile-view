(function () {
  const gotItBtn = document.getElementById('btn-got-it');
  if (gotItBtn) {
    gotItBtn.addEventListener('click', () => {
      if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.getCurrent) {
        chrome.tabs.getCurrent((tab) => {
          if (tab && tab.id) {
            chrome.tabs.remove(tab.id);
          } else {
            window.close();
          }
        });
      } else {
        window.close();
      }
    });
  }

  const extSettingsBtn = document.getElementById('btn-open-ext-settings');
  if (extSettingsBtn) {
    extSettingsBtn.addEventListener('click', () => {
      if (typeof chrome !== 'undefined' && chrome.runtime && chrome.tabs) {
        chrome.tabs.create({ url: 'chrome://extensions/?id=' + chrome.runtime.id });
      }
    });
  }
})();
