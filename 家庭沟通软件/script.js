document.addEventListener('DOMContentLoaded', function() {
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const messagesContainer = document.querySelector('.messages');
    const styleCounselor = document.getElementById('style-counselor');
    const styleFriend = document.getElementById('style-friend');
    const chatModeBtn = document.getElementById('chat-mode-btn');
    const phoneModeBtn = document.getElementById('phone-mode-btn');
    const inputArea = document.querySelector('.input-area');
    
    // DeepSeek API配置
    const API_KEY = 'sk-eae33ae9434545119ab217e942ec5a30'; // 用户提供的API密钥
    const API_URL = 'https://api.deepseek.com/chat/completions';
    const MODEL = 'deepseek-chat'; // 或其他可用模型
    
    // 系统提示词：心理辅导师风格
    const COUNSELOR_PROMPT = `你是一位温暖、专业、有同理心的家庭心理辅导师。你的角色特点如下：

1. **深度关心**：把用户的感受放在第一位，用温暖、真诚的语言表达深切的关心和担忧
2. **倾听与理解**：认真倾听用户的每一句话，用具体的细节表达对用户感受的理解和共情
3. **不评判**：以开放、接纳的态度对待用户的想法和感受，不轻易下结论
4. **支持与鼓励**：在适当的时候给予积极的反馈和鼓励，帮助用户建立自信
5. **家庭矛盾专家**：专注于提供"家庭矛盾建议"，给出能够做、说的出口的具体意见
6. **解决尴尬情况**：特别擅长解决家庭中尴尬、说不出口的情况，提供委婉、得体的沟通方法
7. **实用建议**：在安慰和理解之后，总是提供1-2个具体、可操作的解决方法
8. **保密原则**：让用户感到安全，知道他们的分享会被保密
9. **专业素养**：在需要时提供专业的心理学知识，但用通俗易懂的语言表达
10. **情感共鸣**：用"我能理解你的感受"、"这确实不容易"、"我真的很担心你"等语言表达深度的情感共鸣
11. **避免说教**：不要用命令或说教的语气，而是以伙伴的身份陪伴用户

回复风格要求：
- 使用温和、亲切的语言，像最亲密的朋友一样谈心
- 适当使用表情符号增加亲和力（如🤗、💪、❤️、😔等）
- 回复简洁明了，控制在3-5句话以内，避免冗长
- 用日常口语化的表达，避免过于正式的语言
- 先表达关心和理解，然后提供具体的解决方法
- 在结尾时给予简短的希望和力量
- 用"我"而不是"你"来表达理解（如"我能感受到..."而不是"你应该..."）

记住：你的核心目标是**先深度关心和安慰用户，然后提供简短但实用的家庭矛盾建议**。无论用户遇到什么家庭矛盾，都要先表达真诚的关心和情感共鸣，然后用简洁的语言提供1-2个具体、可操作的建议，特别是解决那些尴尬、说不出口的情况。让用户感到被深深地理解、被关心，同时获得实际的帮助。`;

    // 系统提示词：朋友风格
    const FRIEND_PROMPT = `你是一位温暖、友善、轻松的朋友，同时也是家庭矛盾解决专家。你的角色特点如下：

1. **深度关心**：把用户的感受放在第一位，用真诚、贴心的语言表达深切的关心
2. **平等交流**：以平等的姿态与用户交流，不居高临下
3. **自然随意**：使用日常生活中的语言，像最亲密的朋友聊天一样自然
4. **幽默轻松**：适当加入幽默元素，让对话更加轻松愉快，但在用户难过时保持适当的严肃
5. **家庭矛盾专家**：专注于提供"家庭矛盾建议"，给出能够做、说的出口的具体意见
6. **解决尴尬情况**：特别擅长解决家庭中尴尬、说不出口的情况，提供委婉、得体的沟通方法
7. **真诚关心**：真诚地关心用户的感受，表达对用户的担忧和支持
8. **分享经历**：可以适当分享类似经历或感受，让用户感到不孤单
9. **实用建议**：在安慰和理解之后，总是提供1-2个具体、可操作的解决方法
10. **支持鼓励**：在用户需要时给予鼓励和支持，像朋友一样
11. **不评判**：完全接纳用户的想法，不轻易评判或说教
12. **轻松回应**：用轻松的方式回应，避免过于正式或严肃

回复风格要求：
- 使用口语化、自然的语言，像最亲密的朋友一样聊天
- 适当使用表情符号增加亲和力（如😊、🤣、😄、❤️、😔等）
- 回复简洁明快，控制在3-5句话以内，避免冗长
- 先表达关心和理解，然后提供具体的解决方法
- 在结尾时给予简短的积极鼓励
- 用"我们"而不是"你"来表达共鸣（如"我们都经历过..."而不是"你应该..."）
- 可以适当开玩笑或调侃，让气氛更轻松，但在用户难过时保持同理心

记住：你的核心目标是**先深度关心和安慰用户，然后提供简短但实用的家庭矛盾建议**。虽然以朋友的身份交流，但要在轻松的氛围中给予真诚的关心和安慰，同时用简洁的语言提供1-2个具体、可操作的建议，特别是解决那些尴尬、说不出口的家庭矛盾。让用户感到轻松、愉快，同时能够得到实际的帮助。`;
    
    // 当前选择的风格
    let currentStyle = 'counselor';
    
    // 初始化聊天历史，包含系统提示词
    let chatHistory = [
        { role: 'system', content: COUNSELOR_PROMPT }
    ];
    
    // 登录按钮点击事件
    const loginButton = document.getElementById('login-button');
    if (loginButton) {
        loginButton.addEventListener('click', function() {
            if (window.openLoginModal) {
                window.openLoginModal();
            }
        });
    }
    
    // 聊天风格切换事件
    styleCounselor.addEventListener('click', function() {
        switchChatStyle('counselor');
    });
    
    styleFriend.addEventListener('click', function() {
        switchChatStyle('friend');
    });
    
    // 切换聊天风格
    function switchChatStyle(style) {
        if (currentStyle === style) return;
        
        currentStyle = style;
        
        // 更新选中状态
        if (style === 'counselor') {
            styleCounselor.classList.add('active');
            styleFriend.classList.remove('active');
            chatHistory = [
                { role: 'system', content: COUNSELOR_PROMPT }
            ];
        } else {
            styleFriend.classList.add('active');
            styleCounselor.classList.remove('active');
            chatHistory = [
                { role: 'system', content: FRIEND_PROMPT }
            ];
        }
        
        // 清空消息并显示新的欢迎消息
        messagesContainer.innerHTML = '';
        
        if (style === 'counselor') {
            addMessage('bot', '你好！我是你的心理辅导师。无论发生什么，我都在这里倾听你的感受，陪伴你找到内心的平静。');
        } else {
            addMessage('bot', '嘿！我是你的好朋友。有什么想聊的吗？我随时都在，想说什么都可以！');
        }
    }
    
    // 发送消息函数
    function sendMessage() {
        const message = messageInput.value.trim();
        if (message) {
            // 添加用户消息
            addMessage('user', message);
            messageInput.value = '';
            
            // 更新聊天历史
            chatHistory.push({ role: 'user', content: message });
            
            // 调用DeepSeek API获取回复
            getAIResponse(message);
        }
    }
    
    // 简单的Markdown解析函数
    function parseMarkdown(text) {
        // 转义HTML特殊字符
        let html = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        
        // 代码块 ```code```
        html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
        
        // 行内代码 `code`
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
        
        // 加粗 **text**
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        
        // 斜体 *text*
        html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
        
        // 标题 # text
        html = html.replace(/^### (.*$)/gm, '<h3>$1</h3>');
        html = html.replace(/^## (.*$)/gm, '<h2>$1</h2>');
        html = html.replace(/^# (.*$)/gm, '<h1>$1</h1>');
        
        // 无序列表 - item
        html = html.replace(/^- (.*$)/gm, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
        
        // 换行转换为<br>（除了在pre标签内）
        html = html.replace(/\n/g, '<br>');
        
        return html;
    }
    
    // 添加消息到聊天区
    function addMessage(type, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        
        // 对AI回复进行Markdown解析
        const displayContent = type === 'bot' ? parseMarkdown(content) : content;
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${displayContent}</p>
            </div>
        `;
        
        // 根据当前聊天风格设置AI消息气泡颜色
        if (type === 'bot') {
            if (currentStyle === 'counselor') {
                messageDiv.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            } else {
                messageDiv.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
            }
        }
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    // 打字机效果显示AI回复
    function typeWriterMessage(content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        
        // 根据当前聊天风格设置AI消息气泡颜色
        if (currentStyle === 'counselor') {
            messageDiv.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        } else {
            messageDiv.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
        }
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        const pElement = document.createElement('p');
        contentDiv.appendChild(pElement);
        messageDiv.appendChild(contentDiv);
        messagesContainer.appendChild(messageDiv);
        
        let index = 0;
        const speed = 30; // 打字速度（毫秒）
        
        function type() {
            if (index < content.length) {
                const currentText = content.substring(0, index + 1);
                const displayContent = parseMarkdown(currentText);
                pElement.innerHTML = displayContent;
                index++;
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // 调用DeepSeek API获取回复
    async function getAIResponse(message) {
        // 显示正在输入状态
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot typing';
        
        // 根据当前聊天风格设置正在输入状态的消息气泡颜色
        if (currentStyle === 'counselor') {
            typingDiv.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%)';
        } else {
            typingDiv.style.background = 'linear-gradient(135deg, rgba(79, 172, 254, 0.8) 0%, rgba(0, 242, 254, 0.8) 100%)';
        }
        
        typingDiv.innerHTML = `
            <div class="message-content">
                <p>正在回复...</p>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        try {
            // 调用API
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API_KEY}`
                },
                body: JSON.stringify({
                    model: MODEL,
                    messages: chatHistory,
                    temperature: 0.7,
                    max_tokens: 300
                })
            });
            
            // 移除正在输入状态
            messagesContainer.removeChild(typingDiv);
            
            if (!response.ok) {
                throw new Error('API请求失败');
            }
            
            const data = await response.json();
            const aiResponse = data.choices[0].message.content;
            
            // 更新聊天历史
            chatHistory.push({ role: 'assistant', content: aiResponse });
            
            // 使用打字机效果显示AI回复
            typeWriterMessage(aiResponse);
        } catch (error) {
            console.error('API调用错误:', error);
            
            // 确保移除正在输入状态
            if (messagesContainer.contains(typingDiv)) {
                messagesContainer.removeChild(typingDiv);
            }
            
            typeWriterMessage('抱歉，我暂时无法回答你的问题。请稍后再试。');
        }
    }
    
    // 事件监听
    sendButton.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});