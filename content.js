// 创建浮动小精灵
class FloatingAgent {
  constructor() {
    this.agentVisible = false;
    this.agentElement = null;
    this.init();
  }

  init() {
    // 检查是否已存在
    if (document.getElementById('smart-agent-floating')) {
      return;
    }

    // 创建浮动按钮
    this.createFloatingButton();
    
    // 创建智能体界面
    this.createAgentInterface();
    
    // 添加拖拽功能
    this.makeDraggable();
  }

  createFloatingButton() {
    const button = document.createElement('div');
    button.id = 'smart-agent-float-btn';
    button.className = 'smart-agent-float-btn';
    button.innerHTML = '🤖';
    button.title = '智能助手';
    
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleAgent();
    });

    document.body.appendChild(button);
  }
  
  // 在 FloatingAgent 类中添加以下方法
moveToElement(targetSelector) {
    const targetElement = document.querySelector(targetSelector);
    if (!targetElement) {
        this.showMessage('未找到目标元素', 'error');
        return false;
    }

    // 1. 获取目标元素的位置
    const targetRect = targetElement.getBoundingClientRect();
    // 2. 获取悬浮窗自身的尺寸
    const agentRect = this.agentElement.getBoundingClientRect();
    
    // 3. 计算理想的停靠位置（例如：停在目标元素右上方）
    // 这里以停在目标右上角为例，你可以调整逻辑
    let desiredLeft = targetRect.right + window.scrollX + 10; // 右侧10像素处
    let desiredTop = targetRect.top + window.scrollY - agentRect.height / 2; // 垂直居中对其

    // 4. 边界检查，确保不会移出视口
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // 如果右侧空间不足，则停靠在左侧
    if (desiredLeft + agentRect.width > viewportWidth) {
        desiredLeft = targetRect.left + window.scrollX - agentRect.width - 10;
    }
    // 如果上下空间不足，调整到视口内
    desiredTop = Math.max(10, Math.min(desiredTop, viewportHeight - agentRect.height - 10));
    desiredLeft = Math.max(10, Math.min(desiredLeft, viewportWidth - agentRect.width - 10));

    // 5. 执行平滑移动动画
    this.agentElement.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
    this.agentElement.style.transform = `translate(${desiredLeft}px, ${desiredTop}px)`;
    
    // 6. 更新状态显示
    this.showMessage(`已定位到目标元素`, 'info');
    return true;
}

  createAgentInterface() {
    const agent = document.createElement('div');
    agent.id = 'smart-agent-floating';
    agent.className = 'smart-agent-container';
    agent.innerHTML = `
      <div class="smart-agent-header">
        <span class="agent-title">智能助手</span>
        <button class="agent-close">&times;</button>
      </div>
      <div class="agent-content">
        <div class="agent-tabs">
          <button class="tab-btn active" data-tab="fill">填写表单</button>
          <button class="tab-btn" data-tab="click">点击操作</button>
          <button class="tab-btn" data-tab="rules">规则设置</button>
        </div>
        
        <div class="tab-content" id="fill-tab">
          <div class="form-section">
            <h4>自动填写表单</h4>
            <div class="form-group">
              <label>表单类型：</label>
              <select id="form-type">
                <option value="login">登录表单</option>
                <option value="register">注册表单</option>
                <option value="contact">联系表单</option>
                <option value="custom">自定义</option>
              </select>
            </div>
            <div class="form-group">
              <label>数据模板：</label>
              <select id="data-template">
                <option value="test">测试数据</option>
                <option value="personal">个人信息</option>
                <option value="company">公司信息</option>
              </select>
            </div>
            <div class="form-group">
              <label>目标表单：</label>
              <input type="text" id="form-selector" placeholder="form selector or auto">
            </div>
            <button id="fill-form-btn" class="action-btn">开始填写</button>
          </div>
        </div>
        
        <div class="tab-content" id="click-tab" style="display: none;">
          <div class="form-section">
            <h4>按钮点击</h4>
            <div class="form-group">
              <label>按钮选择器：</label>
              <input type="text" id="button-selector" placeholder="button selector">
            </div>
            <div class="form-group">
              <label>点击方式：</label>
              <select id="click-type">
                <option value="click">普通点击</option>
                <option value="double">双击</option>
                <option value="right">右键点击</option>
              </select>
            </div>
            <button id="click-btn" class="action-btn">执行点击</button>
          </div>
        </div>
        
        <div class="tab-content" id="rules-tab" style="display: none;">
          <div class="form-section">
            <h4>规则设置</h4>
            <div class="form-group">
              <label>规则名称：</label>
              <input type="text" id="rule-name" placeholder="规则名称">
            </div>
            <div class="form-group">
              <label>规则描述：</label>
              <textarea id="rule-desc" rows="3"></textarea>
            </div>
            <button id="save-rule" class="action-btn">保存规则</button>
          </div>
        </div>
      </div>
      <div class="agent-footer">
        <span class="status">就绪</span>
      </div>
    `;

    // 添加事件监听
    agent.querySelector('.agent-close').addEventListener('click', () => {
      this.hideAgent();
    });

    agent.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.switchTab(e.target.dataset.tab);
      });
    });

    agent.querySelector('#fill-form-btn').addEventListener('click', () => {
      this.fillForm();
    });

    agent.querySelector('#click-btn').addEventListener('click', () => {
      this.clickButton();
    });

    document.body.appendChild(agent);
    this.agentElement = agent;
  }

  toggleAgent() {
    if (this.agentElement.style.display === 'block') {
      this.hideAgent();
    } else {
      this.showAgent();
    }
  }

  showAgent() {
    if (this.agentElement) {
      this.agentElement.style.display = 'block';
      this.agentVisible = true;
    }
  }

  hideAgent() {
    if (this.agentElement) {
      this.agentElement.style.display = 'none';
      this.agentVisible = false;
    }
  }

  switchTab(tabName) {
    // 更新选项卡
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    
    // 显示对应内容
    document.querySelectorAll('.tab-content').forEach(content => {
      content.style.display = content.id === `${tabName}-tab` ? 'block' : 'none';
    });
  }

 
  autoFillForm(form, type, template) {
    const inputs = form.querySelectorAll('input, select, textarea');
    const testData = this.getTestData(type, template);
    
    inputs.forEach(input => {
      const name = input.name || input.id || input.className;
      if (!name) return;
      
      // 根据输入框类型和名称智能匹配数据
      const lowerName = name.toLowerCase();
      
      if (lowerName.includes('email') || input.type === 'email') {
        input.value = testData.email || 'test@example.com';
      } else if (lowerName.includes('user')) {
        input.value = testData.username || 'testuser';
      } else if (lowerName.includes('pass')) {
        input.value = testData.password || 'Test123!';
      } else if (lowerName.includes('name')) {
        input.value = testData.name || '张三';
      } else if (lowerName.includes('phone') || lowerName.includes('tel')) {
        input.value = testData.phone || '13800138000';
      } else if (input.type === 'text' && !input.value) {
        input.value = testData.default || '测试数据';
      }
    });
  }

