/**
 * 页面交互脚本
 * 包含：导航栏滚动效果、移动端菜单、滚动动画、技能进度条、回到顶部等
 */

// ============================================
// 获取DOM元素
// ============================================
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const navToggle = document.getElementById('navToggle');
const menuIcon = document.getElementById('menuIcon');
const closeIcon = document.getElementById('closeIcon');
const backToTop = document.getElementById('backToTop');
const skillFills = document.querySelectorAll('.skill-fill');
const reveals = document.querySelectorAll('.reveal');
const navAnchorLinks = document.querySelectorAll('.nav-links a[href^="#"]');

// ============================================
// 1. 导航栏滚动效果
// 当页面滚动超过50px时，给导航栏添加scrolled类，触发背景渐变
// ============================================
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ============================================
// 2. 回到顶部按钮显示/隐藏
// ============================================
function handleBackToTop() {
    if (window.scrollY > 400) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

// ============================================
// 3. 移动端导航菜单切换
// ============================================
function toggleMobileMenu() {
    const isOpen = navLinks.classList.toggle('open');
    menuIcon.style.display = isOpen ? 'none' : 'block';
    closeIcon.style.display = isOpen ? 'block' : 'none';
    document.body.style.overflow = isOpen ? 'hidden' : '';
}

// 点击汉堡按钮切换菜单
navToggle.addEventListener('click', toggleMobileMenu);

// 点击菜单链接后自动关闭移动端菜单
navAnchorLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
            toggleMobileMenu();
        }
    });
});

// ============================================
// 4. 导航链接高亮（滚动spy）
// 根据当前滚动位置，高亮对应区域的导航链接
// ============================================
function updateActiveNav() {
    const scrollPos = window.scrollY + 100;
    const sections = ['about', 'education', 'experience', 'projects', 'skills', 'contact'];

    sections.forEach(id => {
        const section = document.getElementById(id);
        const link = document.querySelector(`.nav-links a[data-section="${id}"]`);
        if (!section || !link) return;

        const offsetTop = section.offsetTop;
        const offsetBottom = offsetTop + section.offsetHeight;

        if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
            navAnchorLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
}

// ============================================
// 5. IntersectionObserver 滚动渐显动画
// 当元素进入视口时，添加active类触发动画
// ============================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // 动画触发后，不再观察该元素（性能优化）
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,  // 元素进入视口12%时触发
    rootMargin: '0px 0px -30px 0px'
});

reveals.forEach(el => revealObserver.observe(el));

// ============================================
// 6. 技能进度条动画
// 当技能卡片进入视口时，进度条从0增长到目标宽度
// ============================================
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fills = entry.target.querySelectorAll('.skill-fill');
            fills.forEach((fill, index) => {
                // 错峰动画，每个进度条延迟100ms
                setTimeout(() => {
                    fill.style.width = fill.dataset.width + '%';
                }, index * 100);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

// 为每个技能卡片添加观察器
document.querySelectorAll('.skill-card').forEach(card => {
    skillObserver.observe(card);
});

// ============================================
// 7. 统一滚动事件处理
// 使用 requestAnimationFrame 节流，优化性能
// ============================================
let ticking = false;
function onScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            handleNavbarScroll();
            handleBackToTop();
            updateActiveNav();
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', onScroll);

// ============================================
// 8. 页面加载完成后初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // 初始执行一次各函数
    handleNavbarScroll();
    handleBackToTop();
    updateActiveNav();

    // 打印提示
    console.log('%c雷树煌 - 游戏特效设计师 简历网站', 'color:#2563eb;font-size:14px;font-weight:bold;');
    console.log('%c按 Ctrl+P 或点击导航栏"打印简历"按钮可生成PDF简历', 'color:#64748b;font-size:12px;');
});

// ============================================
// 9. 锚点平滑滚动偏移补偿
// 修复固定导航栏遮挡锚点目标的问题
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offset = navbar.offsetHeight + 16;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 后续可在此处添加更多交互代码
// ============================================
