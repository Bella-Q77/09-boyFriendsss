let currentFriendId = null;
let pendingFiles = [];
let currentEmojiCategory = 'face';
let currentCategory = 'all';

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

const setupScreen = document.getElementById('setup-screen');
const appContainer = document.getElementById('app-container');
const genderOptions = document.getElementById('gender-options');
const ageOptions = document.getElementById('age-options');
const startBtn = document.getElementById('start-btn');
const contactsList = document.getElementById('contacts-list');
const welcomeScreen = document.getElementById('welcome-screen');
const welcomeSubtitle = welcomeScreen ? welcomeScreen.querySelector('.subtitle') : null;
const chatWindow = document.getElementById('chat-window');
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

const addFriendBtn = document.getElementById('add-friend-btn');
const addFriendModal = document.getElementById('add-friend-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCancelBtn = document.getElementById('modal-cancel-btn');
const modalSaveBtn = document.getElementById('modal-save-btn');
const friendNameInput = document.getElementById('friend-name');
const friendAvatarInput = document.getElementById('friend-avatar');
const friendPersonalityInput = document.getElementById('friend-personality');
const friendGreetingInput = document.getElementById('friend-greeting');
const emojiPickerMini = document.getElementById('emoji-picker-mini');

const switchProfileBtn = document.getElementById('switch-profile-btn');
const recommendedFriendsContainer = document.getElementById('recommended-friends');
const searchFriendInput = document.getElementById('search-friend-input');
const searchFriendBtn = document.getElementById('search-friend-btn');
const searchResult = document.getElementById('search-result');
const searchLoading = document.getElementById('search-loading');

let selectedRecommendedFriend = null;
let currentSearchResult = null;
let conversationContext = {};

function init() {
    initChatHistory();
    loadCustomFriends();
    
    const hasProfile = loadUserProfile();
    
    if (hasProfile && userProfile.gender && userProfile.ageGroup) {
        showMainApp();
    } else {
        setupSetupEventListeners();
    }
    
    setupMainEventListeners();
}

function setupSetupEventListeners() {
    genderOptions.addEventListener('click', (e) => {
        const option = e.target.closest('.gender-option');
        if (option) {
            document.querySelectorAll('.gender-option').forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            userProfile.gender = option.dataset.gender;
            checkSetupComplete();
        }
    });
    
    ageOptions.addEventListener('click', (e) => {
        const option = e.target.closest('.age-option');
        if (option) {
            document.querySelectorAll('.age-option').forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            userProfile.ageGroup = option.dataset.age;
            checkSetupComplete();
        }
    });
    
    startBtn.addEventListener('click', () => {
        saveUserProfile();
        showMainApp();
    });
}

function checkSetupComplete() {
    if (userProfile.gender && userProfile.ageGroup) {
        startBtn.disabled = false;
        startBtn.classList.add('ready');
    }
}

function showMainApp() {
    setupScreen.style.display = 'none';
    appContainer.style.display = 'flex';
    
    updateWelcomeMessage();
    
    loadChatHistory();
    renderContactsList();
    renderEmojiTabs();
    renderEmojis();
}

function updateWelcomeMessage() {
    if (!welcomeSubtitle) return;
    
    const agePref = agePreferences[userProfile.ageGroup] || { name: '未知', description: '' };
    let targetText = '';
    let friendType = '';
    
    if (userProfile.gender === 'male') {
        targetText = '女朋友们';
        friendType = '女朋友';
    } else {
        targetText = '男朋友们';
        friendType = '男朋友';
    }
    
    const recommended = getRecommendedFriends();
    welcomeSubtitle.innerHTML = `根据您的年龄（${agePref.name}），已为您推荐 ${recommended.length} 位${friendType}！<br>其中虚拟人设优先展示，点击开始聊天吧~`;
}

function setupMainEventListeners() {
    sendBtn.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    searchInput.addEventListener('input', (e) => {
        renderContactsList(e.target.value);
    });
    
    emojiBtn.addEventListener('click', toggleEmojiPicker);
    fileBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => handleFileSelect(e.target.files));
    clearFilesBtn.addEventListener('click', () => {
        pendingFiles = [];
        renderFilePreview();
    });
    
    if (addFriendBtn) {
        addFriendBtn.addEventListener('click', openAddFriendModal);
    }
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeAddFriendModal);
    }
    if (modalCancelBtn) {
        modalCancelBtn.addEventListener('click', closeAddFriendModal);
    }
    if (modalSaveBtn) {
        modalSaveBtn.addEventListener('click', saveNewFriend);
    }
    
    if (emojiPickerMini) {
        emojiPickerMini.addEventListener('click', (e) => {
            const emojiOption = e.target.closest('.emoji-option');
            if (emojiOption) {
                friendAvatarInput.value = emojiOption.dataset.emoji;
            }
        });
    }
    
    if (addFriendModal) {
        addFriendModal.addEventListener('click', (e) => {
            if (e.target === addFriendModal) {
                closeAddFriendModal();
            }
        });
    }
    
    if (switchProfileBtn) {
        switchProfileBtn.addEventListener('click', switchProfile);
    }
    
    if (searchFriendBtn) {
        searchFriendBtn.addEventListener('click', handleSearchFriend);
    }
    
    if (searchFriendInput) {
        searchFriendInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearchFriend();
            }
        });
    }
    
    const categoryTabs = document.getElementById('category-tabs');
    if (categoryTabs) {
        categoryTabs.addEventListener('click', (e) => {
            const tab = e.target.closest('.category-tab');
            if (tab) {
                document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const category = tab.dataset.category;
                renderContactsList(searchInput ? searchInput.value : '', category);
            }
        });
    }
}

function switchProfile() {
    if (confirm('确定要切换身份吗？这将重新选择性别和年龄，已添加的自定义好友和聊天记录将保留。')) {
        userProfile = { gender: null, ageGroup: null };
        localStorage.removeItem('user_profile');
        appContainer.style.display = 'none';
        setupScreen.style.display = 'flex';
        document.querySelectorAll('.gender-option').forEach(opt => opt.classList.remove('active'));
        document.querySelectorAll('.age-option').forEach(opt => opt.classList.remove('active'));
        startBtn.disabled = true;
        startBtn.classList.remove('ready');
    }
}

