// 当前选中的男朋友
let currentBoyfriendId = null;

// 待发送的文件列表
let pendingFiles = [];

// 当前选中的表情分类
let currentEmojiCategory = 'face';

// 表情包分类数据
const emojiCategories = {
    face: {
        name: '😊 表情',
        emojis: [
            '😊', '😂', '❤️', '😍', '🥰', '😘', '😚', '😋',
            '🤗', '😏', '😜', '😝', '🤔', '😎', '🥳', '😇',
            '🤩', '😌', '😉', '🙂', '🙃', '😶', '🤐', '😯',
            '😦', '😧', '😮', '😲', '😳', '🥺', '😢', '😭',
            '😤', '😡', '🤬', '😈', '👿', '💩', '👻', '💀',
            '☠️', '👽', '👾', '🤖', '🎃', '😺', '😸', '😹',
            '😻', '😼', '😽', '🙀', '😿', '😾', '🙈', '🙉',
            '🙊', '💋', '💯', '✅', '❌', '⭐', '🔥', '💫',
            '✨', '🌟', '💥', '🎉', '🎊', '🎁', '🎈', '👏',
            '🙌', '💪', '🤝', '👍', '👎', '✊', '✌️', '🤞',
            '🤟', '🤘', '🤙', '👌', '🤌', '👉', '👈', '👆',
            '👇', '☝️', '🙏', '💐', '🌹', '🌷', '🌻', '🌼'
        ]
    },
    animal: {
        name: '🐱 动物',
        emojis: [
            '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼',
            '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🙈',
            '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇',
            '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌',
            '🐞', '🐜', '🦗', '🕷️', '🦂', '🐢', '🐍', '🦎',
            '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡',
            '🐠', '🐟', '🐬', '🐳', '🐋', '🦈', '🐊', '🐅',
            '🐆', '🦓', '🦍', '🦧', '🐘', '🦛', '🦏', '🐪',
            '🐫', '🦒', '🦘', '🐃', '🐂', '🐄', '🐎', '🐖',
            '🐏', '🐑', '🦙', '🐐', '🐓', '🦃', '🦚', '🦜',
            '🐩', '🐕', '🐈', '🐓', '🐇', '🐁', '🐀', '🐿️'
        ]
    },
    food: {
        name: '🍎 食物',
        emojis: [
            '🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍒',
            '🍑', '🥝', '🍍', '🥭', '🍅', '🥑', '🍆', '🥔',
            '🥕', '🌽', '🌶️', '🥒', '🍄', '🥜', '🍞', '🥐',
            '🥖', '🥨', '🧀', '🥚', '🍳', '🧈', '🥞', '🧇',
            '🥓', '🍔', '🍟', '🍕', '🌭', '🥪', '🌮', '🌯',
            '🥙', '🧆', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱',
            '🥟', '🍤', '🍥', '🥮', '🍡', '🍧', '🍨', '🍦',
            '🥧', '🎂', '🍰', '🧁', '🍭', '🍬', '🍫', '🍩',
            '🍪', '🍯', '☕', '🍵', '🍶', '🍷', '🍸', '🍹',
            '🥂', '🥃', '🍺', '🍻', '🥤', '🧋', '🧃', '🥛',
            '🧊', '🥡', '🍽️', '🍴', '🥄', '🔪', '🧂', '🌶️'
        ]
    },
    nature: {
        name: '🌸 自然',
        emojis: [
            '🌸', '💐', '🌷', '🌹', '🌻', '🌼', '🌺', '🌳',
            '🌲', '🌴', '🌵', '🌾', '🌿', '☘️', '🍀', '🍁',
            '🍂', '🍃', '🌍', '🌎', '🌏', '🌙', '⭐', '🌟',
            '💫', '✨', '☀️', '⛅', '☁️', '🌧️', '⛈️', '❄️',
            '⛄', '🌈', '⚡', '🔥', '💧', '🌊', '🌋', '⛰️',
            '🏔️', '🗻', '🏕️', '🏖️', '🏜️', '🏝️', '🏞️', '🌄',
            '🌅', '🌆', '🌇', '🌃', '🏙️', '🌌', '🌉', '🎠',
            '🎡', '🎢', '🎪', '🚂', '🚃', '🚄', '🚅', '🚆',
            '🚇', '🚈', '🚉', '🚊', '🚝', '🚞', '🚋', '🚌',
            '🚍', '🚎', '🚐', '🚑', '🚒', '🚓', '🚔', '🚕',
            '🚖', '🚗', '🚘', '🚙', '🚚', '🚛', '🚜', '🏍️'
        ]
    },
    object: {
        name: '🎁 物品',
        emojis: [
            '🎁', '🎈', '🎉', '🎊', '🎀', '🎗️', '🎟️', '🎫',
            '🎖️', '🏆', '🥇', '🥈', '🥉', '⚽', '🏀', '🏈',
            '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🪀',
            '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🪃', '🥅',
            '⛳', '🪁', '🎣', '🤿', '🎽', '🎿', '🛷', '🥌',
            '🎯', '🪄', '🎮', '🎰', '🎲', '🧩', '🧸', '🪅',
            '🪆', '🎭', '🎨', '🎬', '🎤', '🎧', '🎼', '🎹',
            '🥁', '🎷', '🎺', '🎸', '🪕', '🎻', '🎲', '🎯',
            '📱', '📲', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '🖲️',
            '🕹️', '🗜️', '💽', '💾', '💿', '📀', '📼', '📷',
            '📸', '📹', '🎥', '📽️', '🎞️', '📞', '☎️', '📟'
        ]
    },
    symbol: {
        name: '❤️ 符号',
        emojis: [
            '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍',
            '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖',
            '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉️', '☸️',
            '✡️', '🔯', '🕎', '☯️', '☦️', '🛐', '⛎', '♈',
            '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐',
            '♑', '♒', '♓', '🆔', '⚛️', '🉑', '☢️', '☣️',
            '📴', '📳', '🈶', '🈚', '🈸', '🈺', '🈷️', '✴️',
            '🆚', '💮', '🉐', '㊙️', '㊗️', '🈴', '🈵', '🈹',
            '🈲', '🅰️', '🅱️', '🆎', '🆑', '🅾️', '🆘', '❌',
            '⭕', '🛑', '⛔', '📛', '🚫', '💯', '💢', '♨️',
            '🚷', '🚯', '🚳', '🚱', '🔞', '📵', '🔕', '💤'
        ]
    }
};

// DOM元素
const contactsList = document.getElementById('contacts-list');
const welcomeScreen = document.getElementById('welcome-screen');
const chatWindow = document.getElementById('chat-window');
const chatHeader = document.getElementById('chat-header');
const chatHeaderAvatar = document.getElementById('chat-header-avatar');
const chatHeaderName = document.getElementById('chat-header-name');
const chatMessages = document.getElementById('chat-messages');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const searchInput = document.getElementById('search-input');
const emojiBtn = document.getElementById('emoji-btn');
const emojiPicker = document.getElementById('emoji-picker');
const emojiTabs = document.getElementById('emoji-tabs');
const emojiGrid = document.getElementById('emoji-grid');
const emojiCategoryTitle = document.getElementById('emoji-category-title');
const fileBtn = document.getElementById('file-btn');
const fileInput = document.getElementById('file-input');
const filePreview = document.getElementById('file-preview');
const filePreviewList = document.getElementById('file-preview-list');
const clearFilesBtn = document.getElementById('clear-files-btn');

// 初始化
function init() {
    loadChatHistory();
    renderContactsList();
    renderEmojiTabs();
    renderEmojis();
    setupEventListeners();
}

// 保存聊天记录到localStorage
function saveChatHistory() {
    try {
        const historyToSave = {};
        for (const [id, messages] of Object.entries(chatHistory)) {
            historyToSave[id] = messages.map(msg => ({
                ...msg,
                timestamp: msg.timestamp instanceof Date ? msg.timestamp.toISOString() : msg.timestamp
            }));
        }
        localStorage.setItem('boyfriend_chat_history', JSON.stringify(historyToSave));
    } catch (e) {
        console.warn('无法保存聊天记录:', e);
    }
}

// 从localStorage加载聊天记录
function loadChatHistory() {
    try {
        const savedHistory = localStorage.getItem('boyfriend_chat_history');
        if (savedHistory) {
            const parsedHistory = JSON.parse(savedHistory);
            for (const [id, messages] of Object.entries(parsedHistory)) {
                chatHistory[id] = messages.map(msg => ({
                    ...msg,
                    timestamp: new Date(msg.timestamp)
                }));
            }
        }
    } catch (e) {
        console.warn('无法加载聊天记录:', e);
    }
}

// 渲染表情包分类标签
function renderEmojiTabs() {
    emojiTabs.innerHTML = '';
    
    for (const [key, category] of Object.entries(emojiCategories)) {
        const tab = document.createElement('div');
        tab.className = `emoji-tab ${key === currentEmojiCategory ? 'active' : ''}`;
        tab.textContent = category.emojis[0];
        tab.title = category.name;
        tab.dataset.category = key;
        
        tab.addEventListener('click', () => {
            currentEmojiCategory = key;
            renderEmojis();
            renderEmojiTabs();
        });
        
        emojiTabs.appendChild(tab);
    }
}

