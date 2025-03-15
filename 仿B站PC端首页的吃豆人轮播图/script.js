const { createApp, ref, onMounted } = Vue

createApp({
    setup() {
        const timer = ref(null);         //定时器
        const active_index = ref(0);     //当前轮播下标
        const is_prev = ref(false);      //是否点击上一张(控制吃豆人朝向)
        const list = ref([
            {
                title:'标题一',
                image:'./images/1.jpg',
                bottom_color:'#AB2E3E'
            },
            {
                title:'标题二',
                image:'./images/2.jpg',
                bottom_color:'#2c84cd'
            },
            {
                title:'标题三',
                image:'./images/3.jpg',
                bottom_color:'#49a4d8'
            },
            {
                title:'标题四',
                image:'./images/4.jpg',
                bottom_color:'#4e4e4e'
            },
            {
                title:'标题五',
                image:'./images/5.jpg',
                bottom_color:'#623E26'
            },
            {
                title:'标题六',
                image:'./images/6.jpg',
                bottom_color:'#93504D'
            },
            {
                title:'标题七',
                image:'./images/7.jpg',
                bottom_color:'#212121'
            },
            {
                title:'标题八',
                image:'./images/8.jpg',
                bottom_color:'#000000'
            },
            {
                title:'标题九',
                image:'./images/9.jpg',
                bottom_color:'#972924'
            }
        ]);

        // 停止轮播
        function stopAutoPlay(){
            // 清空定时器
            for(let i=0;i<=timer.value;i++){
                clearInterval(i);
            }
        }

        // 开始轮播
        function startAutoPlay(){
            // 停止轮播
            stopAutoPlay();
            // 设置定时器，每3秒执行一次
            timer.value = setInterval(() => {
                // 当前轮播下标加1
                active_index.value++;
                // 如果超出轮播图数量，回到第一张
                if(active_index.value > list.value.length - 1){
                    active_index.value = 0;
                }
                // 设置吃豆人方向为向右
                is_prev.value = false;
                // 切换banner
                changeBanner(active_index.value);
            }, 3000);
        }

        // 切换banner 参数:index=轮播下标(点击上一张,下一张按钮时,该值为-1;点击指示器时,该值为对应的轮播下标),is_prev=是否上一张(true为上一张,false为下一张)
        function changeBanner(index,is_prev){
            if(index >= 0){
                // 点击指示器时
                is_prev.value = false;
                if(index < active_index.value){
                    is_prev.value = true;
                }
                active_index.value = index;
            }else{
                // 点击按钮时
                if(is_prev){
                    active_index.value--;
                    if(active_index.value < 0){
                        active_index.value = list.value.length - 1;
                    }
                }else{
                    active_index.value++;
                    if(active_index.value > list.value.length - 1){
                        active_index.value = 0;
                    }
                }
                is_prev.value = is_prev;
            }
            // --m-left,--c-color是css的自定义属性,可通过var函数进行调用
            // 设置偏移量以达到显示指定图片的目的
            document.querySelector('.img-box').style.setProperty('--m-left',active_index.value);
            // 设置图片底部的渐变效果
            document.querySelector('.bottom-box').style.setProperty('--b-color',list.value[active_index.value].bottom_color);
        }

        onMounted(() => {
            startAutoPlay() // 初始化，自动轮播
        })

        return {timer, active_index, is_prev, list, stopAutoPlay, startAutoPlay, changeBanner}
    }
}).mount('#app')