// Переменная для отслеживания состояния темы
let isDarkTheme = false;

// Слушаем сообщения от popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleTheme') {
    toggleTheme();
  }
});

// Функция переключения темы
function toggleTheme() {
  isDarkTheme = !isDarkTheme;
  
  if (isDarkTheme) {
    // Включаем тёмную тему
    document.body.classList.add('dark-lite-theme');
  } else {
    // Выключаем тёмную тему
    document.body.classList.remove('dark-lite-theme');
  }
}