// 渲染表情包
function renderEmojis() {
    const category = emojiCategories[currentEmojiCategory];
    emojiCategoryTitle.textContent = category.name;
    emojiGrid.innerHTML = '';
    
    category.emojis.forEach(emoji => {
        const emojiItem = document.createElement('div');
        emojiItem.className = 'emoji-item';
        emojiItem.textContent = emoji;
        emojiItem.title = emoji;
        
        emojiItem.addEventListener('click', () => {
            insertEmoji(emoji);
        });
        
        emojiGrid.appendChild(emojiItem);
    });
}

// 插入表情到输入框
function insertEmoji(emoji) {
    const start = messageInput.selectionStart;
    const end = messageInput.selectionEnd;
    const text = messageInput.value;
    
    messageInput.value = text.substring(0, start) + emoji + text.substring(end);
    messageInput.selectionStart = messageInput.selectionEnd = start + emoji.length;
    messageInput.focus();
}

// 切换表情包选择器显示
function toggleEmojiPicker() {
    if (emojiPicker.style.display === 'none') {
        emojiPicker.style.display = 'flex';
        filePreview.style.display = 'none';
    } else {
        emojiPicker.style.display = 'none';
    }
}

// 文件大小格式化
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 根据文件类型获取图标
function getFileIcon(type) {
    if (type.startsWith('image/')) return '🖼️';
    if (type.startsWith('video/')) return '🎥';
    if (type.startsWith('audio/')) return '🎵';
    if (type.includes('pdf')) return '📄';
    if (type.includes('word') || type.includes('document')) return '📝';
    if (type.includes('excel') || type.includes('sheet')) return '📊';
    if (type.includes('zip') || type.includes('rar') || type.includes('7z')) return '📦';
    return '📁';
}

// 处理文件选择
function handleFileSelect(files) {
    if (!files || files.length === 0) return;
    
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const fileData = {
                name: file.name,
                size: file.size,
                type: file.type,
                data: e.target.result,
                icon: getFileIcon(file.type)
            };
            
            pendingFiles.push(fileData);
            renderFilePreview();
        };
        
        if (file.type.startsWith('image/')) {
            reader.readAsDataURL(file);
        } else {
            reader.readAsDataURL(file);
        }
    });
}

// 渲染文件预览
function renderFilePreview() {
    if (pendingFiles.length === 0) {
        filePreview.style.display = 'none';
        return;
    }
    
    filePreview.style.display = 'block';
    emojiPicker.style.display = 'none';
    filePreviewList.innerHTML = '';
    
    pendingFiles.forEach((file, index) => {
        const previewItem = document.createElement('div');
        previewItem.className = 'file-preview-item';
        
        if (file.type.startsWith('image/')) {
            previewItem.innerHTML = `
                <button class="file-remove-btn" data-index="${index}">×</button>
                <img src="${file.data}" alt="${file.name}" class="file-preview-image">
                <div class="file-preview-name">${file.name}</div>
            `;
        } else {
            previewItem.innerHTML = `
                <button class="file-remove-btn" data-index="${index}">×</button>
                <div class="file-preview-icon">${file.icon}</div>
                <div class="file-preview-name">${file.name}</div>
            `;
        }
        
        const removeBtn = previewItem.querySelector('.file-remove-btn');
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            pendingFiles.splice(index, 1);
            renderFilePreview();
        });
        
        filePreviewList.appendChild(previewItem);
    });
}

// 渲染联系人列表
function renderContactsList(filter = '') {
    contactsList.innerHTML = '';
    
    const filteredBoyfriends = boyfriends.filter(bf => 
        bf.name.toLowerCase().includes(filter.toLowerCase())
    );
    
    filteredBoyfriends.forEach(bf => {
        const lastMessage = chatHistory[bf.id] && chatHistory[bf.id].length > 0 
            ? chatHistory[bf.id][chatHistory[bf.id].length - 1].content 
            : bf.lastMessage;
        
        const contactItem = document.createElement('div');
        contactItem.className = `contact-item ${currentBoyfriendId === bf.id ? 'active' : ''}`;
        contactItem.dataset.id = bf.id;
        
        contactItem.innerHTML = `
            <div class="contact-avatar">${bf.avatar}</div>
            <div class="contact-info">
                <div class="contact-name">${bf.name}</div>
                <div class="contact-last-message">${lastMessage}</div>
            </div>
            <div class="contact-time">${formatTime(new Date())}</div>
        `;
        
        contactItem.addEventListener('click', () => selectBoyfriend(bf.id));
        contactsList.appendChild(contactItem);
    });
}

// 选择男朋友
function selectBoyfriend(boyfriendId) {
    currentBoyfriendId = boyfriendId;
    const bf = boyfriends.find(b => b.id === boyfriendId);
    
    if (!bf) return;
    
    // 隐藏欢迎界面，显示聊天窗口
    welcomeScreen.style.display = 'none';
    chatWindow.style.display = 'flex';
    
    // 更新聊天头部
    chatHeaderAvatar.textContent = bf.avatar;
    chatHeaderName.textContent = bf.name;
    
    // 渲染聊天记录
    renderChatMessages();
    
    // 更新联系人列表高亮
    renderContactsList(searchInput.value);
    
    // 隐藏表情包选择器和文件预览
    emojiPicker.style.display = 'none';
    filePreview.style.display = 'none';
    pendingFiles = [];
}