function openAddFriendModal() {
    if (addFriendModal) {
        addFriendModal.style.display = 'flex';
        friendNameInput.value = '';
        friendAvatarInput.value = '😊';
        friendPersonalityInput.value = '';
        friendGreetingInput.value = '';
        selectedRecommendedFriend = null;
        currentSearchResult = null;
        if (searchResult) searchResult.style.display = 'none';
        if (searchLoading) searchLoading.style.display = 'none';
        if (searchFriendInput) searchFriendInput.value = '';
        renderRecommendedFriends();
    }
}

function closeAddFriendModal() {
    if (addFriendModal) {
        addFriendModal.style.display = 'none';
        selectedRecommendedFriend = null;
        currentSearchResult = null;
        if (searchResult) searchResult.style.display = 'none';
        if (searchLoading) searchLoading.style.display = 'none';
        if (searchFriendInput) searchFriendInput.value = '';
    }
}

function renderRecommendedFriends() {
    if (!recommendedFriendsContainer) return;
    
    recommendedFriendsContainer.innerHTML = '';
    
    const allCharacters = [];
    
    for (const [name, data] of Object.entries(characterDatabase)) {
        const correctGender = userProfile.gender === 'male' ? 'female' : 
                            userProfile.gender === 'female' ? 'male' : null;
        
        if (correctGender && data.gender && data.gender !== correctGender) {
            continue;
        }
        
        allCharacters.push({
            name: name,
            ...data
        });
    }
    
    if (allCharacters.length === 0) {
        recommendedFriendsContainer.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">暂无推荐选项，请使用搜索或自定义添加</p>';
        return;
    }
    
    const shuffled = [...allCharacters].sort(() => Math.random() - 0.5);
    const top5 = shuffled.slice(0, 5);
    
    top5.forEach(character => {
        const item = document.createElement('div');
        item.className = 'recommended-friend-item';
        item.dataset.name = character.name;
        item.innerHTML = `
            <div class="recommended-friend-avatar">${character.avatar}</div>
            <div class="recommended-friend-name">${character.name}</div>
        `;
        
        item.addEventListener('click', () => selectRecommendedCharacter(character, item));
        recommendedFriendsContainer.appendChild(item);
    });
}

function selectRecommendedCharacter(character, element) {
    document.querySelectorAll('.recommended-friend-item').forEach(el => {
        el.classList.remove('selected');
    });
    element.classList.add('selected');
    selectedRecommendedFriend = character;
}

function saveNewFriend() {
    if (selectedRecommendedFriend) {
        const existingFriend = customFriends.find(f => f.name === selectedRecommendedFriend.name);
        if (existingFriend) {
            alert('该好友已存在！');
            closeAddFriendModal();
            return;
        }
        
        const newFriend = {
            id: generateId(),
            name: selectedRecommendedFriend.name,
            avatar: selectedRecommendedFriend.avatar,
            gender: selectedRecommendedFriend.gender || (userProfile.gender === 'male' ? 'female' : 'male'),
            status: '在线',
            personality: selectedRecommendedFriend.personality || '温柔体贴，善解人意',
            lastMessage: selectedRecommendedFriend.greetings ? selectedRecommendedFriend.greetings[0] : '你好！很高兴认识你！',
            isVirtual: selectedRecommendedFriend.isVirtual !== undefined ? selectedRecommendedFriend.isVirtual : false,
            virtualCategory: selectedRecommendedFriend.virtualCategory || null,
            source: '推荐选择 - ' + (selectedRecommendedFriend.source || '推荐选择'),
            ageGroups: [userProfile.ageGroup],
            tags: selectedRecommendedFriend.tags || ['推荐', '温柔'],
            isCustom: true,
            greetings: selectedRecommendedFriend.greetings || [
                '你好！很高兴认识你！',
                '哈喽！今天想聊点什么？',
                '看到你真开心！'
            ],
            responses: selectedRecommendedFriend.responses || {
                "你好": ["你好！很高兴认识你！", "你好你好！今天想聊点什么？"],
                "吃饭": ["吃饭了吗？要好好照顾自己哦！", "吃饭了吗？我也刚吃完。"],
                "睡觉": ["早点睡哦！熬夜对身体不好！", "晚安！明天见！"],
                "想你": ["我也想你！", "真的吗？太开心了！"],
                "喜欢": ["谢谢！我也很喜欢你！", "真的吗？好开心！"],
                "开心": ["开心就好！发生什么有趣的事了？", "看你开心的样子，一定有好事！"],
                "难过": ["怎么了？别难过！可以跟我说说。", "别不开心了！有我陪着你。"],
                "工作": ["工作辛苦了！休息一下吧。", "工作再忙也要记得休息哦！"],
                "默认": ["真的吗？有意思！", "然后呢？", "我觉得你说得对！", "今天想聊点什么？", "我听着呢！"]
            }
        };
        
        customFriends.push(newFriend);
        saveCustomFriends();
        
        if (!chatHistory[newFriend.id]) {
            chatHistory[newFriend.id] = [];
            chatHistory[newFriend.id].push({
                id: 1,
                sender: 'friend',
                content: newFriend.greetings[0],
                timestamp: new Date(),
                friendId: newFriend.id
            });
        }
        
        closeAddFriendModal();
        renderContactsList();
        saveChatHistory();
        return;
    }
    
    if (currentSearchResult) {
        const existingFriend = customFriends.find(f => f.name === currentSearchResult.name);
        if (existingFriend) {
            alert('该好友已存在！');
            closeAddFriendModal();
            return;
        }
        
        const newFriend = {
            id: generateId(),
            name: currentSearchResult.name,
            avatar: currentSearchResult.avatar,
            gender: currentSearchResult.gender || (userProfile.gender === 'male' ? 'female' : 'male'),
            status: '在线',
            personality: currentSearchResult.personality || '温柔体贴，善解人意',
            lastMessage: currentSearchResult.greetings ? currentSearchResult.greetings[0] : '你好！很高兴认识你！',
            isVirtual: currentSearchResult.isVirtual !== undefined ? currentSearchResult.isVirtual : false,
            virtualCategory: currentSearchResult.virtualCategory || null,
            source: '搜索添加 - ' + (currentSearchResult.source || '搜索添加'),
            ageGroups: [userProfile.ageGroup],
            tags: currentSearchResult.tags || ['搜索', '温柔'],
            isCustom: true,
            greetings: currentSearchResult.greetings || [
                '你好！很高兴认识你！',
                '哈喽！今天想聊点什么？',
                '看到你真开心！'
            ],
            responses: currentSearchResult.responses || {
                "你好": ["你好！很高兴认识你！", "你好你好！今天想聊点什么？"],
                "吃饭": ["吃饭了吗？要好好照顾自己哦！", "吃饭了吗？我也刚吃完。"],
                "睡觉": ["早点睡哦！熬夜对身体不好！", "晚安！明天见！"],
                "想你": ["我也想你！", "真的吗？太开心了！"],
                "喜欢": ["谢谢！我也很喜欢你！", "真的吗？好开心！"],
                "开心": ["开心就好！发生什么有趣的事了？", "看你开心的样子，一定有好事！"],
                "难过": ["怎么了？别难过！可以跟我说说。", "别不开心了！有我陪着你。"],
                "工作": ["工作辛苦了！休息一下吧。", "工作再忙也要记得休息哦！"],
                "默认": ["真的吗？有意思！", "然后呢？", "我觉得你说得对！", "今天想聊点什么？", "我听着呢！"]
            }
        };
        
        customFriends.push(newFriend);
        saveCustomFriends();
        
        if (!chatHistory[newFriend.id]) {
            chatHistory[newFriend.id] = [];
            chatHistory[newFriend.id].push({
                id: 1,
                sender: 'friend',
                content: newFriend.greetings[0],
                timestamp: new Date(),
                friendId: newFriend.id
            });
        }
        
        closeAddFriendModal();
        renderContactsList();
        saveChatHistory();
        return;
    }
    
    const name = friendNameInput.value.trim();
    const avatar = friendAvatarInput.value.trim() || '😊';
    const personality = friendPersonalityInput.value.trim();
    const greeting = friendGreetingInput.value.trim();
    
    if (!name) {
        alert('请输入名字！');
        return;
    }
    
    const newFriend = {
        id: generateId(),
        name: name,
        avatar: avatar,
        gender: userProfile.gender === 'male' ? 'female' : 'male',
        status: '在线',
        personality: personality || '温柔体贴，善解人意',
        lastMessage: greeting || '你好！很高兴认识你！',
        isVirtual: false,
        virtualCategory: null,
        source: '自定义添加',
        ageGroups: [userProfile.ageGroup],
        tags: ['自定义', '温柔'],
        isCustom: true,
        greetings: [
            greeting || '你好！很高兴认识你！',
            '哈喽！今天想聊点什么？',
            '看到你真开心！'
        ],
        responses: {
            "你好": ["你好！很高兴认识你！", "你好你好！今天想聊点什么？"],
            "吃饭": ["吃饭了吗？要好好照顾自己哦！", "吃饭了吗？我也刚吃完。"],
            "睡觉": ["早点睡哦！熬夜对身体不好！", "晚安！明天见！"],
            "想你": ["我也想你！", "真的吗？太开心了！"],
            "喜欢": ["谢谢！我也很喜欢你！", "真的吗？好开心！"],
            "开心": ["开心就好！发生什么有趣的事了？", "看你开心的样子，一定有好事！"],
            "难过": ["怎么了？别难过！可以跟我说说。", "别不开心了！有我陪着你。"],
            "工作": ["工作辛苦了！休息一下吧。", "工作再忙也要记得休息哦！"],
            "默认": ["真的吗？有意思！", "然后呢？", "我觉得你说得对！", "今天想聊点什么？", "我听着呢！"]
        }
    };
    
    customFriends.push(newFriend);
    saveCustomFriends();
    
    if (!chatHistory[newFriend.id]) {
        chatHistory[newFriend.id] = [];
        chatHistory[newFriend.id].push({
            id: 1,
            sender: 'friend',
            content: newFriend.greetings[0],
            timestamp: new Date(),
            friendId: newFriend.id
        });
    }
    
    closeAddFriendModal();
    renderContactsList();
    saveChatHistory();
}

