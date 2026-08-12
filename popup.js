// Обработчик клика по кнопке в popup
document.getElementById('toggleTheme').addEventListener('click', async () => {
  // Получаем текущую активную вкладку
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  // Отправляем сообщение content script для переключения темы
  chrome.tabs.sendMessage(tab.id, { action: 'toggleTheme' });
});