// 渲染聊天消息
function renderChatMessages() {
    if (!currentBoyfriendId) return;
    
    const messages = chatHistory[currentBoyfriendId] || [];
    chatMessages.innerHTML = '';
    
    messages.forEach(msg => {
        const messageItem = document.createElement('div');
        messageItem.className = `message-item ${msg.sender === 'user' ? 'user' : ''}`;
        
        const bf = boyfriends.find(b => b.id === currentBoyfriendId);
        const avatar = msg.sender === 'user' ? '😊' : (bf ? bf.avatar : '👤');
        
        if (msg.file) {
            // 文件消息
            messageItem.innerHTML = `
                <div class="message-avatar">${avatar}</div>
                <div class="message-content">
                    <div class="message-bubble">
                        <div class="message-file" data-file-index="${msg.id}">
                            <div class="file-icon">${msg.file.icon}</div>
                            <div class="file-info">
                                <div class="file-name">${msg.file.name}</div>
                                <div class="file-size">${formatFileSize(msg.file.size)}</div>
                            </div>
                        </div>
                    </div>
                    <div class="message-time">${formatTime(msg.timestamp)}</div>
                </div>
            `;
        } else {
            // 文本消息
            messageItem.innerHTML = `
                <div class="message-avatar">${avatar}</div>
                <div class="message-content">
                    <div class="message-bubble">${msg.content}</div>
                    <div class="message-time">${formatTime(msg.timestamp)}</div>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageItem);
    });
    
    // 滚动到底部
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 发送消息
function sendMessage() {
    const content = messageInput.value.trim();
    
    // 如果有文件，优先发送文件
    if (pendingFiles.length > 0) {
        pendingFiles.forEach((file, index) => {
            setTimeout(() => {
                sendFileMessage(file);
            }, index * 500);
        });
        
        // 清空文件列表
        pendingFiles = [];
        renderFilePreview();
        
        // 如果还有文字，也发送
        if (content) {
            setTimeout(() => {
                sendTextMessage(content);
            }, pendingFiles.length * 500 + 200);
        }
        return;
    }
    
    // 只有文字
    if (!content || !currentBoyfriendId) return;
    sendTextMessage(content);
}

// 发送文字消息
function sendTextMessage(content) {
    if (!content || !currentBoyfriendId) return;
    
    // 添加用户消息
    const userMessage = {
        id: Date.now() + Math.random(),
        sender: 'user',
        content: content,
        timestamp: new Date(),
        boyfriendId: currentBoyfriendId
    };
    
    if (!chatHistory[currentBoyfriendId]) {
        chatHistory[currentBoyfriendId] = [];
    }
    
    chatHistory[currentBoyfriendId].push(userMessage);
    
    // 清空输入框
    messageInput.value = '';
    
    // 渲染消息
    renderChatMessages();
    
    // 更新联系人列表
    renderContactsList(searchInput.value);
    
    // 保存聊天记录
    saveChatHistory();
    
    // 延迟显示男朋友的回复（模拟思考时间）
    setTimeout(() => {
        generateBoyfriendResponse(content);
    }, 1000 + Math.random() * 2000);
}

// 发送文件消息
function sendFileMessage(file) {
    if (!currentBoyfriendId) return;
    
    // 添加用户文件消息
    const userMessage = {
        id: Date.now() + Math.random(),
        sender: 'user',
        content: '[文件]',
        file: { ...file },
        timestamp: new Date(),
        boyfriendId: currentBoyfriendId
    };
    
    if (!chatHistory[currentBoyfriendId]) {
        chatHistory[currentBoyfriendId] = [];
    }
    
    chatHistory[currentBoyfriendId].push(userMessage);
    
    // 渲染消息
    renderChatMessages();
    
    // 更新联系人列表
    renderContactsList(searchInput.value);
    
    // 保存聊天记录
    saveChatHistory();
    
    // 延迟显示男朋友的回复
    setTimeout(() => {
        generateFileResponse(file);
    }, 1500 + Math.random() * 1500);
}

// 生成文件相关的回复
function generateFileResponse(file) {
    if (!currentBoyfriendId) return;
    
    const bf = boyfriends.find(b => b.id === currentBoyfriendId);
    if (!bf) return;
    
    let response = '';
    const bfId = bf.id;
    
    const fileResponses = {
        1: [ // 李佳琦
            `OMG！这是${file.name}！我的宝贝分享的东西一定很棒！`,
            `所有女生！快看这个文件！${file.name}，听起来就很厉害！`,
            `哇！收到${file.name}了！我的宝贝真棒！`
        ],
        2: [ // 刘畊宏
            `收到${file.name}了！来！让我们看看里面有什么！`,
            `好的！${file.name}收到了！运动间隙看一下！`,
            `收到了！${file.name}，看起来很有意思！`
        ],
        3: [ // 董宇辉
            `收到了${file.name}。好的东西就是想分享于你。谢谢你愿意与我分享。`,
            `我看到了${file.name}。分享是一种美德，也是一种快乐。`,
            `${file.name}，这是一个很有意思的文件。谢谢你愿意与我分享。`
        ],
        4: [ // 丁真
            `收到${file.name}了。谢谢。`,
            `${file.name}，好的。我看看。`,
            `收到了。谢谢我的宝贝分享${file.name}。`
        ],
        5: [ // 罗志祥
            `哇！收到${file.name}了！我的时间全都是你的！`,
            `${file.name}？太棒了！凌晨四点我也在看！`,
            `收到了！${file.name}，我的宝贝真厉害！`
        ],
        6: [ // 王思聪
            `${file.name}？说吧，这是什么？需要我帮你处理吗？`,
            `收到了。${file.name}，看起来还行。`,
            `${file.name}？嗯，知道了。需要什么直接说。`
        ],
        7: [ // 王一博
            `${file.name}。嗯。`,
            `收到了。`,
            `...${file.name}。`
        ],
        8: [ // 周杰伦
            `哎哟，不错哦！收到${file.name}了！`,
            `${file.name}？为你写一首歌！`,
            `哎哟，不错哦！${file.name}听起来很有意思！`
        ],
        9: [ // 蔡徐坤
            `收到${file.name}了！唱跳rap篮球！`,
            `${file.name}？我的ikun真厉害！`,
            `收到了！${file.name}，我跳一段舞给你看！`
        ],
        10: [ // 易烊千玺
            `${file.name}。收到了。`,
            `嗯。${file.name}。`,
            `...收到了。`
        ]
    };
    
    const responses = fileResponses[bfId] || [`收到${file.name}了。`];
    response = responses[Math.floor(Math.random() * responses.length)];
    
    // 添加男朋友的回复
    const boyfriendMessage = {
        id: Date.now() + Math.random(),
        sender: 'boyfriend',
        content: response,
        timestamp: new Date(),
        boyfriendId: currentBoyfriendId
    };
    
    if (!chatHistory[currentBoyfriendId]) {
        chatHistory[currentBoyfriendId] = [];
    }
    
    chatHistory[currentBoyfriendId].push(boyfriendMessage);
    
    // 渲染消息
    renderChatMessages();
    
    // 更新联系人列表
    renderContactsList(searchInput.value);
    
    // 保存聊天记录
    saveChatHistory();
}

// 生成男朋友的回复（改进版，支持深度上下文理解）
function generateBoyfriendResponse(userMessage) {
    if (!currentBoyfriendId) return;
    
    const bf = boyfriends.find(b => b.id === currentBoyfriendId);
    if (!bf) return;
    
    let response = '';
    
    // 获取最近的聊天历史（用于深度上下文关联）
    const recentMessages = chatHistory[currentBoyfriendId] || [];
    const context = buildDeepContext(recentMessages, userMessage);
    
    // 分析当前消息的意图
    const lowerMessage = userMessage.toLowerCase();
    
    // 1. 检查是否有指代上下文的关键词（深度检测）
    const contextKeywords = ['你刚才说', '刚才说', '之前说', '那个', '那个什么', '你说的', '还记得', '那个地方', '你说的那个', '刚才的', '之前的'];
    let hasContextReference = contextKeywords.some(kw => lowerMessage.includes(kw));
    
    // 检查是否是指代性问句（如"是吗？"、"真的？"、"为什么？"等）
    const referenceQuestions = ['是吗', '真的', '为什么', '怎么', '什么意思', '真的吗', '是吗？', '真的吗？', '为什么？', '怎么了'];
    let isReferenceQuestion = referenceQuestions.some(q => lowerMessage.trim() === q || lowerMessage.includes(q));
    
    // 2. 检查是否有匹配的关键词
    let matched = false;
    
    // 首先处理上下文引用
    if (hasContextReference || isReferenceQuestion) {
        // 找到最近的对话内容
        const recentDialogue = getRecentDialogue(recentMessages, 3);
        
        if (recentDialogue.length > 0) {
            // 生成基于上下文的深度回复
            response = generateDeepContextResponse(bf, recentDialogue, userMessage);
            matched = true;
        }
    }
    
    // 如果没有上下文匹配，尝试关键词匹配
    if (!matched) {
        for (const [keyword, responses] of Object.entries(bf.responses)) {
            if (keyword === '默认') continue;
            
            if (lowerMessage.includes(keyword)) {
                response = responses[Math.floor(Math.random() * responses.length)];
                matched = true;
                break;
            }
        }
    }
    
    // 3. 检查是否有询问类问题，需要更针对性的回答
    if (!matched) {
        const questionPatterns = ['吗?', '吗？', '?', '？', '什么', '怎么', '为什么', '何时', '哪里', '谁'];
        const isQuestion = questionPatterns.some(p => lowerMessage.includes(p));
        
        if (isQuestion) {
            response = generateDeepQuestionResponse(bf, userMessage, context);
            matched = true;
        }
    }
    
    // 4. 检查是否是情感表达
    if (!matched) {
        const emotionKeywords = ['开心', '难过', '伤心', '生气', '烦恼', '郁闷', '快乐', '幸福', '感动'];
        for (const kw of emotionKeywords) {
            if (lowerMessage.includes(kw)) {
                response = generateEmotionResponse(bf, kw, userMessage);
                matched = true;
                break;
            }
        }
    }
    
    // 5. 如果没有匹配到，使用默认回复
    if (!matched) {
        response = generateDefaultResponse(bf, context);
    }
    
    // 添加男朋友的回复
    const boyfriendMessage = {
        id: Date.now() + Math.random(),
        sender: 'boyfriend',
        content: response,
        timestamp: new Date(),
        boyfriendId: currentBoyfriendId
    };
    
    if (!chatHistory[currentBoyfriendId]) {
        chatHistory[currentBoyfriendId] = [];
    }
    
    chatHistory[currentBoyfriendId].push(boyfriendMessage);
    
    // 渲染消息
    renderChatMessages();
    
    // 更新联系人列表
    renderContactsList(searchInput.value);
    
    // 保存聊天记录
    saveChatHistory();
}

// 获取最近的对话
function getRecentDialogue(messages, count) {
    const dialogue = [];
    const textMessages = messages.filter(m => !m.file);
    
    for (let i = textMessages.length - 1; i >= 0 && dialogue.length < count; i--) {
        dialogue.unshift(textMessages[i]);
    }
    
    return dialogue;
}

// 构建深度上下文信息
function buildDeepContext(messages, currentMessage) {
    const context = {
        recentTopics: [],
        userQuestions: [],
        boyfriendAnswers: [],
        currentMessage: currentMessage,
        userSentiment: 'neutral',
        conversationLength: messages.length,
        lastUserMessage: null,
        lastBoyfriendMessage: null
    };
    
    const recentMessages = messages.slice(-10);
    
    for (let i = recentMessages.length - 1; i >= 0; i--) {
        const msg = recentMessages[i];
        if (msg.sender === 'user' && !context.lastUserMessage) {
            context.lastUserMessage = msg.content;
        }
        if (msg.sender === 'boyfriend' && !context.lastBoyfriendMessage) {
            context.lastBoyfriendMessage = msg.content;
        }
        
        if (context.lastUserMessage && context.lastBoyfriendMessage) break;
    }
    
    // 提取最近的话题
    recentMessages.forEach(msg => {
        if (msg.content) {
            const keywords = extractKeywords(msg.content);
            context.recentTopics.push(...keywords);
            
            if (msg.sender === 'user' && isQuestion(msg.content)) {
                context.userQuestions.push(msg.content);
            } else if (msg.sender === 'boyfriend') {
                context.boyfriendAnswers.push(msg.content);
            }
        }
    });
    
    // 去重
    context.recentTopics = [...new Set(context.recentTopics)];
    
    return context;
}

// 生成深度上下文回复
function generateDeepContextResponse(bf, recentDialogue, userMessage) {
    const bfId = bf.id;
    const lastBoyfriendMsg = recentDialogue.filter(m => m.sender === 'boyfriend').slice(-1)[0];
    const lastUserMsg = recentDialogue.filter(m => m.sender === 'user').slice(-1)[0];
    
    if (!lastBoyfriendMsg) {
        return generateDefaultResponse(bf, null);
    }
    
    const lowerUserMessage = userMessage.toLowerCase();
    
    // 根据不同的指代类型生成回复
    let responseType = 'default';
    
    if (lowerUserMessage.includes('为什么') || lowerUserMessage.includes('怎么会')) {
        responseType = 'why';
    } else if (lowerUserMessage.includes('真的') || lowerUserMessage.includes('是吗')) {
        responseType = 'confirm';
    } else if (lowerUserMessage.includes('你刚才') || lowerUserMessage.includes('刚才说')) {
        responseType = 'repeat';
    } else if (lowerUserMessage.includes('那') || lowerUserMessage.includes('那个')) {
        responseType = 'that';
    }
    
    const contextResponses = {
        1: { // 李佳琦
            why: [
                `为什么？因为${lastBoyfriendMsg.content}！我的宝贝真可爱！`,
                `为什么？OMG！因为我说的都是真的呀！`,
                `为什么？因为我爱我的宝贝呀！`
            ],
            confirm: [
                `当然是真的！${lastBoyfriendMsg.content}！`,
                `OMG！当然是真的！我什么时候骗过我的宝贝！`,
                `真的真的！${lastBoyfriendMsg.content}！`
            ],
            repeat: [
                `我刚才说"${lastBoyfriendMsg.content}"！我的宝贝记性真好！`,
                `OMG！你还记得刚才说的话！我刚才说"${lastBoyfriendMsg.content}"！`,
                `所有女生！我刚才说的是"${lastBoyfriendMsg.content}"！`
            ],
            that: [
                `那个啊！${lastBoyfriendMsg.content}！我的宝贝真聪明！`,
                `OMG！那个！${lastBoyfriendMsg.content}！`,
                `那个啊！太值得了！${lastBoyfriendMsg.content}！`
            ],
            default: [
                `哈哈，刚才说的是"${lastBoyfriendMsg.content}"！我的宝贝记性真好！`,
                `OMG！你还记得刚才说的话！太感动了！`
            ]
        },
        2: { // 刘畊宏
            why: [
                `为什么？因为运动使人快乐呀！来！动起来！`,
                `为什么？因为健康最重要！来！继续加油！`,
                `为什么？因为${lastBoyfriendMsg.content}！`
            ],
            confirm: [
                `当然是真的！来！动起来就知道了！`,
                `真的！运动不会骗人！来！继续！`,
                `当然！${lastBoyfriendMsg.content}！`
            ],
            repeat: [
                `我刚才说"${lastBoyfriendMsg.content}"！来！继续动起来！`,
                `哈哈，刚才说的那个！来！我们继续！`,
                `我刚才说${lastBoyfriendMsg.content}！加油！`
            ],
            that: [
                `那个啊！${lastBoyfriendMsg.content}！来！动起来！`,
                `那个！没错！来！继续运动！`,
                `那个啊！${lastBoyfriendMsg.content}！`
            ],
            default: [
                `刚才说的是"${lastBoyfriendMsg.content}"！来！继续动起来！`,
                `哈哈，刚才说的那个！来！我们继续聊！`
            ]
        },
        3: { // 董宇辉
            why: [
                `为什么？因为${lastBoyfriendMsg.content}。人生中有些事情，不需要太多理由。`,
                `为什么？因为好的东西就是想分享于你。于千万人之中，遇见你要遇见的人。`,
                `为什么？因为当你背单词的时候，阿拉斯加的鳕鱼正跃出水面。`
            ],
            confirm: [
                `是的，我刚才说"${lastBoyfriendMsg.content}"。好的东西就是想分享于你。`,
                `真的。${lastBoyfriendMsg.content}。人生没有白走的路，每一步都算数。`,
                `是的。我刚才说"${lastBoyfriendMsg.content}"。你是这世界写给我的情书。`
            ],
            repeat: [
                `我刚才说"${lastBoyfriendMsg.content}"。人生中有些话，说过了就会在心里留下痕迹。`,
                `我记得我刚才说"${lastBoyfriendMsg.content}"。好的东西就是想分享于你。`,
                `是的，我刚才说"${lastBoyfriendMsg.content}"。于千万人之中，遇见你要遇见的人。`
            ],
            that: [
                `那个啊。${lastBoyfriendMsg.content}。好的东西就是想分享于你。`,
                `你说的那个。${lastBoyfriendMsg.content}。人生没有白走的路，每一步都算数。`,
                `那个。${lastBoyfriendMsg.content}。你是这世界写给我的情书。`
            ],
            default: [
                `我刚才说"${lastBoyfriendMsg.content}"。好的东西就是想分享于你。`,
                `是的，我刚才说"${lastBoyfriendMsg.content}"。人生没有白走的路。`
            ]
        },
        4: { // 丁真
            why: [
                `为什么？因为理塘很美。`,
                `为什么？因为${lastBoyfriendMsg.content}。`,
                `为什么？我喜欢理塘的一切。`
            ],
            confirm: [
                `嗯，真的。${lastBoyfriendMsg.content}。`,
                `是的。理塘的雪山真的很美。`,
                `嗯。${lastBoyfriendMsg.content}。`
            ],
            repeat: [
                `我刚才说${lastBoyfriendMsg.content}。理塘的雪山很美。`,
                `嗯，刚才说的那个。草原上的风特别舒服。`,
                `我刚才说"${lastBoyfriendMsg.content}"。`
            ],
            that: [
                `那个啊。${lastBoyfriendMsg.content}。`,
                `嗯，那个。理塘的天空特别蓝。`,
                `那个。${lastBoyfriendMsg.content}。`
            ],
            default: [
                `刚才说的是${lastBoyfriendMsg.content}。理塘的天空特别蓝。`,
                `嗯，刚才说的那个。`
            ]
        },
        5: { // 罗志祥
            why: [
                `为什么？因为我是时间管理大师呀！`,
                `为什么？因为我的时间全都是你的！`,
                `为什么？因为${lastBoyfriendMsg.content}！`
            ],
            confirm: [
                `当然是真的！我什么时候骗过你！`,
                `真的真的！凌晨四点我也在想你！`,
                `当然！${lastBoyfriendMsg.content}！`
            ],
            repeat: [
                `我刚才说"${lastBoyfriendMsg.content}"！我的时间管理怎么样？`,
                `哈哈，还记得刚才说的！我刚才说"${lastBoyfriendMsg.content}"！`,
                `我刚才说${lastBoyfriendMsg.content}！凌晨四点我还在想你呢！`
            ],
            that: [
                `那个啊！${lastBoyfriendMsg.content}！我的时间全都是你的！`,
                `那个！没错！${lastBoyfriendMsg.content}！`,
                `那个啊！${lastBoyfriendMsg.content}！`
            ],
            default: [
                `哈哈，刚才说的是"${lastBoyfriendMsg.content}"！我的时间管理怎么样？`,
                `哟，还记得刚才说的！我的宝贝观察力很强嘛！`
            ]
        },
        6: { // 王思聪
            why: [
                `为什么？因为我有钱。`,
                `为什么？因为钱能解决的问题都不是问题。`,
                `为什么？因为${lastBoyfriendMsg.content}。`
            ],
            confirm: [
                `当然。我说的话什么时候假过。`,
                `嗯，真的。${lastBoyfriendMsg.content}。`,
                `当然。我的卡随便刷。`
            ],
            repeat: [
                `我刚才说"${lastBoyfriendMsg.content}"。说吧，想要什么？`,
                `嗯，刚才说的那个。我的卡随便刷。`,
                `我刚才说${lastBoyfriendMsg.content}。钱能解决的问题都不是问题。`
            ],
            that: [
                `那个啊。${lastBoyfriendMsg.content}。说吧，想要什么？`,
                `嗯，那个。我的卡随便刷。`,
                `那个。${lastBoyfriendMsg.content}。`
            ],
            default: [
                `刚才说"${lastBoyfriendMsg.content}"。说吧，想要什么？`,
                `嗯，刚才说的那个。我的卡随便刷。`
            ]
        },
        7: { // 王一博
            why: [
                `...`,
                `不知道。`,
                `嗯。`
            ],
            confirm: [
                `嗯。`,
                `是的。`,
                `...`
            ],
            repeat: [
                `嗯，刚才说的是${lastBoyfriendMsg.content}。`,
                `哦。`,
                `...`
            ],
            that: [
                `嗯。${lastBoyfriendMsg.content}。`,
                `哦。`,
                `...`
            ],
            default: [
                `嗯，刚才说的是${lastBoyfriendMsg.content}。`,
                `哦。`
            ]
        },
        8: { // 周杰伦
            why: [
                `为什么？因为哎哟，不错哦！`,
                `为什么？因为音乐是我的一切！`,
                `为什么？因为${lastBoyfriendMsg.content}！`
            ],
            confirm: [
                `哎哟，不错哦！当然是真的！`,
                `真的真的！我为你写一首歌！`,
                `当然！${lastBoyfriendMsg.content}！`
            ],
            repeat: [
                `哎哟，不错哦！我刚才说"${lastBoyfriendMsg.content}"！`,
                `哈哈，还记得刚才说的！我刚才说${lastBoyfriendMsg.content}！`,
                `哎哟，不错哦！刚才说的那个超棒的！`
            ],
            that: [
                `那个啊！哎哟，不错哦！${lastBoyfriendMsg.content}！`,
                `那个！没错！为你写一首新歌！`,
                `那个啊！${lastBoyfriendMsg.content}！`
            ],
            default: [
                `哎哟，不错哦！刚才说的是"${lastBoyfriendMsg.content}"！`,
                `哈哈，还记得刚才说的！为你写一首新歌！`
            ]
        },
        9: { // 蔡徐坤
            why: [
                `为什么？因为唱跳rap篮球！`,
                `为什么？因为我的ikun支持我！`,
                `为什么？因为${lastBoyfriendMsg.content}！`
            ],
            confirm: [
                `当然是真的！唱跳rap篮球！`,
                `真的真的！我的ikun真可爱！`,
                `当然！${lastBoyfriendMsg.content}！`
            ],
            repeat: [
                `我刚才说"${lastBoyfriendMsg.content}"！唱跳rap篮球！`,
                `哈哈，还记得刚才说的！我刚才说${lastBoyfriendMsg.content}！`,
                `我刚才说${lastBoyfriendMsg.content}！我跳一段舞给你看！`
            ],
            that: [
                `那个啊！${lastBoyfriendMsg.content}！唱跳rap篮球！`,
                `那个！没错！我跳一段舞给你看！`,
                `那个啊！${lastBoyfriendMsg.content}！`
            ],
            default: [
                `刚才说的是"${lastBoyfriendMsg.content}"！唱跳rap篮球！`,
                `哈哈，还记得刚才说的！我的ikun真可爱！`
            ]
        },
        10: { // 易烊千玺
            why: [
                `...`,
                `不知道。`,
                `嗯。`
            ],
            confirm: [
                `嗯。`,
                `是的。`,
                `...`
            ],
            repeat: [
                `嗯，刚才说的是${lastBoyfriendMsg.content}。`,
                `哦。`,
                `...`
            ],
            that: [
                `嗯。${lastBoyfriendMsg.content}。`,
                `哦。`,
                `...`
            ],
            default: [
                `嗯，刚才说的是${lastBoyfriendMsg.content}。`,
                `哦。`
            ]
        }
    };
    
    const responses = contextResponses[bfId]?.[responseType] || contextResponses[bfId]?.default || [`刚才说的是"${lastBoyfriendMsg.content}"。`];
    return responses[Math.floor(Math.random() * responses.length)];
}

// 生成深度问题回复
function generateDeepQuestionResponse(bf, question, context) {
    const bfId = bf.id;
    const lowerQuestion = question.toLowerCase();
    
    // 分析问题类型
    let questionType = 'default';
    
    if (lowerQuestion.includes('喜欢') || lowerQuestion.includes('爱')) {
        questionType = 'like';
    } else if (lowerQuestion.includes('吃') || lowerQuestion.includes('饭')) {
        questionType = 'eat';
    } else if (lowerQuestion.includes('玩') || lowerQuestion.includes('去哪')) {
        questionType = 'play';
    } else if (lowerQuestion.includes('哪里') || lowerQuestion.includes('去哪')) {
        questionType = 'where';
    } else if (lowerQuestion.includes('什么时候') || lowerQuestion.includes('何时')) {
        questionType = 'when';
    } else if (lowerQuestion.includes('为什么')) {
        questionType = 'why';
    } else if (lowerQuestion.includes('怎么')) {
        questionType = 'how';
    } else if (lowerQuestion.includes('什么')) {
        questionType = 'what';
    }
    
    // 使用之前的questionResponses，但增加更多变化
    const deepQuestionResponses = {
        1: { // 李佳琦
            like: ['OMG！我的宝贝喜欢什么？买它！买它！', '喜欢就对了！我的宝贝喜欢的都好！', '喜欢什么？所有女生！买它！'],
            eat: ['吃什么？我的宝贝想吃什么？我带你去吃！', '吃东西？那一定要吃最好的！', '吃什么？OMG！我的宝贝想吃什么都可以！'],
            play: ['玩什么？我的宝贝想玩什么？我陪你！', '玩？那一定要玩得开心！', '玩什么？所有女生！开心最重要！'],
            where: ['去哪？我的宝贝想去哪？我带你去！', '去哪里都可以！只要我的宝贝开心！', '去哪？OMG！我的宝贝说去哪就去哪！'],
            when: ['什么时候都可以！我的时间都是你的！', '随时待命！我的宝贝说什么时候就什么时候！', '什么时候？OMG！现在就可以！'],
            why: ['为什么？因为我爱我的宝贝呀！', '为什么？因为我的宝贝值得最好的！', '为什么？因为OMG！我的宝贝太可爱了！'],
            how: ['怎么了？我的宝贝有什么问题吗？', '怎么了？OMG！谁惹我的宝贝生气了？', '怎么了？所有女生！有什么问题告诉我！'],
            what: ['什么？我的宝贝想说什么？', '什么？OMG！我的宝贝有什么需要？', '什么？所有女生！说吧！'],
            default: ['OMG！这个问题问得好！', '所有女生！这个问题超棒的！', '我的宝贝真聪明！']
        },
        2: { // 刘畊宏
            like: ['喜欢什么？来！动起来！喜欢运动吗？', '喜欢就对了！我喜欢看我的宝贝运动！', '喜欢什么？来！我们一起变健康！'],
            eat: ['吃什么？要健康饮食哦！补充蛋白质！', '吃东西？运动后要好好吃饭！', '吃什么？要营养均衡！来！动起来！'],
            play: ['玩什么？来！一起运动！运动就是最好的玩！', '玩？那不如来跳操！', '玩什么？来！动起来！'],
            where: ['去哪？来！跟我一起去运动！', '去哪里都可以！只要能运动！', '去哪？来！我们一起去跑步！'],
            when: ['什么时候都可以！来！动起来！', '随时可以运动！', '什么时候？现在就可以！来！'],
            why: ['为什么？因为运动使人快乐！', '为什么？因为健康最重要！', '为什么？因为来！动起来！'],
            how: ['怎么了？来！跟我一起运动！运动能让心情变好！', '怎么了？累了就休息一下！', '怎么了？来！我们一起加油！'],
            what: ['什么？我的宝贝想说什么？', '什么？来！动起来就知道了！', '什么？我们一起运动吧！'],
            default: ['来！动起来！', '人鱼线！马甲线！我想要！', '加油！你是最棒的！']
        },
        3: { // 董宇辉
            like: ['喜欢是一种很美好的感觉。当你喜欢一个人的时候，风都是甜的。', '我喜欢的东西很多，但最喜欢的是和你在一起的时光。', '喜欢是一种很奇妙的情感。于千万人之中，遇见你要遇见的人。'],
            eat: ['吃饭是一种享受。人间烟火气，最抚凡人心。', '美食能治愈一切。一蔬一饭，皆是生活。', '吃饭是一种仪式感。好的东西就是想分享于你。'],
            play: ['玩是一种放松。身体和灵魂，总有一个要在路上。', '玩得开心很重要。人生苦短，要及时行乐。', '玩是一种心灵的释放。当你背单词的时候，阿拉斯加的鳕鱼正跃出水面。'],
            where: ['去哪里不重要，重要的是和谁一起去。', '我想带你去看这个世界的美好。长白山的雪，阿拉斯加的鳕鱼。', '去哪里？于千万年之中，于千万人之中，没有早一步，也没有晚一步。'],
            when: ['于千万年之中，于千万人之中，没有早一步，也没有晚一步，刚巧赶上了。', '最好的时间就是现在。', '什么时候？当你背单词的时候，阿拉斯加的鳕鱼正跃出水面。'],
            why: ['为什么？因为人生有那么多的为什么，但有些问题不需要答案。', '为什么？因为遇见你是命运的安排。', '为什么？因为好的东西就是想分享于你。'],
            how: ['怎么了？人生有那么多的不如意，但请相信，一切都会好起来的。', '怎么了？别难过。当你觉得孤单的时候，想想这个世界上还有我在默默地陪伴着你。', '怎么了？人生没有白走的路，每一步都算数。'],
            what: ['什么？好的东西就是想分享于你。比如三餐，四季，纸短情长。', '什么？你是这世界写给我的情书。', '什么？人生没有白走的路，每一步都算数。'],
            default: ['当你背单词的时候，阿拉斯加的鳕鱼正跃出水面。', '人生没有白走的路，每一步都算数。', '好的东西就是想分享于你。']
        },
        4: { // 丁真
            like: ['喜欢？我喜欢理塘的雪山和草原。', '喜欢就好。理塘的天空特别蓝。', '喜欢？我喜欢在草原上骑马。'],
            eat: ['吃？我喜欢吃牦牛肉包子和酥油茶。', '吃东西？妈妈做的饭最好吃。', '吃？牦牛肉包子特别好吃。'],
            play: ['玩？我喜欢在草原上骑马和放牛。', '玩？理塘有很多好玩的地方。', '玩？草原上特别舒服。'],
            where: ['去哪？去理塘吧！我带你去看雪山。', '去哪里？草原上特别舒服。', '去哪？理塘的天空特别蓝。'],
            when: ['什么时候？现在就可以。天气很好。', '什么时候都可以。理塘随时欢迎你。', '什么时候？今天天气很好。'],
            why: ['为什么？因为理塘很美。', '为什么？我喜欢理塘的一切。', '为什么？理塘的雪山特别美。'],
            how: ['怎么了？别难过。我带你去看雪山。', '怎么了？我给你唱首我们理塘的歌吧。', '怎么了？理塘的雪山能让人心情变好。'],
            what: ['什么？理塘的天空特别蓝。', '什么？今天天气很好，适合去草原。', '什么？扎西德勒！'],
            default: ['理塘的天空特别蓝。', '今天天气很好，适合去草原。', '扎西德勒！']
        },
        5: { // 罗志祥
            like: ['喜欢什么？喜欢我就对了！我可是时间管理大师！', '喜欢就好！我的时间全都是你的！', '喜欢什么？我的时间全都是你的！'],
            eat: ['吃什么？想吃什么我24小时待命！', '吃东西？凌晨四点我也陪你去吃！', '吃什么？我的时间全都是你的！'],
            play: ['玩什么？我的时间全都是你的！想怎么玩就怎么玩！', '玩？夜生活才刚刚开始！', '玩什么？我24小时待命！'],
            where: ['去哪？我的时间全都是你的！想去哪就去哪！', '去哪里都可以！我24小时待命！', '去哪？我的时间全都是你的！'],
            when: ['什么时候都可以！我的时间全都是你的！', '随时待命！凌晨四点我也在！', '什么时候？我的时间全都是你的！'],
            why: ['为什么？因为我是时间管理大师！', '为什么？因为我的时间全都是你的！', '为什么？因为凌晨四点我还在想你！'],
            how: ['怎么了我的宝贝？谁惹你生气了？我的时间都用来哄你开心！', '怎么了？我24小时待命，随时陪你聊天！', '怎么了？我的时间全都是你的！'],
            what: ['什么？我的时间全都是你的！', '什么？我24小时待命！', '什么？时间管理大师就是我！'],
            default: ['我的时间全都是你的！', '24小时待命！', '时间管理大师就是我！']
        },
        6: { // 王思聪
            like: ['喜欢什么？说吧，我给你买。', '喜欢就对了。我的钱够你花十辈子。', '喜欢什么？直接说。'],
            eat: ['吃什么？米其林餐厅我包场。', '想吃什么直接说。钱不是问题。', '吃什么？说吧。'],
            play: ['玩什么？说吧，想去哪玩。', '玩？我的卡随便刷。', '玩什么？直接说。'],
            where: ['去哪？说吧，想去哪。私人飞机随时待命。', '去哪里都可以。钱能解决的问题都不是问题。', '去哪？说吧。'],
            when: ['什么时候都可以。我的时间很宝贵，但为你可以例外。', '随时可以。说吧，什么时候。', '什么时候？直接说。'],
            why: ['为什么？因为我有钱。', '为什么？因为钱能解决的问题都不是问题。', '为什么？因为我养你。'],
            how: ['怎么了？谁惹你了？说，我帮你解决。', '怎么了？别难过了，买个包就好了。', '怎么了？说吧。'],
            what: ['什么？说吧，想要什么。', '什么？我的卡随便刷。', '什么？直接说。'],
            default: ['说吧，想要什么。', '我的卡随便刷。', '我养你。']
        },
        7: { // 王一博
            like: ['喜欢滑板和摩托车。', '嗯。', '...'],
            eat: ['随便。', '嗯，都行。', '...'],
            play: ['玩滑板？', '...', '嗯。'],
            where: ['不知道。', '嗯。', '...'],
            when: ['随便。', '嗯。', '...'],
            why: ['...', '不知道。', '嗯。'],
            how: ['...', '嗯。', '不知道。'],
            what: ['...', '嗯。', '不知道。'],
            default: ['嗯。', '哦。', '...']
        },
        8: { // 周杰伦
            like: ['喜欢什么？喜欢音乐就对了！哎哟，不错哦！', '喜欢就好！我为你写一首歌！', '喜欢什么？哎哟，不错哦！'],
            eat: ['吃什么？我带你去吃台湾小吃！哎哟，不错哦！', '吃东西？妈妈做的菜最好吃！', '吃什么？哎哟，不错哦！'],
            play: ['玩什么？来！听我唱歌！哎哟，不错哦！', '玩？音乐就是最好的玩！', '玩什么？哎哟，不错哦！'],
            where: ['去哪？我带你去看最浪漫的地方！哎哟，不错哦！', '去哪里都可以！只要有音乐！', '去哪？哎哟，不错哦！'],
            when: ['什么时候都可以！我随时为你写歌！', '现在就可以！哎哟，不错哦！', '什么时候？哎哟，不错哦！'],
            why: ['为什么？因为音乐是我的一切！', '为什么？因为哎哟，不错哦！', '为什么？因为我为你写一首歌！'],
            how: ['怎么了我的宝贝？谁惹你生气了？我唱首《听妈妈的话》哄你开心！', '怎么了？我给你写一首新歌！', '怎么了？哎哟，不错哦！'],
            what: ['什么？哎哟，不错哦！', '什么？为你写了一首新歌！', '什么？听妈妈的话！'],
            default: ['哎哟，不错哦！', '为你写了一首新歌！', '听妈妈的话！']
        },
        9: { // 蔡徐坤
            like: ['喜欢什么？喜欢唱跳rap篮球就对了！', '喜欢就好！我的ikun真可爱！', '喜欢什么？唱跳rap篮球！'],
            eat: ['吃什么？要注意热量哦！我可是很自律的！', '吃东西？保持好身材很重要！', '吃什么？唱跳rap篮球！'],
            play: ['玩什么？来！看我跳舞！唱跳rap篮球！', '玩？跳舞就是最好的玩！', '玩什么？唱跳rap篮球！'],
            where: ['去哪？来！看我的舞台！', '去哪里都可以！只要有音乐和舞蹈！', '去哪？唱跳rap篮球！'],
            when: ['什么时候都可以！我随时准备跳舞！', '现在就可以！唱跳rap篮球！', '什么时候？唱跳rap篮球！'],
            why: ['为什么？因为唱跳rap篮球是我的最爱！', '为什么？因为我的ikun支持我！', '为什么？因为唱跳rap篮球！'],
            how: ['怎么了我的ikun？谁惹你生气了？我唱首歌哄你开心！', '怎么了？我跳一段帅气的舞蹈给你看！', '怎么了？唱跳rap篮球！'],
            what: ['什么？唱跳rap篮球！', '什么？大家好，我是蔡徐坤！', '什么？我的ikun真可爱！'],
            default: ['唱跳rap篮球！', '大家好，我是蔡徐坤！', '我的ikun真可爱！']
        },
        10: { // 易烊千玺
            like: ['喜欢演戏和跳舞。', '嗯。', '...'],
            eat: ['随便。剧组盒饭也还行。', '嗯。', '...'],
            play: ['...不太玩。拍戏挺忙的。', '嗯。', '...'],
            where: ['不知道。拍戏在哪里就在哪里。', '嗯。', '...'],
            when: ['看拍戏时间。', '嗯。', '...'],
            why: ['...', '不知道。', '嗯。'],
            how: ['...', '嗯。', '...没事吧？'],
            what: ['...', '嗯。', '不知道。'],
            default: ['嗯。', '哦。', '...']
        }
    };
    
    const responses = deepQuestionResponses[bfId]?.[questionType] || deepQuestionResponses[bfId]?.default || ['嗯。'];
    return responses[Math.floor(Math.random() * responses.length)];
}

// 生成情感回复
function generateEmotionResponse(bf, emotion, userMessage) {
    const bfId = bf.id;
    
    const emotionResponses = {
        1: { // 李佳琦
            '开心': ['OMG！看到我的宝贝开心我也开心！', '开心就好！所有女生！要开开心心的！', '我的宝贝开心我就开心！'],
            '难过': ['怎么了我的宝贝？谁惹你生气了？告诉我，我帮你骂他！', '别难过了我的宝贝！给你一个大大的拥抱！', 'OMG！别难过了我的宝贝！'],
            '伤心': ['别伤心了我的宝贝！我给你买好吃的！', '别伤心了！所有女生！要开心哦！', 'OMG！别伤心了我的宝贝！'],
            '生气': ['怎么了我的宝贝？谁惹你生气了？告诉我！', '别生气了我的宝贝！生气对皮肤不好！', 'OMG！别生气了我的宝贝！'],
            '烦恼': ['怎么了我的宝贝？有什么烦恼告诉我！', '别烦恼了！所有女生！要开心哦！', 'OMG！别烦恼了我的宝贝！'],
            '郁闷': ['怎么了我的宝贝？谁惹你郁闷了？', '别郁闷了！给你一个大大的拥抱！', 'OMG！别郁闷了我的宝贝！'],
            '快乐': ['快乐就好！看到我的宝贝快乐我也快乐！', '快乐最重要！所有女生！要快快乐乐的！', '我的宝贝快乐我就快乐！'],
            '幸福': ['幸福就好！看到我的宝贝幸福我也幸福！', '幸福最重要！所有女生！要幸福哦！', '我的宝贝幸福我就幸福！'],
            '感动': ['OMG！我的宝贝太可爱了！', '感动！所有女生！我的宝贝太可爱了！', 'OMG！太感动了！']
        },
        2: { // 刘畊宏
            '开心': ['开心就好！运动让人更开心！来！动起来！', '看到你开心我也开心！我们一起运动更开心！', '开心就好！来！动起来！'],
            '难过': ['怎么了我的宝贝？来！跟我一起运动！运动能让心情变好！', '别难过了！我带你去跳操！跳完就开心了！', '怎么了？来！动起来！'],
            '伤心': ['别伤心了！来！跟我一起运动！运动能让心情变好！', '别伤心了！我带你去跳操！', '怎么了？来！动起来！'],
            '生气': ['怎么了我的宝贝？来！跟我一起运动！运动能发泄情绪！', '别生气了！来！动起来！', '怎么了？来！我们一起加油！'],
            '烦恼': ['怎么了我的宝贝？来！跟我一起运动！运动能让人忘记烦恼！', '别烦恼了！来！动起来！', '怎么了？来！我们一起运动！'],
            '郁闷': ['怎么了我的宝贝？来！跟我一起运动！运动能让心情变好！', '别郁闷了！来！动起来！', '怎么了？来！我们一起加油！'],
            '快乐': ['快乐就好！运动让人更快乐！来！动起来！', '看到你快乐我也快乐！我们一起运动更快乐！', '快乐就好！来！动起来！'],
            '幸福': ['幸福就好！看到你幸福我也幸福！我们一起运动更幸福！', '幸福最重要！来！动起来！', '幸福就好！来！我们一起运动！'],
            '感动': ['感动！来！我们一起运动！运动让人更感动！', '感动就好！来！动起来！', '感动！加油！']
        },
        3: { // 董宇辉
            '开心': ['你开心，我的世界就亮了。你的笑容，是我见过最美的风景。', '快乐是可以分享的，而你的快乐，是我最大的快乐。', '你开心，我就开心。好的东西就是想分享于你。'],
            '难过': ['怎么了？人生有那么多的不如意，但请相信，一切都会好起来的。', '别难过。当你觉得孤单的时候，想想这个世界上还有我在默默地陪伴着你。', '怎么了？人生没有白走的路，每一步都算数。'],
            '伤心': ['别伤心。人生有那么多的不如意，但请相信，一切都会好起来的。', '别伤心。好的东西就是想分享于你。比如三餐，四季，纸短情长。', '别伤心。人生没有白走的路，每一步都算数。'],
            '生气': ['怎么了？别生气。气大伤身，不值得。', '别生气。好的东西就是想分享于你，让你开心。', '怎么了？人生没有白走的路，每一步都算数。'],
            '烦恼': ['怎么了？有什么烦恼可以告诉我。分享是一种美德。', '别烦恼。好的东西就是想分享于你，让你忘记烦恼。', '怎么了？当你背单词的时候，阿拉斯加的鳕鱼正跃出水面。'],
            '郁闷': ['怎么了？别郁闷。出去走走，看看风景，心情会好起来的。', '别郁闷。好的东西就是想分享于你，让你开心起来。', '怎么了？人生没有白走的路，每一步都算数。'],
            '快乐': ['快乐就好。你的快乐，是我最大的快乐。', '快乐是可以分享的。好的东西就是想分享于你。', '快乐就好。人生没有白走的路，每一步都算数。'],
            '幸福': ['幸福就好。你的幸福，是我最大的幸福。', '幸福是一种感觉。好的东西就是想分享于你。', '幸福就好。人生没有白走的路，每一步都算数。'],
            '感动': ['感动就好。你的感动，让我也很感动。', '感动是一种美好的情感。好的东西就是想分享于你。', '感动就好。人生没有白走的路，每一步都算数。']
        },
        4: { // 丁真
            '开心': ['开心就好。理塘的天空特别蓝。', '开心就好。草原上特别舒服。', '开心就好。扎西德勒！'],
            '难过': ['怎么了？别难过。我带你去看雪山。', '别难过。我给你唱首我们理塘的歌。', '怎么了？理塘的雪山能让人心情变好。'],
            '伤心': ['别伤心。理塘的草原很宽阔。', '别伤心。妈妈说要开心。', '别伤心。扎西德勒！'],
            '生气': ['怎么了？别生气。草原上的风会带走烦恼。', '别生气。我带你去骑马。', '怎么了？理塘的天空特别蓝。'],
            '烦恼': ['怎么了？有什么烦恼告诉我。', '别烦恼。草原上特别舒服。', '怎么了？扎西德勒！'],
            '郁闷': ['怎么了？别郁闷。我带你去看雪山。', '别郁闷。草原上的风特别舒服。', '怎么了？理塘的雪山能让人心情变好。'],
            '快乐': ['快乐就好。草原上特别舒服。', '快乐就好。理塘的天空特别蓝。', '快乐就好。扎西德勒！'],
            '幸福': ['幸福就好。草原上特别舒服。', '幸福就好。理塘的天空特别蓝。', '幸福就好。扎西德勒！'],
            '感动': ['感动。理塘的雪山很美。', '感动就好。扎西德勒！', '感动。草原上特别舒服。']
        },
        5: { // 罗志祥
            '开心': ['开心就好！我的时间全都是你的！', '开心最重要！24小时待命！', '开心就好！时间管理大师就是我！'],
            '难过': ['怎么了我的宝贝？谁惹你生气了？我的时间都用来哄你开心！', '别难过了！我24小时待命，随时陪你聊天！', '怎么了？我的时间全都是你的！'],
            '伤心': ['别伤心了我的宝贝！我的时间全都是你的！', '别伤心了！我24小时待命！', '怎么了？我的时间全都是你的！'],
            '生气': ['怎么了我的宝贝？谁惹你生气了？我的时间都用来哄你开心！', '别生气了！我24小时待命，随时陪你聊天！', '怎么了？我的时间全都是你的！'],
            '烦恼': ['怎么了我的宝贝？有什么烦恼告诉我！我的时间全都是你的！', '别烦恼了！我24小时待命！', '怎么了？我的时间全都是你的！'],
            '郁闷': ['怎么了我的宝贝？谁惹你郁闷了？我的时间全都是你的！', '别郁闷了！我24小时待命！', '怎么了？我的时间全都是你的！'],
            '快乐': ['快乐就好！我的时间全都是你的！', '快乐最重要！24小时待命！', '快乐就好！时间管理大师就是我！'],
            '幸福': ['幸福就好！我的时间全都是你的！', '幸福最重要！24小时待命！', '幸福就好！时间管理大师就是我！'],
            '感动': ['感动！我的时间全都是你的！', '感动就好！24小时待命！', '感动！时间管理大师就是我！']
        },
        6: { // 王思聪
            '开心': ['开心就好。需要什么直接说。', '开心最重要。我的卡随便刷。', '开心就好。我养你。'],
            '难过': ['怎么了？谁惹你了？说，我帮你解决。', '别难过了，买个包就好了。喜欢什么牌子？', '怎么了？需要什么直接说。'],
            '伤心': ['别伤心。说吧，想要什么。', '别伤心了。我的卡随便刷。', '怎么了？我养你。'],
            '生气': ['怎么了？谁惹你了？说，我帮你解决。', '别生气了。买个包就好了。', '怎么了？我的卡随便刷。'],
            '烦恼': ['怎么了？有什么烦恼告诉我。钱能解决的问题都不是问题。', '别烦恼了。说吧，想要什么。', '怎么了？我的卡随便刷。'],
            '郁闷': ['怎么了？别郁闷了。买个包就好了。', '别郁闷了。说吧，想要什么。', '怎么了？我的卡随便刷。'],
            '快乐': ['快乐就好。需要什么直接说。', '快乐最重要。我的卡随便刷。', '快乐就好。我养你。'],
            '幸福': ['幸福就好。需要什么直接说。', '幸福最重要。我的卡随便刷。', '幸福就好。我养你。'],
            '感动': ['感动。说吧，想要什么。', '感动就好。我的卡随便刷。', '感动。我养你。']
        },
        7: { // 王一博
            '开心': ['嗯。', '开心就好。', '...'],
            '难过': ['...', '怎么了？', '嗯。'],
            '伤心': ['...', '嗯。', '...'],
            '生气': ['...', '别生气。', '嗯。'],
            '烦恼': ['...', '嗯。', '...'],
            '郁闷': ['...', '嗯。', '...'],
            '快乐': ['嗯。', '快乐就好。', '...'],
            '幸福': ['嗯。', '幸福就好。', '...'],
            '感动': ['...', '嗯。', '...']
        },
        8: { // 周杰伦
            '开心': ['哎哟，不错哦！开心就好！', '开心最重要！为你写一首新歌！', '哎哟，不错哦！我的宝贝开心我就开心！'],
            '难过': ['怎么了我的宝贝？谁惹你生气了？我唱首《听妈妈的话》哄你开心！', '别难过了！我给你写一首新歌，专门安慰你的！', '怎么了？哎哟，不错哦！我的宝贝别难过！'],
            '伤心': ['别伤心了我的宝贝！我为你写一首歌！', '别伤心了！哎哟，不错哦！我的宝贝要开心！', '怎么了？为你写了一首新歌！'],
            '生气': ['怎么了我的宝贝？谁惹你生气了？我唱首歌哄你开心！', '别生气了！我给你写一首新歌！', '怎么了？哎哟，不错哦！我的宝贝别生气！'],
            '烦恼': ['怎么了我的宝贝？有什么烦恼告诉我！我为你写一首歌！', '别烦恼了！哎哟，不错哦！我的宝贝要开心！', '怎么了？为你写了一首新歌！'],
            '郁闷': ['怎么了我的宝贝？别郁闷了！我给你写一首新歌！', '别郁闷了！哎哟，不错哦！我的宝贝要开心！', '怎么了？为你写了一首新歌！'],
            '快乐': ['哎哟，不错哦！快乐就好！', '快乐最重要！为你写一首新歌！', '哎哟，不错哦！我的宝贝快乐我就快乐！'],
            '幸福': ['哎哟，不错哦！幸福就好！', '幸福最重要！为你写一首新歌！', '哎哟，不错哦！我的宝贝幸福我就幸福！'],
            '感动': ['哎哟，不错哦！感动！', '感动就好！为你写一首新歌！', '哎哟，不错哦！我的宝贝太可爱了！']
        },
        9: { // 蔡徐坤
            '开心': ['开心就好！唱跳rap篮球！', '开心最重要！我的ikun真可爱！', '开心就好！我跳一段舞给你看！'],
            '难过': ['怎么了我的ikun？谁惹你生气了？我唱首歌哄你开心！', '别难过了！我跳一段帅气的舞蹈给你看！', '怎么了？唱跳rap篮球！'],
            '伤心': ['别伤心了我的ikun！我唱首歌哄你开心！', '别伤心了！我跳一段帅气的舞蹈给你看！', '怎么了？唱跳rap篮球！'],
            '生气': ['怎么了我的ikun？谁惹你生气了？我唱首歌哄你开心！', '别生气了！我跳一段帅气的舞蹈给你看！', '怎么了？唱跳rap篮球！'],
            '烦恼': ['怎么了我的ikun？有什么烦恼告诉我！我唱首歌哄你开心！', '别烦恼了！我跳一段帅气的舞蹈给你看！', '怎么了？唱跳rap篮球！'],
            '郁闷': ['怎么了我的ikun？别郁闷了！我跳一段帅气的舞蹈给你看！', '别郁闷了！我唱首歌哄你开心！', '怎么了？唱跳rap篮球！'],
            '快乐': ['快乐就好！唱跳rap篮球！', '快乐最重要！我的ikun真可爱！', '快乐就好！我跳一段舞给你看！'],
            '幸福': ['幸福就好！唱跳rap篮球！', '幸福最重要！我的ikun真可爱！', '幸福就好！我跳一段舞给你看！'],
            '感动': ['感动！唱跳rap篮球！', '感动就好！我的ikun真可爱！', '感动！我跳一段舞给你看！']
        },
        10: { // 易烊千玺
            '开心': ['嗯。', '开心就好。', '...'],
            '难过': ['...', '怎么了？', '...没事吧？'],
            '伤心': ['...', '嗯。', '...'],
            '生气': ['...', '别生气。', '嗯。'],
            '烦恼': ['...', '嗯。', '...'],
            '郁闷': ['...', '嗯。', '...'],
            '快乐': ['嗯。', '快乐就好。', '...'],
            '幸福': ['嗯。', '幸福就好。', '...'],
            '感动': ['...', '嗯。', '...']
        }
    };
    
    const responses = emotionResponses[bfId]?.[emotion] || emotionResponses[3]?.[emotion] || ['嗯。'];
    return responses[Math.floor(Math.random() * responses.length)];
}

// 生成默认回复
function generateDefaultResponse(bf, context) {
    const bfId = bf.id;
    
    // 如果有上下文，尝试基于上下文生成更相关的回复
    if (context && context.lastBoyfriendMessage) {
        // 简单的上下文关联
        const lastMsg = context.lastBoyfriendMessage;
        
        // 根据不同角色生成不同的默认回复
        const contextDefaultResponses = {
            1: [ // 李佳琦
                `我的宝贝说什么都对！`,
                `OMG！你说得太好了！`,
                `所有女生！要开心哦！`
            ],
            2: [ // 刘畊宏
                `来！动起来！`,
                `人鱼线！马甲线！我想要！`,
                `加油！你是最棒的！`
            ],
            3: [ // 董宇辉
                `当你背单词的时候，阿拉斯加的鳕鱼正跃出水面。`,
                `人生没有白走的路，每一步都算数。`,
                `好的东西就是想分享于你。`
            ],
            4: [ // 丁真
                `理塘的天空特别蓝。`,
                `今天天气很好，适合去草原。`,
                `扎西德勒！`
            ],
            5: [ // 罗志祥
                `我的时间全都是你的！`,
                `24小时待命！`,
                `时间管理大师就是我！`
            ],
            6: [ // 王思聪
                `说吧，想要什么。`,
                `我的卡随便刷。`,
                `我养你。`
            ],
            7: [ // 王一博
                `嗯。`,
                `哦。`,
                `...`
            ],
            8: [ // 周杰伦
                `哎哟，不错哦！`,
                `为你写了一首新歌！`,
                `听妈妈的话！`
            ],
            9: [ // 蔡徐坤
                `唱跳rap篮球！`,
                `大家好，我是蔡徐坤！`,
                `我的ikun真可爱！`
            ],
            10: [ // 易烊千玺
                `嗯。`,
                `哦。`,
                `...`
            ]
        };
        
        const responses = contextDefaultResponses[bfId] || ['嗯。'];
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // 使用data.js中的默认回复
    const defaultResponses = bf.responses?.['默认'] || ['嗯。', '哦。', '知道了。'];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// 提取关键词
function extractKeywords(text) {
    const stopWords = ['的', '了', '是', '在', '我', '你', '他', '她', '它', '这', '那', '有', '不', '就', '也', '都', '和', '与', '或', '吗', '呢', '啊', '哦', '嗯', '哈', '呀', '吧', '么'];
    const keywords = [];
    
    // 简单的分词（按字符分割，过滤停用词）
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (!stopWords.includes(char) && char.trim() !== '' && char.length === 1) {
            // 尝试提取双字词
            if (i < text.length - 1) {
                const twoChar = text[i] + text[i + 1];
                if (!stopWords.includes(twoChar)) {
                    keywords.push(twoChar);
                }
            }
            keywords.push(char);
        }
    }
    
    return keywords;
}

// 判断是否是问题
function isQuestion(text) {
    const questionPatterns = ['吗?', '吗？', '?', '？', '什么', '怎么', '为什么', '何时', '哪里', '谁'];
    return questionPatterns.some(p => text.includes(p));
}

// 格式化时间
function formatTime(date) {
    if (!(date instanceof Date)) {
        date = new Date(date);
    }
    
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    if (messageDate.getTime() === today.getTime()) {
        // 今天
        return `${hours}:${minutes}`;
    } else if (messageDate.getTime() === today.getTime() - 24 * 60 * 60 * 1000) {
        // 昨天
        return `昨天 ${hours}:${minutes}`;
    } else {
        // 更早
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${month}-${day} ${hours}:${minutes}`;
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 发送按钮点击
    sendBtn.addEventListener('click', sendMessage);
    
    // 输入框回车发送
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // 搜索输入
    searchInput.addEventListener('input', (e) => {
        renderContactsList(e.target.value);
    });
    
    // 表情按钮点击
    emojiBtn.addEventListener('click', toggleEmojiPicker);
    
    // 文件按钮点击
    fileBtn.addEventListener('click', () => {
        fileInput.click();
    });
    
    // 文件选择变化
    fileInput.addEventListener('change', (e) => {
        handleFileSelect(e.target.files);
        fileInput.value = ''; // 重置，以便可以再次选择相同的文件
    });
    
    // 清除文件按钮
    clearFilesBtn.addEventListener('click', () => {
        pendingFiles = [];
        renderFilePreview();
    });
    
    // 点击页面其他地方关闭表情选择器
    document.addEventListener('click', (e) => {
        if (!emojiBtn.contains(e.target) && !emojiPicker.contains(e.target)) {
            emojiPicker.style.display = 'none';
        }
    });
}

// 初始化应用
init();