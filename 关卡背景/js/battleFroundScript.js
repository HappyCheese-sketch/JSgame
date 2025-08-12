const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');
const CANVAS_WIDTH = canvas.width = 1300;
const CANVAS_HEIGHT = canvas.height = 750;
let gameSpeed = 10;

const backgroundLayer1 = new Image();
backgroundLayer1.src = '../images/cave/7.png';
const backgroundLayer2 = new Image();
backgroundLayer2.src = '../images/cave/6.png';
const backgroundLayer3 = new Image();
backgroundLayer3.src = '../images/cave/5.png';
const backgroundLayer4 = new Image();
backgroundLayer4.src = '../images/cave/4.png';
const backgroundLayer5 = new Image();
backgroundLayer5.src = '../images/cave/3.png';
const backgroundLayer6 = new Image();
backgroundLayer6.src = '../images/cave/2.png';
const backgroundLayer7 = new Image();
backgroundLayer7.src = '../images/cave/1.png';
// const backgroundLayer8 = new Image();
// backgroundLayer8.src = '../images/battleGround/bones.png';
// 背景图设置
class Layer {
  // 构造函数出发他自己创建一个新的空白对象，它将值和属性分配给新的 基于内部蓝图的空白对象
  constructor(image, speedModifier) {
    this.x = 0;
    this.y = 0;
    this.width = 1300;
    this.height = 750;
    this.x2 = this.width;
    this.image = image;
    this.speedModifier = speedModifier;
    this.speed = gameSpeed * this.speedModifier;
  }
  update() {
    // 如果想让游戏速度保持一个常数，永远不会改变滚动速度 则可以注释这行还买
    this.speed = gameSpeed * this.speedModifier;
    if (this.x <= -this.width) {
      this.x = this.width + this.x2 - this.speed;
    }
    if (this.x2 <= -this.width) {
      this.x2 = this.width + this.x - this.speed;
    }
    this.x = Math.floor(this.x - this.speed);
    this.x2 = Math.floor(this.x2 - this.speed);
  }
  draw() {
    ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    ctx.drawImage(this.image, this.x2, this.y, this.width, this.height);

  }
}

// 调整不同层背景的移动速度
const layer1 = new Layer(backgroundLayer1, 0.2)
const layer2 = new Layer(backgroundLayer2, 0.3)
const layer3 = new Layer(backgroundLayer3, 0.4)
const layer4 = new Layer(backgroundLayer4, 0.4)
const layer5 = new Layer(backgroundLayer5, 0.4)
const layer6 = new Layer(backgroundLayer6, 0.5)
const layer7 = new Layer(backgroundLayer7, 0.5)
// const layer8 = new Layer(backgroundLayer8, 0.5)

const gameObjects = [layer1, layer2, layer3, layer4, layer5, layer6, layer7]

// let x = 0;
// let x2 = 1920;

//--------------------------------------------------------------------------------------
// 玩家按键设置
class InputHandler {
  constructor() {
    this.keys = [];
    // 玩家按下按键事件监听
    window.addEventListener('keydown', e => {
      if ((e.key.toLowerCase() === 'a' ||
        e.key.toLowerCase() === 'd')
        && this.keys.indexOf(e.key) === -1) {
        this.keys.push(e.key);
      }
      // console.log(e.key,this.keys);

    });
    window.addEventListener('keyup', e => {
      if (e.key.toLowerCase() === 'a' ||
        e.key.toLowerCase() === 'd') {
        this.keys.splice(this.keys.indexOf(e.key), 1);
      }
      // console.log(e.key,this.keys);

    }

    )
  }
}

//--------------------------------------------------------------------------------------
// 玩家设置
class Player {
  constructor(gameWidth, gameHight) {
    this.gameWidth = gameWidth;
    this.gameHight = gameHight;
    this.srcWidth = 130;   // 原图宽度
    this.srcHeight = 130;  // 原图高度
    this.width = 400;
    this.height = 400;
    this.x = 0;
    this.y = this.gameHight - this.height;
    this.image = document.getElementById('playerImage');
    this.frameX = 0;
    this.frameY = 0;
    this.speed = 0;
  }
  draw(context) {
    context.fillStyle = 'white';
    // context.fillRect(this.x, this.y, this.width, this.height);
    // context.drawImage(this.image, this.frameX * this.width, this.frameY * this.height, this.width, this.height, this.x, this.y, this.width, this.height);
    context.drawImage(
      this.image,
      this.frameX * this.srcWidth,  // 精灵图上的X坐标（用原图尺寸计算）
      this.frameY * this.srcHeight, // 精灵图上的Y坐标（用原图尺寸计算）
      this.srcWidth,                // 截取原图的宽度
      this.srcHeight,               // 截取原图的高度
      this.x,                       // 画布上的X坐标
      this.y,                       // 画布上的Y坐标
      this.width,                   // 放大后的显示宽度
      this.height                   // 放大后的显示高度
    );
  }

