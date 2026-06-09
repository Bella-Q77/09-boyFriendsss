let currentCharacter = null;
let contactsElement = null;
let messagesElement = null;
let messageInput = null;
let sendBtn = null;
let searchInput = null;
let chatHeader = null;
let chatAvatar = null;
let chatName = null;
let chatStatus = null;

const chatHistory = {};

function initializeChatHistory() {
    characters.forEach(char => {
        chatHistory[char.id] = [];
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initializeChatHistory();
    initializeElements();
    renderContacts();
    bindEvents();
});

function initializeElements() {
    contactsElement = document.getElementById('contactsList');
    messagesElement = document.getElementById('chatMessages');
    messageInput = document.getElementById('messageInput');
    sendBtn = document.getElementById('sendBtn');
    searchInput = document.getElementById('searchInput');
    chatHeader = document.getElementById('chatHeader');
    chatAvatar = document.getElementById('chatAvatar');
    chatName = document.getElementById('chatName');
    chatStatus = document.getElementById('chatStatus');
}

function renderContacts(filterText = '') {
    contactsElement.innerHTML = '';
    
    const filteredCharacters = characters.filter(char => {
        if (!filterText) return true;
        return char.name.includes(filterText) || 
               char.nickname.includes(filterText);
    });
    
    filteredCharacters.forEach(char => {
        const contactItem = document.createElement('div');
        contactItem.className = 'contact-item';
        contactItem.dataset.id = char.id;
        
        const lastMessage = chatHistory[char.id] && chatHistory[char.id].length > 0 
            ? chatHistory[char.id][chatHistory[char.id].length - 1] 
            : null;
        
        const previewText = lastMessage 
            ? (lastMessage.isSelf ? '你: ' + lastMessage.text : lastMessage.text)
            : '点击开始聊天';
        
        const timeText = lastMessage 
            ? formatTime(lastMessage.timestamp)
            : '';
        
        contactItem.innerHTML = `
            <div class="contact-avatar">
                <img src="${char.avatar}" alt="${char.name}">
            </div>
            <div class="contact-info">
                <div class="contact-name">${char.name}</div>
                <div class="contact-preview">${previewText}</div>
            </div>
            <div class="contact-time">${timeText}</div>
        `;
        
        contactItem.addEventListener('click', () => {
            selectCharacter(char.id);
        });
        
        if (currentCharacter && currentCharacter.id === char.id) {
            contactItem.classList.add('active');
        }
        
        contactsElement.appendChild(contactItem);
    });
}

function selectCharacter(id) {
    currentCharacter = characters.find(c => c.id === id);
    
    updateContactActiveState();
    updateChatHeader();
    renderMessages();
    
    if (chatHistory[id].length === 0) {
        const greeting = getRandomFromArray(currentCharacter.greetings);
        addMessage(greeting, false);
    }
}

function updateContactActiveState() {
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.classList.remove('active');
        if (parseInt(item.dataset.id) === currentCharacter.id) {
            item.classList.add('active');
        }
    });
}

function updateChatHeader() {
    chatAvatar.innerHTML = `<img src="${currentCharacter.avatar}" alt="${currentCharacter.name}">`;
    chatName.textContent = currentCharacter.name + ' (' + currentCharacter.nickname + ')';
    chatStatus.textContent = '在线';
}

function renderMessages() {
    messagesElement.innerHTML = '';
    
    if (!currentCharacter || chatHistory[currentCharacter.id].length === 0) {
        if (!currentCharacter) {
            messagesElement.innerHTML = `
                <div class="welcome-message">
                    <p>欢迎来到「时间管理大师」</p>
                    <p>请从左侧选择一个男朋友开始聊天 💬</p>
                </div>
            `;
        }
        return;
    }
    
    const history = chatHistory[currentCharacter.id];
    
    history.forEach(msg => {
        addMessageToDOM(msg.text, msg.isSelf, msg.timestamp, false);
    });
    
    scrollToBottom();
}

function addMessageToDOM(text, isSelf, timestamp = null, animate = true) {
    const messageItem = document.createElement('div');
    messageItem.className = 'message-item ' + (isSelf ? 'self' : 'other');
    
    const avatar = isSelf 
        ? 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiNGRkU0RTEiLz4KPGNpcmNsZSBjeD0iMjAiIGN5PSIxNSIgcj0iNSIgZmlsbD0iIzY2NjY2NiIvPgo8cGF0aCBkPSJNMTAgMzBDMTAgMjUuNTgxOCAxNC40Nzc1IDIyIDIwIDIyQzI1LjUyMjUgMjIgMzAgMjUuNTgxOCAzMCAzMEgxMFoiIGZpbGw9IiM2NjY2NjYiLz4KPC9zdmc+'
        : currentCharacter.avatar;
    
    const timeText = timestamp ? formatTime(timestamp) : formatTime(new Date());
    
    messageItem.innerHTML = `
        <div class="message-avatar">
            <img src="${avatar}" alt="">
        </div>
        <div class="message-content">
            <div class="message-bubble">${escapeHtml(text)}</div>
            <div class="message-time">${timeText}</div>
        </div>
    `;
    
    if (animate) {
        messageItem.style.animation = 'fadeIn 0.3s ease';
    }
    
    messagesElement.appendChild(messageItem);
    scrollToBottom();
}

