(function () {
    const defaultStories = [
        {
            tag: "Temperature Extreme",
            title: "Surge 27°C in 2 Mins",
            summary: "In 1943, Spearfish, South Dakota saw temperatures surge from -20°C to +7°C in two minutes due to a Chinook wind.",
            url: "https://en.wikipedia.org/wiki/Spearfish,_South_Dakota"
        },
        {
            tag: "Humidity Extreme",
            title: "35°C Dew Point: Dhahran",
            summary: "In 2003, Dhahran, Saudi Arabia recorded an extreme 35°C dew point, pushing apparent heat indices past 80°C.",
            url: "https://en.wikipedia.org/wiki/Dew_point#Notable_high_dew_points"
        },
        {
            tag: "Pressure Extreme",
            title: "Lowest Pressure: 870 hPa",
            summary: "Typhoon Tip reached a record-low sea-level pressure of 870 hPa in 1979, the most intense tropical cyclone ever measured.",
            url: "https://en.wikipedia.org/wiki/Typhoon_Tip"
        },
        {
            tag: "Wind Extreme",
            title: "Peak Gust: 408 km/h",
            summary: "Cyclone Olivia produced a 408 km/h gust (over 7,800 Pa wind pressure) on Barrow Island, Australia—a world record.",
            url: "https://en.wikipedia.org/wiki/Cyclone_Olivia"
        }
    ];

    function buildCard(story) {
        if (!story) return '';
        return `
            <div class="hook-card">
                <a href="${story.url}" target="_blank" class="hook-title" title="Open in Wikipedia">${story.title} ➔</a>
                <p>${story.summary}</p>
            </div>`;
    }

    function renderList(stories) {
        if (!Array.isArray(stories) || stories.length === 0) return;
        const leftContainer = document.querySelector('.side-slot-left .slot-content');
        const rightContainer = document.querySelector('.side-slot-right .slot-content');

        if (leftContainer) {
            leftContainer.innerHTML = buildCard(stories[0]) + buildCard(stories[1]);
        }
        if (rightContainer) {
            rightContainer.innerHTML = buildCard(stories[2]) + buildCard(stories[3]);
        }
    }

    function setupChatModal() {
        const openBtn = document.getElementById('open-chat-modal-btn');
        const overlay = document.getElementById('chat-modal-overlay');
        const closeBtn = document.getElementById('close-chat-modal-btn');
        const frame = document.getElementById('chat-embed-frame');

        if (!openBtn || !overlay) return;

        function openModal() {
            if (frame && frame.src === 'about:blank') {
                const src = frame.getAttribute('data-src');
                if (src) frame.src = src;
            }
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        openBtn.addEventListener('click', openModal);
        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('active')) {
                closeModal();
            }
        });
    }

    function init() {
        setupChatModal();

        // 1. 立即加载默认精炼数据，防止任何网络延迟或跨域导致空白
        renderList(defaultStories);

        // 2. 尝试拉取本地生成的 stories.json 进行实时动态覆盖
        fetch('static/data/stories.json?t=' + Date.now())
            .then(res => {
                if (!res.ok) throw new Error('Status ' + res.status);
                return res.json();
            })
            .then(remoteStories => {
                if (Array.isArray(remoteStories) && remoteStories.length >= 4) {
                    renderList(remoteStories);
                }
            })
            .catch(() => {
                // 静默保底：使用内置 defaultStories 正常展示
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