// 修改 fillForm 方法
async fillForm() {
    const formType = document.getElementById('form-type').value;
    const template = document.getElementById('data-template').value;
    const selector = document.getElementById('form-selector').value || 'form'; // 默认选择第一个form
    
    // 第一步：移动小精灵到表单附近
    if (!this.moveToElement(selector)) {
        return; // 如果找不到元素，停止执行
    }
    
    // 第二步：等待移动动画完成
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // 第三步：高亮目标表单（视觉反馈）
    const forms = selector ? [document.querySelector(selector)] : document.querySelectorAll('form');
    forms.forEach(form => {
        const originalBorder = form.style.border;
        form.style.border = '2px solid #667eea';
        form.style.transition = 'border 0.3s';
        
        // 填写表单
        this.autoFillForm(form, formType, template);
        
        // 移除高亮
        setTimeout(() => {
            form.style.border = originalBorder;
        }, 2000);
    });
    
    this.showMessage('表单填写完成 ✓', 'success');
}

// 修改 clickButton 方法
async clickButton() {
    const selector = document.getElementById('button-selector').value;
    const clickType = document.getElementById('click-type').value;
    
    if (!selector) {
        this.showMessage('请先输入按钮选择器', 'error');
        return;
    }
    
    // 第一步：移动小精灵到按钮附近
    if (!this.moveToElement(selector)) {
        return;
    }
    
    // 第二步：等待移动动画完成
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // 第三步：高亮并点击按钮
    const buttons = document.querySelectorAll(selector);
    buttons.forEach((button, index) => {
        // 高亮反馈
        const originalBoxShadow = button.style.boxShadow;
        button.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.5)';
        
        // 如果是多个按钮，依次点击（间隔500ms）
        setTimeout(() => {
            this.performClick(button, clickType);
            
            // 移除高亮
            setTimeout(() => {
                button.style.boxShadow = originalBoxShadow;
            }, 1000);
        }, index * 500);
    });
    
    this.showMessage(`已点击 ${buttons.length} 个按钮`, 'success');
}

