// 后台服务脚本
chrome.runtime.onInstalled.addListener(() => {
  console.log('智能体插件已安装');
  
  // 初始化存储
  chrome.storage.sync.set({
    rules: [],
    templates: {},
    settings: {
      autoFill: true,
      autoClick: false,
      showNotifications: true
    }
  });
});

// 监听快捷键
chrome.commands.onCommand.addListener((command) => {
  if (command === 'toggle-agent') {
    // 向当前标签页发送消息
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      if (tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, {action: 'toggleAgent'});
      }
    });
  }
});

// 监听扩展图标点击
chrome.action.onClicked.addListener((tab) => {
  // 向当前标签页发送消息
  chrome.tabs.sendMessage(tab.id, {action: 'toggleAgent'});
});

// 处理来自内容脚本的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveRule') {
    chrome.storage.sync.get(['rules'], (data) => {
      const rules = data.rules || [];
      rules.push(request.rule);
      chrome.storage.sync.set({rules: rules}, () => {
        sendResponse({success: true});
      });
    });
    return true; // 保持消息通道开放
  }
});