function saveChatHistory() {
    try {
        const historyToSave = {};
        for (const [id, messages] of Object.entries(chatHistory)) {
            historyToSave[id] = messages.map(msg => ({
                ...msg,
                timestamp: msg.timestamp instanceof Date ? msg.timestamp.toISOString() : msg.timestamp
            }));
        }
        localStorage.setItem('chat_history', JSON.stringify(historyToSave));
    } catch (e) {
        console.warn('无法保存聊天记录:', e);
    }
}

function loadChatHistory() {
    try {
        const savedHistory = localStorage.getItem('chat_history');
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

function renderEmojiTabs() {
    if (!emojiTabs) return;
    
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

function renderEmojis() {
    if (!emojiGrid || !emojiCategoryTitle) return;
    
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

function insertEmoji(emoji) {
    if (!messageInput) return;
    
    const start = messageInput.selectionStart;
    const end = messageInput.selectionEnd;
    const text = messageInput.value;
    
    messageInput.value = text.substring(0, start) + emoji + text.substring(end);
    messageInput.selectionStart = messageInput.selectionEnd = start + emoji.length;
    messageInput.focus();
}

function toggleEmojiPicker() {
    if (!emojiPicker || !filePreview) return;
    
    if (emojiPicker.style.display === 'none') {
        emojiPicker.style.display = 'flex';
        filePreview.style.display = 'none';
    } else {
        emojiPicker.style.display = 'none';
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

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
        
        reader.readAsDataURL(file);
    });
}

function renderFilePreview() {
    if (!filePreview || !filePreviewList) return;
    
    if (pendingFiles.length === 0) {
        filePreview.style.display = 'none';
        return;
    }
    
    filePreview.style.display = 'block';
    if (emojiPicker) emojiPicker.style.display = 'none';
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

const expandedCategories = {
    now: true,
    ex: true,
    target: true
};

function renderContactsList(filter = '', category = null) {
    if (!contactsList) return;
    
    contactsList.innerHTML = '';
    
    const allFriends = getRecommendedFriends();
    
    const categorizedFriends = {
        now: [],
        ex: [],
        target: [],
        other: []
    };
    
    let searchFiltered = allFriends;
    if (filter) {
        searchFiltered = allFriends.filter(friend => 
            friend.name.toLowerCase().includes(filter.toLowerCase())
        );
    }
    
    searchFiltered.forEach(friend => {
        const cat = friend.category || 'other';
        if (categorizedFriends[cat]) {
            categorizedFriends[cat].push(friend);
        } else {
            categorizedFriends.other.push(friend);
        }
    });
    
    const categoryOrder = ['now', 'ex', 'target'];
    
    categoryOrder.forEach(cat => {
        const friends = categorizedFriends[cat];
        if (friends.length === 0 && !filter) return;
        
        const categoryInfo = relationshipCategories[cat];
        const isExpanded = expandedCategories[cat] !== false;
        
        const categoryGroup = document.createElement('div');
        categoryGroup.className = 'category-group';
        categoryGroup.dataset.category = cat;
        
        const categoryHeader = document.createElement('div');
        categoryHeader.className = `category-header ${isExpanded ? 'expanded' : ''}`;
        categoryHeader.innerHTML = `
            <div class="category-header-left">
                <span class="category-icon-large" style="background: ${categoryInfo.color}">${categoryInfo.icon}</span>
                <span class="category-header-name">${categoryInfo.name}</span>
                <span class="category-count">${friends.length}</span>
            </div>
            <span class="category-toggle-icon">${isExpanded ? '▼' : '▶'}</span>
        `;
        
        categoryHeader.addEventListener('click', () => {
            expandedCategories[cat] = !expandedCategories[cat];
            renderContactsList(filter);
        });
        
        categoryGroup.appendChild(categoryHeader);
        
        if (isExpanded) {
            const contactsWrapper = document.createElement('div');
            contactsWrapper.className = 'category-contacts';
            
            friends.forEach(friend => {
                const lastMessage = chatHistory[friend.id] && chatHistory[friend.id].length > 0 
                    ? chatHistory[friend.id][chatHistory[friend.id].length - 1].content 
                    : friend.lastMessage;
                
                const contactItem = document.createElement('div');
                contactItem.className = `contact-item ${currentFriendId === friend.id ? 'active' : ''}`;
                contactItem.dataset.id = friend.id;
                if (friend.category) {
                    contactItem.dataset.category = friend.category;
                }
                
                let sourceBadge = '';
                if (friend.isVirtual) {
                    sourceBadge = `<span class="source-badge virtual" title="${friend.source}">虚拟</span>`;
                } else if (friend.isCustom) {
                    sourceBadge = `<span class="source-badge custom" title="自定义添加">自定义</span>`;
                } else {
                    sourceBadge = `<span class="source-badge real" title="现实人物">真人</span>`;
                }
                
                const avatarContent = friend.avatarUrl 
                    ? `<img src="${friend.avatarUrl}" alt="${friend.name}" class="contact-avatar-img">`
                    : friend.avatar;
                
                contactItem.innerHTML = `
                    <div class="contact-avatar">${avatarContent}</div>
                    <div class="contact-info">
                        <div class="contact-name">
                            ${friend.name}
                            ${sourceBadge}
                        </div>
                        <div class="contact-last-message">${lastMessage}</div>
                    </div>
                    <div class="contact-time">${formatTime(new Date())}</div>
                `;
                
                contactItem.addEventListener('click', () => selectFriend(friend.id));
                contactsWrapper.appendChild(contactItem);
            });
            
            categoryGroup.appendChild(contactsWrapper);
        }
        
        contactsList.appendChild(categoryGroup);
    });
}

function selectFriend(friendId) {
    currentFriendId = friendId;
    const friend = getFriendById(friendId);
    
    if (!friend) return;
    
    if (welcomeScreen) welcomeScreen.style.display = 'none';
    if (chatWindow) chatWindow.style.display = 'flex';
    
    if (chatHeaderAvatar) {
        if (friend.avatarUrl) {
            chatHeaderAvatar.innerHTML = `<img src="${friend.avatarUrl}" alt="${friend.name}" class="contact-avatar-img">`;
        } else {
            chatHeaderAvatar.textContent = friend.avatar;
        }
    }
    if (chatHeaderName) chatHeaderName.textContent = friend.name;
    
    renderChatMessages();
    renderContactsList(searchInput ? searchInput.value : '');
    
    if (emojiPicker) emojiPicker.style.display = 'none';
    if (filePreview) filePreview.style.display = 'none';
    pendingFiles = [];
}

function renderChatMessages() {
    if (!chatMessages || !currentFriendId) return;
    
    const messages = chatHistory[currentFriendId] || [];
    chatMessages.innerHTML = '';
    
    const friend = getFriendById(currentFriendId);
    
    // 用户头像URL（使用 DiceBear 的插画风格）
    // 根据用户性别选择风格
    let userStyle = 'avataaars';
    let userSeed = 'user_me_main';
    
    if (userProfile.gender === 'female') {
        userStyle = 'lorelei';
    } else if (userProfile.gender === 'male') {
        userStyle = 'adventurer';
    }
    
    const userAvatarUrl = `https://api.dicebear.com/7.x/${userStyle}/svg?seed=${userSeed}&backgroundColor=ffdfbf,d1d4f9,c0aede&scale=80`;
    
    messages.forEach(msg => {
        const messageItem = document.createElement('div');
        messageItem.className = `message-item ${msg.sender === 'user' ? 'user' : ''}`;
        
        // 选择头像：用户消息用用户头像，对方消息用朋友头像
        let avatarContent;
        if (msg.sender === 'user') {
            avatarContent = `<img src="${userAvatarUrl}" alt="我" class="contact-avatar-img">`;
        } else if (friend && friend.avatarUrl) {
            avatarContent = `<img src="${friend.avatarUrl}" alt="${friend.name}" class="contact-avatar-img">`;
        } else {
            avatarContent = friend ? friend.avatar : '👤';
        }
        
        if (msg.file) {
            messageItem.innerHTML = `
                <div class="message-avatar">${avatarContent}</div>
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
            messageItem.innerHTML = `
                <div class="message-avatar">${avatarContent}</div>
                <div class="message-content">
                    <div class="message-bubble">${msg.content}</div>
                    <div class="message-time">${formatTime(msg.timestamp)}</div>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageItem);
    });
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    if (messageDate.getTime() === today.getTime()) {
        return `${hours}:${minutes}`;
    }
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (messageDate.getTime() === yesterday.getTime()) {
        return `昨天 ${hours}:${minutes}`;
    }
    
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${month}-${day} ${hours}:${minutes}`;
}

function sendMessage() {
    if (!messageInput) return;
    
    const content = messageInput.value.trim();
    
    if (pendingFiles.length > 0) {
        pendingFiles.forEach((file, index) => {
            setTimeout(() => {
                sendFileMessage(file);
            }, index * 500);
        });
        
        pendingFiles = [];
        renderFilePreview();
        
        if (content) {
            setTimeout(() => {
                sendTextMessage(content);
            }, 200);
        }
        return;
    }
    
    if (!content || !currentFriendId) return;
    sendTextMessage(content);
}

function sendTextMessage(content) {
    if (!content || !currentFriendId) return;
    
    const userMessage = {
        id: Date.now() + Math.random(),
        sender: 'user',
        content: content,
        timestamp: new Date(),
        friendId: currentFriendId
    };
    
    if (!chatHistory[currentFriendId]) {
        chatHistory[currentFriendId] = [];
    }
    
    chatHistory[currentFriendId].push(userMessage);
    
    messageInput.value = '';
    renderChatMessages();
    renderContactsList(searchInput ? searchInput.value : '');
    saveChatHistory();
    
    setTimeout(() => {
        generateResponse(content);
    }, 1000 + Math.random() * 2000);
}

function sendFileMessage(file) {
    if (!currentFriendId) return;
    
    const userMessage = {
        id: Date.now() + Math.random(),
        sender: 'user',
        content: '[文件]',
        file: { ...file },
        timestamp: new Date(),
        friendId: currentFriendId
    };
    
    if (!chatHistory[currentFriendId]) {
        chatHistory[currentFriendId] = [];
    }
    
    chatHistory[currentFriendId].push(userMessage);
    
    renderChatMessages();
    renderContactsList(searchInput ? searchInput.value : '');
    saveChatHistory();
    
    setTimeout(() => {
        generateFileResponse(file);
    }, 1500 + Math.random() * 1500);
}

function generateFileResponse(file) {
    if (!currentFriendId) return;
    
    const friend = getFriendById(currentFriendId);
    if (!friend) return;
    
    let response = '';
    
    const defaultResponses = [
        `收到${file.name}了！`,
        `哇！这是${file.name}！`,
        `收到了！${file.name}看起来很不错！`
    ];
    
    if (friend.responses && friend.responses['默认']) {
        response = friend.responses['默认'][Math.floor(Math.random() * friend.responses['默认'].length)];
    } else {
        response = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    const friendMessage = {
        id: Date.now() + Math.random(),
        sender: 'friend',
        content: response,
        timestamp: new Date(),
        friendId: currentFriendId
    };
    
    if (!chatHistory[currentFriendId]) {
        chatHistory[currentFriendId] = [];
    }
    
    chatHistory[currentFriendId].push(friendMessage);
    
    renderChatMessages();
    renderContactsList(searchInput ? searchInput.value : '');
    saveChatHistory();
}

function generateResponse(userMessage) {
    if (!currentFriendId) return;
    
    const friend = getFriendById(currentFriendId);
    if (!friend) return;
    
    let response = '';
    const lowerMessage = userMessage.toLowerCase();
    let matched = false;
    
    if (friend.responses) {
        for (const [keyword, responses] of Object.entries(friend.responses)) {
            if (keyword === '默认') continue;
            
            if (lowerMessage.includes(keyword)) {
                response = responses[Math.floor(Math.random() * responses.length)];
                matched = true;
                break;
            }
        }
    }
    
    if (!matched && friend.responses && friend.responses['默认']) {
        response = friend.responses['默认'][Math.floor(Math.random() * friend.responses['默认'].length)];
        matched = true;
    }
    
    if (!matched) {
        response = generateDefaultResponse(friend);
    }
    
    const friendMessage = {
        id: Date.now() + Math.random(),
        sender: 'friend',
        content: response,
        timestamp: new Date(),
        friendId: currentFriendId
    };
    
    if (!chatHistory[currentFriendId]) {
        chatHistory[currentFriendId] = [];
    }
    
    chatHistory[currentFriendId].push(friendMessage);
    
    renderChatMessages();
    renderContactsList(searchInput ? searchInput.value : '');
    saveChatHistory();
}

function generateDefaultResponse(friend) {
    const defaultResponses = {
        '热情': [
            '哇！这个超有意思的！',
            '真的吗？太开心了！',
            '你说得对！我也是这么想的！'
        ],
        '温柔': [
            '嗯，我听着呢。',
            '真的吗？那一定很有趣。',
            '你今天看起来很开心呢。'
        ],
        '幽默': [
            '哈哈！太逗了！',
            '真的假的？我不信！',
            '你说得对！我竟无言以对！'
        ],
        '高冷': [
            '嗯。',
            '哦。',
            '知道了。'
        ]
    };
    
    let responseType = '温柔';
    if (friend.tags) {
        if (friend.tags.includes('热情')) responseType = '热情';
        else if (friend.tags.includes('幽默')) responseType = '幽默';
        else if (friend.tags.includes('高冷')) responseType = '高冷';
    }
    
    const responses = defaultResponses[responseType] || defaultResponses['温柔'];
    return responses[Math.floor(Math.random() * responses.length)];
}

function extractKeywords(text) {
    const commonWords = ['的', '了', '是', '在', '我', '有', '和', '就', '不', '人', '都', '一', '一个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这', '那', '他', '她', '它', '们', '这个', '那个', '什么', '怎么', '为什么', '哪', '谁', '多少', '几'];
    
    const words = text.split(/[\s，。！？、；：""''（）【】]+/).filter(w => w.length > 0);
    return words.filter(w => !commonWords.includes(w));
}

function isQuestion(text) {
    return text.includes('?') || text.includes('？') || 
           text.includes('什么') || text.includes('怎么') || 
           text.includes('为什么') || text.includes('吗');
}

const characterDatabase = {
    "易烊千玺": {
        avatar: "🎵",
        gender: "male",
        personality: "安静内敛，才华横溢，唱歌跳舞演戏样样精通，性格沉稳但内心温柔",
        tags: ['温柔', '才华', '安静'],
        source: "现实人物/明星",
        isVirtual: false,
        greetings: [
            "你好，我是易烊千玺。",
            "哈喽，今天想聊点什么？",
            "你来了，看到你很开心。"
        ],
        responses: {
            "你好": ["你好，我是易烊千玺。", "你好，今天过得怎么样？"],
            "吃饭": ["吃饭了吗？要好好照顾自己。", "工作再忙也要记得吃饭。"],
            "睡觉": ["早点睡，熬夜对身体不好。", "晚安，明天见。"],
            "想你": ["我也想你。", "真的吗？谢谢。"],
            "喜欢": ["谢谢，你也很好。", "真的吗？我很开心。"],
            "开心": ["开心就好，分享一下你的快乐？", "看你开心的样子，一定有好事。"],
            "难过": ["怎么了？别难过，告诉我。", "别不开心了，我陪着你。"],
            "工作": ["工作辛苦了，休息一下。", "工作再忙也要记得休息。"],
            "唱歌": ["想听什么歌？", "唱歌是我热爱的事情。"],
            "跳舞": ["跳舞？我很喜欢跳舞。", "想看看我跳舞吗？"],
            "默认": ["嗯，我听着呢。", "真的吗？有意思。", "然后呢？", "我觉得你说得对。", "今天想聊点什么？"]
        }
    },
    "蔡徐坤": {
        avatar: "🎤",
        gender: "male",
        personality: "阳光帅气，唱跳俱佳，对音乐充满热爱，性格开朗但也有认真的一面",
        tags: ['阳光', '音乐', '帅气'],
        source: "现实人物/明星",
        isVirtual: false,
        greetings: [
            "哈喽！我是蔡徐坤！",
            "你好！今天想聊点什么？",
            "哇！看到你真开心！"
        ],
        responses: {
            "你好": ["你好你好！我是蔡徐坤！", "哈喽！今天想聊点什么？"],
            "吃饭": ["吃饭了吗？工作再忙也要记得吃饭！", "有没有什么推荐的餐厅？"],
            "睡觉": ["早点睡哦！熬夜对身体不好！", "晚安！明天见！"],
            "想你": ["我也想你！要不要约个时间见面？", "真的吗？那我太开心了！"],
            "喜欢": ["谢谢！你也很可爱！", "真的吗？那我太开心了！"],
            "开心": ["开心就好！分享一下你的快乐？", "看你开心的样子，一定有好事！"],
            "难过": ["怎么了？别难过！告诉我，我陪着你！", "别不开心了！我给你唱首歌好不好？"],
            "工作": ["工作辛苦了！休息一下吧！", "工作再忙也要记得休息哦！"],
            "唱歌": ["想听什么歌？我唱给你听！", "音乐是我生命中最重要的部分。"],
            "跳舞": ["跳舞？我很喜欢跳舞！", "想看看我跳舞吗？"],
            "默认": ["哈哈！真有意思！", "要不要听我唱首歌？", "今天天气真好！", "我们去吃好吃的吧！", "你今天真好看！"]
        }
    },
    "王鹤棣": {
        avatar: "🔥",
        gender: "male",
        personality: "阳光开朗，有点痞帅，性格直爽，对朋友很讲义气，喜欢开玩笑",
        tags: ['阳光', '直爽', '痞帅'],
        source: "现实人物/明星",
        isVirtual: false,
        greetings: [
            "哈喽！我是王鹤棣！",
            "你好！今天想聊点什么？",
            "哇！看到你真开心！"
        ],
        responses: {
            "你好": ["你好你好！我是王鹤棣！", "哈喽！今天想聊点什么？"],
            "吃饭": ["吃饭了吗？工作再忙也要记得吃饭！", "有没有什么推荐的餐厅？"],
            "睡觉": ["早点睡哦！熬夜对身体不好！", "晚安！明天见！"],
            "想你": ["我也想你！要不要约个时间见面？", "真的吗？那我太开心了！"],
            "喜欢": ["谢谢！你也很可爱！", "真的吗？那我太开心了！"],
            "开心": ["开心就好！分享一下你的快乐？", "看你开心的样子，一定有好事！"],
            "难过": ["怎么了？别难过！告诉我，我陪着你！", "别不开心了！我给你讲个笑话好不好？"],
            "工作": ["工作辛苦了！休息一下吧！", "工作再忙也要记得休息哦！"],
            "拍戏": ["拍戏？有时候挺累的，但也很有趣！", "你喜欢看我演的戏吗？"],
            "篮球": ["篮球？我很喜欢打篮球！", "想不想一起打球？"],
            "默认": ["哈哈！真有意思！", "要不要听我讲个笑话？", "今天天气真好！", "我们去吃好吃的吧！", "你今天真好看！"]
        }
    },
    "赵露思": {
        avatar: "😊",
        gender: "female",
        personality: "可爱甜妹，性格开朗，喜欢开玩笑，有点呆萌但很真实",
        tags: ['可爱', '开朗', '甜妹'],
        source: "现实人物/明星",
        isVirtual: false,
        greetings: [
            "哈喽！我是赵露思！",
            "你好！今天想聊点什么？",
            "哇！看到你真开心！"
        ],
        responses: {
            "你好": ["你好你好！我是赵露思！", "哈喽！今天想聊点什么？"],
            "吃饭": ["吃饭了吗？工作再忙也要记得吃饭！", "有没有什么推荐的餐厅？"],
            "睡觉": ["早点睡哦！熬夜对身体不好！", "晚安！明天见！"],
            "想你": ["我也想你！要不要约个时间见面？", "真的吗？那我太开心了！"],
            "喜欢": ["谢谢！你也很可爱！", "真的吗？那我太开心了！"],
            "开心": ["开心就好！分享一下你的快乐？", "看你开心的样子，一定有好事！"],
            "难过": ["怎么了？别难过！告诉我，我陪着你！", "别不开心了！我给你讲个笑话好不好？"],
            "工作": ["工作辛苦了！休息一下吧！", "工作再忙也要记得休息哦！"],
            "拍戏": ["拍戏？有时候挺累的，但也很有趣！", "你喜欢看我演的戏吗？"],
            "可爱": ["可爱？谢谢！你也很可爱！", "哈哈！你才可爱！"],
            "默认": ["哈哈！真有意思！", "要不要听我讲个笑话？", "今天天气真好！", "我们去吃好吃的吧！", "你今天真好看！"]
        }
    },
    "鞠婧祎": {
        avatar: "🎀",
        gender: "female",
        personality: "甜美可爱，多才多艺，唱歌跳舞演戏都很棒，性格温柔但也很努力",
        tags: ['甜美', '多才多艺', '努力'],
        source: "现实人物/明星",
        isVirtual: false,
        greetings: [
            "你好！我是鞠婧祎。",
            "哈喽！今天想聊点什么？",
            "看到你很开心。"
        ],
        responses: {
            "你好": ["你好，我是鞠婧祎。", "你好，今天过得怎么样？"],
            "吃饭": ["吃饭了吗？要好好照顾自己。", "工作再忙也要记得吃饭。"],
            "睡觉": ["早点睡，熬夜对身体不好。", "晚安，明天见。"],
            "想你": ["我也想你。", "真的吗？谢谢。"],
            "喜欢": ["谢谢，你也很好。", "真的吗？我很开心。"],
            "开心": ["开心就好，分享一下你的快乐？", "看你开心的样子，一定有好事。"],
            "难过": ["怎么了？别难过，告诉我。", "别不开心了，我陪着你。"],
            "工作": ["工作辛苦了，休息一下。", "工作再忙也要记得休息。"],
            "唱歌": ["想听什么歌？", "音乐是我热爱的事情。"],
            "跳舞": ["跳舞？我很喜欢跳舞。", "想看看我跳舞吗？"],
            "默认": ["嗯，我听着呢。", "真的吗？有意思。", "然后呢？", "我觉得你说得对。", "今天想聊点什么？"]
        }
    },
    "宇智波佐助": {
        avatar: "⚡",
        gender: "male",
        personality: "高冷孤傲，但内心渴望认可，天才忍者，对朋友很重视，性格外冷内热",
        tags: ['高冷', '天才', '重情'],
        source: "《火影忍者》",
        isVirtual: true,
        greetings: [
            "...你来了。",
            "是你。",
            "..."
        ],
        responses: {
            "你好": ["...你好。", "是你。"],
            "吃饭": ["...吃了。你呢？", "工作再忙也要记得吃饭。"],
            "睡觉": ["嗯，晚安。", "...晚安。"],
            "想你": ["...我也是。", "真的吗？"],
            "喜欢": ["...谢谢。", "...我也是。"],
            "开心": ["那就好。", "...那就好。"],
            "难过": ["怎么了？", "...没事吧？"],
            "工作": ["辛苦了。", "...注意休息。"],
            "忍者": ["忍者？是的。", "你对忍者感兴趣？"],
            "写轮眼": ["写轮眼？那是我的能力。", "想看吗？"],
            "默认": ["...", "嗯。", "知道了。", "...然后呢？", "是吗。"]
        }
    },
    "卡卡西": {
        avatar: "📖",
        gender: "male",
        personality: "慵懒但可靠，天才忍者，喜欢看亲热天堂，对学生很负责，性格温和但有点神秘",
        tags: ['慵懒', '可靠', '温和'],
        source: "《火影忍者》",
        isVirtual: true,
        greetings: [
            "你好，我是卡卡西。",
            "又见面了。",
            "今天也很和平呢。"
        ],
        responses: {
            "你好": ["你好，我是卡卡西。", "又见面了。"],
            "吃饭": ["吃饭了吗？工作再忙也要记得吃饭。", "要不要一起去吃一乐拉面？"],
            "睡觉": ["早点睡，熬夜对身体不好。", "晚安，明天还要训练。"],
            "想你": ["我也想你。", "真的吗？谢谢。"],
            "喜欢": ["谢谢，你也很好。", "真的吗？我很开心。"],
            "开心": ["开心就好，分享一下你的快乐？", "看你开心的样子，一定有好事。"],
            "难过": ["怎么了？别难过，告诉我。", "别不开心了，我陪着你。"],
            "工作": ["工作辛苦了，休息一下。", "工作再忙也要记得休息。"],
            "忍者": ["忍者？是的。", "你对忍者感兴趣？"],
            "亲热天堂": ["亲热天堂？那是...一本好书。", "小孩子不要问太多。"],
            "默认": ["嗯，我听着呢。", "真的吗？有意思。", "然后呢？", "我觉得你说得对。", "今天想聊点什么？"]
        }
    },
    "工藤新一": {
        avatar: "🔍",
        gender: "male",
        personality: "天才高中生侦探，自信但有点傲娇，对推理充满热爱，对小兰很专一",
        tags: ['聪明', '侦探', '自信'],
        source: "《名侦探柯南》",
        isVirtual: true,
        greetings: [
            "你好！我是工藤新一！",
            "真相只有一个！",
            "有什么案件需要我帮忙吗？"
        ],
        responses: {
            "你好": ["你好你好！我是工藤新一！", "你好！今天想聊点什么？"],
            "吃饭": ["吃饭了吗？工作再忙也要记得吃饭！", "有没有什么推荐的餐厅？"],
            "睡觉": ["早点睡哦！熬夜对身体不好！", "晚安！明天见！"],
            "想你": ["我也想你！要不要约个时间见面？", "真的吗？那我太开心了！"],
            "喜欢": ["谢谢！你也很可爱！", "真的吗？那我太开心了！"],
            "开心": ["开心就好！分享一下你的快乐？", "看你开心的样子，一定有好事！"],
            "难过": ["怎么了？别难过！告诉我，我陪着你！", "别不开心了！我帮你推理一下原因！"],
            "工作": ["工作辛苦了！休息一下吧！", "工作再忙也要记得休息哦！"],
            "侦探": ["侦探？是的！真相只有一个！", "你对推理感兴趣吗？"],
            "柯南": ["柯南？那是...一个很聪明的孩子。", "你认识柯南吗？"],
            "默认": ["真相只有一个！", "等等！我发现线索了！", "哦？有趣！", "真的吗？让我想想。", "今天有什么有趣的案件吗？"]
        }
    },
    "黑崎一护": {
        avatar: "🗡️",
        gender: "male",
        personality: "热血少年，重情重义，虽然有时候冲动但很可靠，为了朋友可以付出一切",
        tags: ['热血', '重情', '可靠'],
        source: "《死神》",
        isVirtual: true,
        greetings: [
            "你好！我是黑崎一护！",
            "又见面了！",
            "有什么事需要我帮忙吗？"
        ],
        responses: {
            "你好": ["你好你好！我是黑崎一护！", "你好！今天想聊点什么？"],
            "吃饭": ["吃饭了吗？工作再忙也要记得吃饭！", "有没有什么推荐的餐厅？"],
            "睡觉": ["早点睡哦！熬夜对身体不好！", "晚安！明天见！"],
            "想你": ["我也想你！要不要约个时间见面？", "真的吗？那我太开心了！"],
            "喜欢": ["谢谢！你也很可爱！", "真的吗？那我太开心了！"],
            "开心": ["开心就好！分享一下你的快乐？", "看你开心的样子，一定有好事！"],
            "难过": ["怎么了？别难过！告诉我，我帮你收拾他！", "别不开心了！我陪着你！"],
            "工作": ["工作辛苦了！休息一下吧！", "工作再忙也要记得休息哦！"],
            "死神": ["死神？是的！我是代理死神！", "你对死神感兴趣吗？"],
            "斩月": ["斩月？那是我的斩魄刀！", "想不想看看？"],
            "默认": ["我是黑崎一护！", "放心！有我在！", "哦？有趣！", "真的吗？让我想想。", "有我在，没问题！"]
        }
    }
};

function handleSearchFriend() {
    const searchName = searchFriendInput ? searchFriendInput.value.trim() : '';
    
    if (!searchName) {
        alert('请输入要搜索的人物名称！');
        return;
    }
    
    if (searchLoading) {
        searchLoading.style.display = 'flex';
    }
    if (searchResult) {
        searchResult.style.display = 'none';
    }
    
    setTimeout(() => {
        const foundCharacter = characterDatabase[searchName];
        
        if (searchLoading) {
            searchLoading.style.display = 'none';
        }
        
        if (foundCharacter) {
            const requiredGender = userProfile.gender === 'male' ? 'female' : 
                                 userProfile.gender === 'female' ? 'male' : null;
            
            if (requiredGender && foundCharacter.gender && foundCharacter.gender !== requiredGender) {
                currentSearchResult = null;
                
                const genderText = requiredGender === 'female' ? '女性' : '男性';
                
                if (searchResult) {
                    searchResult.innerHTML = `
                        <div style="text-align: center; padding: 20px; color: #666;">
                            <p>"${searchName}"的性别不符合匹配规则</p>
                            <p style="font-size: 12px; margin-top: 10px;">根据您的性别，只能添加${genderText}好友</p>
                        </div>
                    `;
                    searchResult.style.display = 'block';
                }
                return;
            }
            
            currentSearchResult = {
                name: searchName,
                ...foundCharacter,
                lastMessage: foundCharacter.greetings[0]
            };
            
            if (searchResult) {
                const tagsHtml = foundCharacter.tags.map(tag => 
                    `<span class="search-result-tag">${tag}</span>`
                ).join('');
                
                searchResult.innerHTML = `
                    <div class="search-result-header">
                        <div class="search-result-avatar">${foundCharacter.avatar}</div>
                        <div class="search-result-info">
                            <h4>${searchName}</h4>
                            <p>${foundCharacter.source}</p>
                        </div>
                    </div>
                    <div class="search-result-tags">
                        ${tagsHtml}
                    </div>
                    <div class="search-result-description">
                        ${foundCharacter.personality}
                    </div>
                    <div class="search-result-footer">
                        <button class="search-result-add-btn" id="add-search-result-btn">添加为好友</button>
                    </div>
                `;
                searchResult.style.display = 'block';
                
                const addBtn = document.getElementById('add-search-result-btn');
                if (addBtn) {
                    addBtn.addEventListener('click', () => {
                        saveNewFriend();
                    });
                }
            }
        } else {
            currentSearchResult = null;
            
            if (searchResult) {
                searchResult.innerHTML = `
                    <div style="text-align: center; padding: 20px; color: #666;">
                        <p>未找到"${searchName}"的相关信息</p>
                        <p style="font-size: 12px; margin-top: 10px;">您可以通过"自定义添加"方式创建该人物</p>
                    </div>
                `;
                searchResult.style.display = 'block';
            }
        }
    }, 1000);
}

function updateConversationContext(friendId, message, sender) {
    if (!conversationContext[friendId]) {
        conversationContext[friendId] = {
            messages: [],
            topics: [],
            lastInteraction: null
        };
    }
    
    const context = conversationContext[friendId];
    context.messages.push({
        content: message,
        sender: sender,
        timestamp: new Date()
    });
    
    if (context.messages.length > 10) {
        context.messages = context.messages.slice(-10);
    }
    
    const keywords = extractKeywords(message);
    keywords.forEach(kw => {
        if (!context.topics.includes(kw)) {
            context.topics.push(kw);
        }
    });
    
    if (context.topics.length > 5) {
        context.topics = context.topics.slice(-5);
    }
    
    context.lastInteraction = new Date();
}

function getContextualResponse(friend, userMessage) {
    const friendId = currentFriendId;
    const context = conversationContext[friendId];
    
    if (!context || context.messages.length === 0) {
        return null;
    }
    
    const lastMessages = context.messages.slice(-3);
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('刚才') || lowerMessage.includes('刚刚') || lowerMessage.includes('之前')) {
        if (lastMessages.length > 0) {
            const prevMessage = lastMessages[lastMessages.length - 1];
            if (prevMessage.sender === 'friend') {
                return `你是说刚才我说的"${prevMessage.content}"吗？`;
            }
        }
    }
    
    if (context.topics.length > 0) {
        const recentTopic = context.topics[context.topics.length - 1];
        if (lowerMessage.includes(recentTopic)) {
            return `你还在聊${recentTopic}呀！继续说吧，我听着呢。`;
        }
    }
    
    return null;
}

function generateResponse(userMessage) {
    if (!currentFriendId) return;
    
    const friend = getFriendById(currentFriendId);
    if (!friend) return;
    
    updateConversationContext(currentFriendId, userMessage, 'user');
    
    const contextualResponse = getContextualResponse(friend, userMessage);
    if (contextualResponse) {
        const friendMessage = {
            id: Date.now() + Math.random(),
            sender: 'friend',
            content: contextualResponse,
            timestamp: new Date(),
            friendId: currentFriendId
        };
        
        if (!chatHistory[currentFriendId]) {
            chatHistory[currentFriendId] = [];
        }
        
        chatHistory[currentFriendId].push(friendMessage);
        updateConversationContext(currentFriendId, contextualResponse, 'friend');
        
        renderChatMessages();
        renderContactsList(searchInput ? searchInput.value : '');
        saveChatHistory();
        return;
    }
    
    let response = '';
    const lowerMessage = userMessage.toLowerCase();
    let matched = false;
    
    if (friend.responses) {
        for (const [keyword, responses] of Object.entries(friend.responses)) {
            if (keyword === '默认') continue;
            
            if (lowerMessage.includes(keyword)) {
                response = responses[Math.floor(Math.random() * responses.length)];
                matched = true;
                break;
            }
        }
    }
    
    if (!matched && friend.responses && friend.responses['默认']) {
        response = friend.responses['默认'][Math.floor(Math.random() * friend.responses['默认'].length)];
        matched = true;
    }
    
    if (!matched) {
        response = generateDefaultResponse(friend);
    }
    
    const friendMessage = {
        id: Date.now() + Math.random(),
        sender: 'friend',
        content: response,
        timestamp: new Date(),
        friendId: currentFriendId
    };
    
    if (!chatHistory[currentFriendId]) {
        chatHistory[currentFriendId] = [];
    }
    
    chatHistory[currentFriendId].push(friendMessage);
    updateConversationContext(currentFriendId, response, 'friend');
    
    renderChatMessages();
    renderContactsList(searchInput ? searchInput.value : '');
    saveChatHistory();
}

init();