function addMessage(text, isSelf) {
    if (!currentCharacter) return;
    
    const timestamp = new Date();
    
    chatHistory[currentCharacter.id].push({
        text: text,
        isSelf: isSelf,
        timestamp: timestamp
    });
    
    addMessageToDOM(text, isSelf, timestamp);
    renderContacts();
}

function sendMessage() {
    const text = messageInput.value.trim();
    
    if (!text || !currentCharacter) return;
    
    addMessage(text, true);
    messageInput.value = '';
    
    setTimeout(() => {
        const response = generateResponseIntelligent(text);
        addMessage(response, false);
    }, 500 + Math.random() * 1000);
}

function recognizeIntent(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const pattern of intentPatterns) {
        for (const keyword of pattern.keywords) {
            if (lowerMessage.includes(keyword)) {
                return pattern.intent;
            }
        }
    }
    
    return 'default';
}

function generateBaseAnswer(intent) {
    switch (intent) {
        case 'greeting':
            return getRandomFromArray(baseAnswers.greetings);
        case 'thanks':
            return getRandomFromArray(baseAnswers.thanks);
        case 'love':
            return getRandomFromArray(baseAnswers.love);
        case 'miss':
            return getRandomFromArray(baseAnswers.miss);
        case 'happy':
            return getRandomFromArray(baseAnswers.happy);
        case 'sad':
            return getRandomFromArray(baseAnswers.sad);
        case 'angry':
            return getRandomFromArray(baseAnswers.angry);
        case 'hungry':
            return getRandomFromArray(baseAnswers.hungry);
        case 'tired':
            return getRandomFromArray(baseAnswers.tired);
        case 'sleep':
            return getRandomFromArray(baseAnswers.sleep);
        case 'work':
            return getRandomFromArray(baseAnswers.work);
        default:
            return getRandomFromArray(baseAnswers.default);
    }
}

function applyStyleTemplate(baseAnswer, character) {
    if (!character || !character.styleTemplate) {
        return baseAnswer;
    }
    
    const style = character.styleTemplate;
    let styledAnswer = baseAnswer;
    
    for (const [keyWord, replacements] of Object.entries(style.wordReplacements)) {
        if (styledAnswer.includes(keyWord)) {
            styledAnswer = styledAnswer.replace(keyWord, getRandomFromArray(replacements));
        }
    }
    
    if (style.catchphrases && style.catchphrases.length > 0) {
        const addCatchphrase = Math.random() < 0.3;
        if (addCatchphrase) {
            const catchphrase = getRandomFromArray(style.catchphrases);
            styledAnswer = catchphrase + ' ' + styledAnswer;
        }
    }
    
    if (style.sentenceModifiers) {
        const modifiers = style.sentenceModifiers;
        
        if (modifiers.addExclamation) {
            if (!styledAnswer.includes('！') && !styledAnswer.includes('!')) {
                styledAnswer = styledAnswer.replace(/[。.？?]$/, '') + '！';
            }
        }
        
        if (modifiers.addPassion && Math.random() < modifiers.addPassion) {
            styledAnswer = 'PASSION！！！ ' + styledAnswer;
        }
        
        if (modifiers.addSuper && Math.random() < modifiers.addSuper) {
            if (styledAnswer.includes('爱')) {
                styledAnswer = styledAnswer.replace('爱', '超级超级爱');
            }
            if (styledAnswer.includes('想')) {
                styledAnswer = styledAnswer.replace('想', '超级超级想');
            }
        }
    }
    
    return styledAnswer;
}

function addInteractionQuestion(answer, character) {
    if (!character || !character.styleTemplate || !character.styleTemplate.interactionQuestions) {
        return answer;
    }
    
    const questions = character.styleTemplate.interactionQuestions;
    const addQuestion = Math.random() < 0.7;
    
    if (addQuestion) {
        const question = getRandomFromArray(questions);
        if (!answer.includes(question)) {
            return answer + ' ' + question;
        }
    }
    
    return answer;
}

function generateResponseIntelligent(userMessage) {
    if (!currentCharacter) return '';
    
    const intent = recognizeIntent(userMessage);
    
    let baseAnswer = generateBaseAnswer(intent);
    
    let styledAnswer = applyStyleTemplate(baseAnswer, currentCharacter);
    
    let finalAnswer = addInteractionQuestion(styledAnswer, currentCharacter);
    
    const useDefault = Math.random() < 0.3;
    if (useDefault) {
        finalAnswer = getRandomFromArray(currentCharacter.defaultResponses);
    }
    
    return finalAnswer;
}

function getRandomFromArray(arr) {
    if (!arr || arr.length === 0) return '';
    return arr[Math.floor(Math.random() * arr.length)];
}

function formatTime(date) {
    if (!(date instanceof Date)) {
        date = new Date(date);
    }
    
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    return `${hours}:${minutes}`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function scrollToBottom() {
    messagesElement.scrollTop = messagesElement.scrollHeight;
}

function bindEvents() {
    sendBtn.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    searchInput.addEventListener('input', function() {
        renderContacts(this.value);
    });
}
