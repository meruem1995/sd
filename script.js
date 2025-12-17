// 创建雪花效果
function createSnowflakes() {
    const snowflakesContainer = document.getElementById('snowflakes');
    const snowflakeCount = 30;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';
        
        // 随机位置
        const startX = Math.random() * 100;
        const startY = -20;
        
        // 随机大小
        const size = Math.random() * 1.5 + 0.8;
        
        // 随机动画时长
        const duration = Math.random() * 10 + 10;
        
        // 随机延迟
        const delay = Math.random() * 5;
        
        // 设置样式
        snowflake.style.left = `${startX}%`;
        snowflake.style.top = `${startY}px`;
        snowflake.style.fontSize = `${size}rem`;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${delay}s`;
        
        snowflakesContainer.appendChild(snowflake);
    }
}

// 页面加载完成后创建雪花
window.addEventListener('DOMContentLoaded', createSnowflakes);

// 为挑战卡片添加点击效果
document.querySelectorAll('.challenge-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// 为游戏图标添加点击效果
document.querySelectorAll('.game-icon').forEach(icon => {
    icon.addEventListener('click', function() {
        this.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.style.transform = 'scale(1.1)';
        }, 300);
    });
});