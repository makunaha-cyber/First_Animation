const heading = document.querySelector('#heading');

const keyframes = {
  opacity: [0,1],
  translate:['0 300px',0]
  // 「横方向は0、縦方向は300px下に下げた状態」から
  // 「元の位置（横方向は0、縦方向は0）」に戻す
};

const options ={
  duration: 3000,
  // アニメーションの再生時間　単位はミリ秒（1000で1秒）
  easing:'ease',
}

heading.animate(keyframes,options);

heading.addEventListener('click', () => {
  heading.animate(keyframes, options);
});