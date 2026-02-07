// 情绪数据
        const emotionsData = {
            '喜悦': {
                definition: '一种积极愉悦的情绪状态，源于愿望的满足或美好事物的发生',
                question: '什么让你感到快乐？这份快乐是持久的还是短暂的？',
                derivatives: ['宁静', '狂喜', '爱意', '乐观', '满足', '自豪', '愉快', '感激']
            },
            '悲伤': {
                definition: '一种消极情绪，通常由失去、挫折或不如意引发',
                question: '你的悲伤里，藏着什么样的失去？',
                derivatives: ['失落', '沮丧', '忧郁', '孤独', '怀念', '遗憾', '绝望', '心碎']
            },
            '愤怒': {
                definition: '一种强烈的不满情绪，常伴随着对抗或改变现状的冲动',
                question: '你的愤怒在保护什么？它想改变什么？',
                derivatives: ['恼怒', '愤慨', '暴怒', '怨恨', '敌意', '挫败', '嫉妒', '不满']
            },
            '恐惧': {
                definition: '面对威胁或危险时的自我保护性情绪',
                question: '你害怕的背后，是什么在乎的东西可能受到伤害？',
                derivatives: ['紧张', '焦虑', '惊慌', '担忧', '恐慌', '畏惧', '不安', '警惕']
            },
            '信任': {
                definition: '一种安全感和确信感，相信他人或环境是可靠的',
                question: '你愿意交付信任的，是因为看到了什么？',
                derivatives: ['接纳', '钦佩', '尊重', '依赖', '放心', '坦诚', '归属', '亲密']
            },
            '厌恶': {
                definition: '对某些事物产生的强烈排斥感',
                question: '你厌恶的，是否在提醒你什么界限？',
                derivatives: ['反感', '轻蔑', '憎恶', '排斥', '鄙视', '嫌弃', '不耐', '厌倦']
            },
            '惊讶': {
                definition: '面对意外情况时的突然反应',
                question: '这份惊讶，打破了你什么预期？',
                derivatives: ['震惊', '诧异', '困惑', '惊奇', '惊叹', '措手不及', '意外', '不解']
            },
            '期待': {
                definition: '对未来某种结果的向往和希望',
                question: '你期待的背后，藏着什么样的渴望？',
                derivatives: ['希望', '憧憬', '兴奋', '渴望', '好奇', '向往', '热切', '期盼']
            }
        };

        let activeEmotion = null;

        // 初始化粒子效果
        function initParticles() {
            if (window.particlesJS) {
                const isMobile = window.innerWidth <= 768;
                particlesJS('particles-js', {
                    particles: {
                        number: { 
                            value: isMobile ? 40 : 80, 
                            density: { enable: true, value_area: 800 } 
                        },
                        color: { value: ['#D4B8A5', '#D4B8A5', '#EAD5D1'] },
                        shape: { type: 'circle' },
                        opacity: {
                            value: 0.5,
                            random: true,
                            anim: { enable: true, speed: 1, opacity_min: 0.1 }
                        },
                        size: {
                            value: 4,
                            random: true,
                            anim: { enable: true, speed: 2, size_min: 0.1 }
                        },
                        line_linked: {
                            enable: true,
                            distance: 150,
                            color: '#D4B8A5',
                            opacity: 0.2,
                            width: 1
                        },
                        move: {
                            enable: true,
                            speed: 2,
                            direction: 'none',
                            random: true,
                            straight: false,
                            out_mode: 'out',
                            bounce: false
                        }
                    },
                    interactivity: {
                        detect_on: 'canvas',
                        events: {
                            onhover: { enable: !isMobile, mode: 'repulse' },
                            onclick: { enable: true, mode: 'push' }
                        }
                    },
                    retina_detect: true
                });
            }
        }

        // 生成情绪轮盘
        function renderEmotionWheel() {
            const wheel = document.getElementById('emotionScrollContainer');
            wheel.innerHTML = '';

            Object.entries(emotionsData).forEach(([emotion, data]) => {
                const card = document.createElement('div');
                card.className = 'emotion-card';
                card.innerHTML = `
                    <div class="emotion-name">${emotion}</div>
                    <div class="emotion-definition">${data.definition}</div>
                    <div class="emotion-question">${data.question}</div>
                `;

                card.onclick = () => toggleEmotion(emotion, card);
                wheel.appendChild(card);
            });
        }

        // 切换情绪展开
        function toggleEmotion(emotion, cardElement) {
            const data = emotionsData[emotion];
            const allCards = document.querySelectorAll('.emotion-card');
            
            // 如果点击的是已激活的卡片，则收起
            if (activeEmotion === emotion) {
                cardElement.classList.remove('active');
                const derivatives = cardElement.querySelector('.emotion-derivatives');
                if (derivatives) {
                    derivatives.remove();
                }
                activeEmotion = null;
                return;
            }

            // 收起其他所有卡片
            allCards.forEach(card => {
                card.classList.remove('active');
                const derivatives = card.querySelector('.emotion-derivatives');
                if (derivatives) {
                    derivatives.remove();
                }
            });

            // 展开当前卡片
            cardElement.classList.add('active');
            activeEmotion = emotion;

            const derivativesDiv = document.createElement('div');
            derivativesDiv.className = 'emotion-derivatives';
            
            data.derivatives.forEach(derivative => {
                const item = document.createElement('div');
                item.className = 'derivative-item';
                item.textContent = derivative;
                derivativesDiv.appendChild(item);
            });

            cardElement.appendChild(derivativesDiv);
        }

        // 显示页面
        function showSection(sectionId) {
            const sections = document.querySelectorAll('.page-section');
            sections.forEach(section => {
                if (section.id === sectionId) {
                    section.classList.remove('hidden');
                } else {
                    section.classList.add('hidden');
                }
            });

            // 滚动到顶部
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // 切换移动端菜单
        function toggleMobileMenu() {
            const menu = document.getElementById('mobileMenu');
            const button = document.querySelector('.mobile-menu-button');
            menu.classList.toggle('open');
            button.textContent = menu.classList.contains('open') ? '✕' : '☰';
        }

        // 显示模态框
        function showModal() {
            const userInput = document.getElementById('userInput').value;
            if (userInput.trim()) {
                document.getElementById('modal').classList.add('show');
            } else {
                alert('请先写下你的感受');
            }
        }

        // 关闭模态框
        function closeModal() {
            document.getElementById('modal').classList.remove('show');
        }

        // 提交表单
        function submitForm() {
            const email = document.getElementById('emailInput').value;
            const expectations = document.getElementById('expectationsInput').value;
            const userInput = document.getElementById('userInput').value;

            if (email) {
                // 发送邮件到指定邮箱
                sendEmailNotification({
                    type: '情绪日记用户',
                    email: email,
                    expectations: expectations,
                    userInput: userInput
                });

                alert('感谢您的参与！我们会尽快与您联系。');
                closeModal();
                document.getElementById('emailInput').value = '';
                document.getElementById('expectationsInput').value = '';
                document.getElementById('userInput').value = '';

                // 增加计数
                incrementJoinCount();
            } else {
                alert('请填写邮箱地址');
            }
        }

        // 提交加入我们表单
        function submitJoinForm() {
            const email = document.getElementById('joinEmail').value;
            const expectations = document.getElementById('joinExpectations').value;

            if (email) {
                // 发送邮件到指定邮箱
                sendEmailNotification({
                    type: '加入我们',
                    email: email,
                    expectations: expectations
                });

                alert('🎉 欢迎加入知愈！我们会在内测开放时第一时间通知你。');
                document.getElementById('joinEmail').value = '';
                document.getElementById('joinExpectations').value = '';

                // 增加计数
                incrementJoinCount();
            } else {
                alert('请填写邮箱地址');
            }
        }

        // 发送邮件通知
        function sendEmailNotification(data) {
            const targetEmail = 'yinji_aito@yeah.net';

            // 使用 FormSubmit 服务发送邮件
            fetch('https://formsubmit.co/ajax/' + targetEmail, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _subject: `知愈 - 新的${data.type}注册`,
                    type: data.type,
                    email: data.email,
                    expectations: data.expectations || '无',
                    userInput: data.userInput || '无',
                    time: new Date().toLocaleString('zh-CN')
                })
            })
            .then(response => response.json())
            .then(data => {
                console.log('邮件发送成功:', data);
            })
            .catch(error => {
                console.error('邮件发送失败:', error);
                // 即使发送失败也不影响用户体验
            });
        }

        // 增加加入人数
        function incrementJoinCount() {
            const countElement = document.getElementById('joinCount');
            if (countElement) {
                let currentCount = parseInt(countElement.textContent);
                countElement.textContent = currentCount + 1;
                // 保存到localStorage
                localStorage.setItem('joinCount', currentCount + 1);
            }
        }

        // 模拟实时增长的人数（可选）
        function simulateRealTimeGrowth() {
            setInterval(() => {
                // 10%的概率增加1人
                if (Math.random() < 0.1) {
                    const countElement = document.getElementById('joinCount');
                    if (countElement) {
                        let currentCount = parseInt(countElement.textContent);
                        countElement.textContent = currentCount + 1;
                        localStorage.setItem('joinCount', currentCount + 1);
                    }
                }
            }, 30000); // 每30秒检查一次
        }

        // 模拟在线人数波动
        function simulateOnlineUsers() {
            setInterval(() => {
                const onlineElement = document.getElementById('onlineCount');
                if (onlineElement) {
                    // 在8-18之间随机波动
                    const randomCount = Math.floor(Math.random() * 11) + 8;
                    onlineElement.textContent = randomCount;
                }
            }, 15000); // 每15秒更新一次
        }

        // 显示实时活动提示
        function showActivityNotification() {
            const activities = [
                { icon: '✍️', text: '刚刚有人提交了表单' },
                { icon: '👀', text: '有人正在浏览情绪轮盘' },
                { icon: '💭', text: '有人刚完成了感官写作' },
                { icon: '🎯', text: '有新用户加入了知愈' },
                { icon: '📝', text: '有人正在探索四阶训练' }
            ];

            setInterval(() => {
                const indicators = document.querySelector('.activity-indicators');
                if (!indicators) return;

                // 移除旧的活动徽章
                const oldBadge = indicators.querySelector('.activity-badge');
                if (oldBadge) {
                    oldBadge.remove();
                }

                // 随机选择一个活动
                const activity = activities[Math.floor(Math.random() * activities.length)];
                
                // 创建新徽章
                const badge = document.createElement('div');
                badge.className = 'activity-badge';
                badge.innerHTML = `
                    <span class="activity-icon">${activity.icon}</span>
                    <span>${activity.text}</span>
                `;
                
                indicators.appendChild(badge);
            }, 8000); // 每8秒更换一次活动
        }

        // 滚动时导航栏效果
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // 点击模态框背景关闭
        document.getElementById('modal').addEventListener('click', (e) => {
            if (e.target.id === 'modal') {
                closeModal();
            }
        });

        // AI回应内容库
        const aiResponses = {
            body: "谢谢你注意到了身体的感受。'紧绷'是身体在告诉我们，它正处在压力和警觉的状态。我们可以试着做个简单的深呼吸，先把这份注意力带回到身体上，和它待在一起。当你吸气时，想象气息流经那个紧绷的部位；呼气时，稍微放松。我们不必立刻消除它，先只是承认它在那里。好吗？",
            
            thought: "我听到了这个令人不安的念头。当方案被否定时，我们很容易从'这件事没做好'跳到'我这个人不行'。我想邀请你稍微区分一下：这个判断，是针对今天'这个方案'，还是针对你'整个职业生涯'的自我定义？如果把范围缩小到今天这个具体情境，会有什么不同吗？",
            
            emotion1: "感受到'沮丧'是很自然的，特别是当我们的努力和期待受挫时。如果仔细体会，这份沮丧里，是否也包含了一些对自己努力的珍视，以及对工作成果的在意？情绪往往是混合的。除了沮丧，在那个瞬间，你是否也有一丝希望被认可的需求呢？",
            
            emotion2: "对自己生气，常常意味着我们内心有一个很高的标准或期待。这股'生气'的能量，表面是指向自己，但深处是不是也想保护自己不再经历同样的挫败？我们可以试着把这种'生气'转化为更清晰的提问：'在这次经历中，我最想守护和提升的是什么？'这样，情绪就从一个批判者，变成了一个提醒我们价值的信使。"
        };

        // 显示AI回应
        function showAIResponse(type) {
            const messagesContainer = document.getElementById('aiMessages');
            if (!messagesContainer) return;

            // 移除所有active状态
            document.querySelectorAll('.highlight-body, .highlight-thought, .highlight-emotion').forEach(el => {
                el.classList.remove('active');
            });

            // 添加active到当前点击的元素
            event.target.classList.add('active');

            // 创建新的AI消息
            const message = document.createElement('div');
            message.className = 'ai-message';
            message.textContent = aiResponses[type];
            
            messagesContainer.appendChild(message);
            
            // 滚动到最新消息
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        // 重置对话
        function resetConversation() {
            const messagesContainer = document.getElementById('aiMessages');
            if (!messagesContainer) return;

            // 移除所有active状态
            document.querySelectorAll('.highlight-body, .highlight-thought, .highlight-emotion').forEach(el => {
                el.classList.remove('active');
            });

            // 重置为初始消息
            messagesContainer.innerHTML = `
                <div class="ai-message initial-message">
                    欢迎你记录下这些感受。我注意到你在会议后察觉到了身体的紧绷和复杂的情绪，这本身就是一种很重要的觉察。当你准备好，可以点击日记中高亮的词句，我们可以一起更深入地探讨它们。
                </div>
            `;
        }

        // BGM控制函数
        let isPlaying = false;
        const bgmAudio = document.getElementById('bgmAudio');

        function toggleBGM() {
            const audio = document.getElementById('bgmAudio');
            const icon = document.getElementById('bgmIcon');
            const status = document.getElementById('bgmStatus');

            if (isPlaying) {
                audio.pause();
                icon.textContent = '🎵';
                status.textContent = '已暂停';
                isPlaying = false;
            } else {
                audio.play().then(() => {
                    icon.textContent = '🎶';
                    status.textContent = '正在播放';
                    isPlaying = true;
                }).catch(error => {
                    console.log('自动播放被阻止，需要用户交互');
                    status.textContent = '点击播放';
                });
            }
        }

        // 页面加载时初始化
        window.addEventListener('load', () => {
            initParticles();
            renderEmotionWheel();

            // 从localStorage加载或初始化加入人数
            const savedCount = localStorage.getItem('joinCount');
            const countElement = document.getElementById('joinCount');
       if (savedCount && countElement) {
                countElement.textContent = savedCount;
            }

            // 启动所有模拟功能
            simulateRealTimeGrowth();
            simulateOnlineUsers();
            showActivityNotification();

            // 自动播放BGM
            const audio = document.getElementById('bgmAudio');
            const icon = document.getElementById('bgmIcon');
            const status = document.getElementById('bgmStatus');
            audio.volume = 0.3; // 设置音量为30%

            // 尝试自动播放
            audio.play().then(() => {
                // 自动播放成功
                isPlaying = true;
                icon.textContent = '🎶';
                status.textContent = '正在播放';
            }).catch(error => {
                // 自动播放被浏览器阻止，显示提示
                console.log('自动播放被阻止，需要用户交互');
                isPlaying = false;
                icon.textContent = '🎵';
                status.textContent = '点击播放';
            });
        });
    
        // 感官详情展开函数
        function toggleSensoryDetails(button) {
            const details = button.closest('.example-card').querySelector('.sensory-details');
            const isHidden = details.style.display === 'none' || details.style.display === '';
            details.style.display = isHidden ? 'block' : 'none';
            button.textContent = isHidden ? '▼ 收起描述' : '▶ 展开感官描述';
        }

        // 情绪轮盘滚动函数
        function scrollEmotionWheel(direction) {
            const container = document.getElementById('emotionScrollContainer');
            const scrollAmount = 350; // 每次滚动的距离

            if (direction === 'left') {
                container.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            } else {
                container.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            }
        }

        // 感官词汇卡片展开/收起函数
        function toggleSensoryWord(card) {
            // 如果当前卡片已展开，则收起
            if (card.classList.contains('expanded')) {
                card.classList.remove('expanded');
            } else {
                // 先收起所有其他卡片
                document.querySelectorAll('.sensory-word-card').forEach(c => {
                    c.classList.remove('expanded');
                });
                // 展开当前卡片
                card.classList.add('expanded');
            }
        }