// 在类中添加探测模式相关方法
enableDetectionMode() {
    this.detectionMode = true;
    this.showMessage('探测模式：请点击页面上的目标元素', 'info');
    
    // 更改光标样式
    document.body.style.cursor = 'crosshair';
    
    // 添加页面点击监听
    this.detectionHandler = (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const element = e.target;
        const selector = this.generateSelector(element);
        
        // 将选择器填入当前活动的输入框
        const activeInput = this.agentElement.querySelector('input[placeholder*="selector"]:focus');
        if (activeInput) {
            activeInput.value = selector;
        }
        
        // 移动小精灵到该元素
        this.moveToElement(selector);
        
        // 退出探测模式
        this.disableDetectionMode();
    };
    
    document.addEventListener('click', this.detectionHandler, { capture: true });
}

disableDetectionMode() {
    this.detectionMode = false;
    document.body.style.cursor = '';
    if (this.detectionHandler) {
        document.removeEventListener('click', this.detectionHandler, { capture: true });
    }
    this.showMessage('探测模式结束', 'info');
}

// 智能生成元素选择器
generateSelector(element) {
    if (element.id) {
        return `#${element.id}`;
    }
    
    // 尝试用类名生成
    if (element.className && typeof element.className === 'string') {
        const classes = element.className.split(' ').filter(c => c.length > 0);
        if (classes.length > 0) {
            return `.${classes[0]}`;
        }
    }
    
    // 回退到标签名+属性
    const tag = element.tagName.toLowerCase();
    const name = element.name ? `[name="${element.name}"]` : '';
    const type = element.type ? `[type="${element.type}"]` : '';
    
    return `${tag}${name}${type}`;
}

// 新增：执行点击的辅助方法
performClick(element, type) {
    switch(type) {
        case 'click':
            element.click();
            break;
        case 'double':
            element.click();
            element.click();
            break;
        case 'right':
            const event = new MouseEvent('contextmenu', {
                bubbles: true,
                cancelable: true,
                view: window,
                button: 2
            });
            element.dispatchEvent(event);
            break;
    }
}

  getTestData(type, template) {
    const dataSets = {
      test: {
        username: 'test_user',
        password: 'Test123!',
        email: 'test@example.com',
        name: '测试用户',
        phone: '13800138000'
      },
      personal: {
        username: 'zhangsan',
        password: 'Zhangsan123!',
        email: 'zhangsan@email.com',
        name: '张三',
        phone: '13912345678',
        address: '北京市朝阳区'
      },
      company: {
        username: 'company_user',
        password: 'Company123!',
        email: 'contact@company.com',
        name: '有限公司',
        phone: '010-88888888',
        company: '测试有限公司'
      }
    };
    
    return dataSets[template] || dataSets.test;
  }

  showMessage(message, type = 'info') {
    const status = this.agentElement.querySelector('.status');
    status.textContent = message;
    status.className = `status ${type}`;
    
    setTimeout(() => {
      status.textContent = '就绪';
      status.className = 'status';
    }, 3000);
  }

  makeDraggable() {
    const header = this.agentElement.querySelector('.smart-agent-header');
    let isDragging = false;
    let offsetX, offsetY;
    
    header.addEventListener('mousedown', (e) => {
      if (e.target.classList.contains('agent-close')) return;
      
      isDragging = true;
      offsetX = e.clientX - this.agentElement.offsetLeft;
      offsetY = e.clientY - this.agentElement.offsetTop;
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    });
    
    const onMouseMove = (e) => {
      if (!isDragging) return;
      this.agentElement.style.left = `${e.clientX - offsetX}px`;
      this.agentElement.style.top = `${e.clientY - offsetY}px`;
    };
    
    const onMouseUp = () => {
      isDragging = false;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
  }
}

// 初始化智能体
let floatingAgent = null;

// 当页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    floatingAgent = new FloatingAgent();
  });
} else {
  floatingAgent = new FloatingAgent();
}

// 监听来自后台的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleAgent') {
    floatingAgent.toggleAgent();
    sendResponse({success: true});
  }
});