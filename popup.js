document.addEventListener('DOMContentLoaded', () => {
  // 加载设置
  chrome.storage.sync.get(['settings'], (data) => {
    const settings = data.settings || {};
    document.getElementById('autoFill').checked = settings.autoFill || true;
    document.getElementById('showNotifications').checked = settings.showNotifications || true;
  });

  // 打开智能体按钮
  document.getElementById('openAgent').addEventListener('click', () => {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      if (tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, {action: 'toggleAgent'}, (response) => {
          if (chrome.runtime.lastError) {
            document.getElementById('status').textContent = '请刷新页面后重试';
          }
        });
      }
    });
  });

  // 管理规则按钮
  document.getElementById('manageRules').addEventListener('click', () => {
    chrome.tabs.create({url: chrome.runtime.getURL('rules.html')});
  });

  // 保存设置
  document.getElementById('autoFill').addEventListener('change', saveSettings);
  document.getElementById('showNotifications').addEventListener('change', saveSettings);
});

function saveSettings() {
  const settings = {
    autoFill: document.getElementById('autoFill').checked,
    showNotifications: document.getElementById('showNotifications').checked
  };
  
  chrome.storage.sync.set({settings}, () => {
    document.getElementById('status').textContent = '设置已保存';
    setTimeout(() => {
      document.getElementById('status').textContent = '就绪';
    }, 2000);
  });
}