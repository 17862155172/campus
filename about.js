// js/about.js - 关于页交互
document.addEventListener('DOMContentLoaded', function() {
    // 页面加载淡入动画
    let aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
        aboutContent.style.opacity = '0';
        aboutContent.style.transform = 'translateY(20px)';
        setTimeout(() => {
            aboutContent.style.transition = 'all 0.6s ease';
            aboutContent.style.opacity = '1';
            aboutContent.style.transform = 'translateY(0)';
        }, 100);
    }
});