// 定义要显示的文字内容
const text = "Hello, World!";

// 获取显示文字的DOM元素和按钮
const typedTextElement = document.querySelector('#typed-text');
const replayBtn = document.querySelector('#replay-btn');

// 初始化索引，用于追踪当前显示的字符位置
let index = 0;

// 打字机效果函数
function typeWriter() {
    // 如果索引小于文字长度，继续显示字符
    if (index < text.length) {
        // 将当前字符添加到容器中
        typedTextElement.innerHTML += text.charAt(index);
        // 索引加1，指向下一个字符
        index++;
        // 设置延迟，模拟打字效果（100毫秒打一个字）
        setTimeout(typeWriter, 100);
    }
}

// 重置打字效果
function resetTypeWriter() {
    typedTextElement.innerHTML = ""; // 清空文字
    index = 0; // 重置索引
    typeWriter(); // 重新开始打字效果
}

// 启动打字机效果
typeWriter();

// 为按钮添加点击事件
replayBtn.addEventListener('click', resetTypeWriter);