  //--------------------------------------------------------------------------------------
  // 按下被监听按键执行相应动作
  update(input) {
    this.x += this.speed;
    if (input.keys.indexOf('a') > -1 || input.keys.indexOf('A') > -1) {
      this.speed = -5;
    } else if (input.keys.indexOf('d') > -1 || input.keys.indexOf('D') > -1) {
      this.speed = 5;
    } else {
      this.speed = 0;
    }
    if (this.x < 0) this.x = 0;
    else if (this.x > this.gameWidth - this.width) this.x = this.gameWidth - this.width
  }
}
//--------------------------------------------------------------------------------------
// 敌人设置
class Enemy {
  constructor(gameWidth, gameHight) {
    this.gameWidth = gameWidth;
    this.gameHight = gameHight;
    this.srcWidth = 160;
    this.srcHeight = 128;
    // 放大后的显示尺寸（可以调整放大倍数）
    this.scale = 5.50;      // 放大倍数，1.5表示放大到150%
    this.width = this.srcWidth * this.scale;  // 显示宽度
    this.height = this.srcHeight * this.scale; // 显示高度

    this.image = document.getElementById('enemyImage');
    this.x = this.gameWidth - this.width;
    this.y = this.gameHight - this.height;
    this.frameX = 0;

  }
  draw(context) {
    // context.drawImage(this.image, this.frameX *this.width,0,this.width, this.height,this.x,this.y,this.width,this.height);
    // 反转过后的enmy
    context.save();
    // 基于敌人当前位置 this.x、this.y 计算平移，width 是 this.width
    context.translate(this.x + this.width, this.y);
    context.scale(-1, 1);
    // 使用 Enemy 类的属性填充参数
    context.drawImage(
      this.image, // 对应原 img，敌人的精灵图
      this.frameX * this.srcWidth, // srcX，精灵图截取的 X 坐标
      0, // srcY，精灵图截取的 Y 坐标
      this.srcWidth, // srcW，精灵图截取的宽度
      this.srcHeight, // srcH，精灵图截取的高度
      0, // 翻转后在平移坐标系下的 X （因 translate 已调整，这里填 0 ）
      0, // 翻转后在平移坐标系下的 Y
      this.width, // 显示宽度（放大后）
      this.height // 显示高度（放大后）
    );
    context.restore();

    // context.drawImage(
    //   this.image,
    //   this.frameX * this.srcWidth,  // 从精灵图截取的X坐标
    //   0,                            // 从精灵图截取的Y坐标
    //   this.srcWidth,                // 截取的宽度（原始尺寸）
    //   this.srcHeight,               // 截取的高度（原始尺寸）
    //   this.x,                       // 画布上的X坐标
    //   this.y,                       // 画布上的Y坐标
    //   this.width,                   // 显示的宽度（放大后）
    //   this.height                   // 显示的高度（放大后）
    // );

  }
  update() {
    // this.x--;
  }
}
function handleEnemies() {

}
const enemy1 = new Enemy(canvas.width, canvas.height);

// 生成input实例（role-key）
const input = new InputHandler();
const player = new Player(canvas.width, canvas.height);
// player.draw(ctx);
// player.update(input);

// // 合并为一个animate函数，同时处理背景和人物
function animate() {
  // 1. 清空画布
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT); // 用统一的画布尺寸变量

  // 2. 更新并绘制背景（游戏对象）
  gameObjects.forEach(object => {
    object.update();
    object.draw();
  });

  // 3. 更新并绘制人物（确保人物在背景上方显示）
  player.update(input); // 先更新人物状态
  player.draw(ctx);     // 再绘制人物（后绘制的会覆盖先绘制的，实现层级）

  enemy1.draw(ctx);
  enemy1.update(ctx);


  // 4. 循环调用动画
  requestAnimationFrame(animate);
}

// 只需要启动一次动画循环
animate();

