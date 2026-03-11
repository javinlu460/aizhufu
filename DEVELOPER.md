# 👨‍💻 开发者指南

## 📖 项目代码架构

### 核心架构模式

```
┌─────────────────────────────────────┐
│         app.js / app.json / app.wxss │  全局配置和样式
├─────────────────────────────────────┤
│                                       │
│     TabBar 导航层                   │
│  (首页/生成贺卡/游戏/我的贺卡)      │
│                                       │
├─────────────────────────────────────┤
│                                       │
│     业务页面层（7个Page）             │
│  (路由、显示、交互)                   │
│                                       │
├─────────────────────────────────────┤
│                                       │
│     数据层                            │
│  (本地存储 wx.getStorageSync)        │
│                                       │
└─────────────────────────────────────┘
```

### 代码规范

#### 文件命名
```javascript
// ✅ 正确
pages/index/index.wxml
pages/cardEditor/cardEditor.js
pages/luckyDraw/luckyDraw.wxss

// ❌ 错误
pages/Index.wxml              // 大写
pages/card_editor.wxss         // 下划线
pages/home.wxml               // 与目录名不同
```

#### 变量命名
```javascript
// ✅ 正确
this.data.selectedTemplate    // 驼峰
this.data.isDrawing          // bool前缀 is/has
this.data.maxAttempts        // 常量大写

// ❌ 错误
this.data.selectedtemplate   // 小驼峰错误
this.data.select_template    // 下划线
this.data.template_selected  // 不清晰
```

#### 函数命名
```javascript
// ✅ 正确
selectTemplate()          // 执行操作
getCardData()            // 获取数据
isValidInput()           // 检查状态
onInputChange()          // 事件处理

// ❌ 错误
select()                 // 过于简洁
get_card_data()          // 下划线
valid_input()            // 不清晰
```

## 🔌 模块详解

### 1. 贺卡编辑器模块 (cardEditor)

#### 数据流
```javascript
// 选择模板
selectTemplate(e) {
  this.setData({ selectedTemplate: e.currentTarget.dataset.id })
}

// 上传图片
chooseImage() {
  wx.chooseImage({
    count: 1,
    success: (res) => {
      this.setData({ uploadedImage: res.tempFilePaths[0] })
    }
  })
}

// 生成贺卡
generateCard() {
  const cardData = {
    id: Date.now(),
    template: this.data.selectedTemplate,
    image: this.data.uploadedImage,
    recipientName: this.data.recipientName,
    blessing: this.data.blessing,
    color: this.data.selectedColorValue,
    timestamp: new Date().getTime()
  }
  
  // 保存到存储
  const cards = wx.getStorageSync('savedCards') || []
  cards.push(cardData)
  wx.setStorageSync('savedCards', cards)
}
```

#### 关键方法
- `selectTemplate()` - 选择贺卡模板
- `chooseImage()` - 选择图片
- `onInputChange()` - 输入框变化
- `selectColor()` - 选择颜色
- `generateCard()` - 生成贺卡
- `nextStep()` / `prevStep()` - 步骤切换

### 2. 运势签模块 (luckyDraw)

#### 抽签逻辑
```javascript
drawLucky() {
  // 检查每日限制
  const today = new Date().toDateString()
  const lastDrawDate = wx.getStorageSync('lastDrawDate')
  
  if (lastDrawDate === today) {
    // 已经抽过签了
    return
  }
  
  // 随机选择签文
  const lucky = this.data.luckies[
    Math.floor(Math.random() * this.data.luckies.length)
  ]
  
  // 保存抽签结果
  wx.setStorageSync('lastDrawDate', today)
  wx.setStorageSync('todayLucky', lucky)
}
```

#### 签文数据结构
```javascript
{
  grade: '上上签',              // 签级
  emoji: '🏆',                 // 表情
  message: '恭喜，马年大吉！',   // 主消息
  advice: '把握机遇...',        // 建议
  direction: '东方',            // 幸运方向
  color: '红色',                // 幸运颜色
  number: '8',                  // 幸运数字
  bgColor: '#ff2d2d',          // 背景颜色
  textColor: '#fff',           // 文字颜色
  poem: '...',                 // 古诗
  meaning: '...'               // 释义
}
```

### 3. 贺卡管理模块 (myCards)

#### 加载贺卡
```javascript
loadCards() {
  try {
    const cards = wx.getStorageSync('savedCards') || []
    const formattedCards = cards.map(card => ({
      ...card,
      date: this.formatDate(card.timestamp),
      image: card.image
    }))
    
    this.setData({
      cards: formattedCards.reverse() // 最新的在前
    })
  } catch (e) {
    console.error('加载失败:', e)
  }
}
```

#### 删除贺卡
```javascript
deleteCard(e) {
  const cardId = e.currentTarget.dataset.id
  const cards = wx.getStorageSync('savedCards') || []
  const index = cards.findIndex(c => c.id === cardId)
  
  if (index > -1) {
    cards.splice(index, 1)
    wx.setStorageSync('savedCards', cards)
    this.loadCards() // 刷新列表
  }
}
```

## 🗄️ 存储结构

### LocalStorage 数据模型

```javascript
// 1. 贺卡集合
wx.setStorageSync('savedCards', [
  {
    id: 1707753600000,
    template: 1,
    image: 'tempFilePath',
    recipientName: '小红',
    blessing: '新年快乐',
    color: '#ff2d2d',
    timestamp: 1707753600000
  },
  // ... 更多贺卡
])

// 2. 最后一次抽签日期
wx.setStorageSync('lastDrawDate', 'Fri Feb 13 2026')

// 3. 今日运势
wx.setStorageSync('todayLucky', {
  grade: '上上签',
  // ... 其他字段
})

// 4. 抽签历史
wx.setStorageSync('luckyHistory', [
  { date: 'Feb 13', grade: '上上签', bgColor: '#ff2d2d' },
  // ... 历史记录
])
```

## 🔄 数据流程

### 贺卡生成流程
```
用户输入 → 本地验证 → 数据组装 → 本地存储 → 预览展示 → 分享选项
   ↓         ↓           ↓          ↓           ↓          ↓
输入验证   格式检查   数据结构   wx.setStorage  UI更新   wx.showModal
```

### 页面跳转流程
```
首页 
├─ wx.navigateTo() → 生成贺卡
├─ wx.navigateTo() → 游戏中心
├─ wx.switchTab() → 我的贺卡
└─ wx.navigateTo() → 运势签

生成贺卡 
└─ wx.navigateTo() → 贺卡预览

预览页
├─ wx.navigateTo() → 编辑返回
└─ wx.navigateTo() → 再次分享
```

## 🎨 UI 组件库

### 常用组件

#### 按钮
```wxml
<!-- 主按钮 -->
<button class="btn-primary" bindtap="handleClick">操作</button>

<!-- 辅助按钮 -->
<button class="btn-secondary" bindtap="handleClick">操作</button>

<!-- 边框按钮 -->
<button class="btn-outline" bindtap="handleClick">操作</button>
```

#### 卡片
```wxml
<view class="card">
  <view class="card-title">标题</view>
  <view class="card-content">内容</view>
</view>
```

#### 输入框
```wxml
<input class="form-input" 
       type="text" 
       placeholder="输入文字"
       bindinput="onInputChange"
       maxlength="20"/>
```

#### 颜色选择器
```wxml
<view class="color-picker">
  <view class="color-item {{selectedColor === item.id ? 'selected' : ''}}"
        bindtap="selectColor"
        data-id="{{item.id}}"
        style="background-color: {{item.value}}">
  </view>
</view>
```

## 🧪 测试方法

### 本地测试

#### 1. 单元测试
```javascript
// 测试格式检查
function testValidation() {
  const input = '短'
  const isValid = input.length >= 2
  console.assert(isValid === true, '验证失败')
}

// 测试数据转换
function testFormatDate() {
  const timestamp = 1707753600000
  const date = new Date(timestamp)
  console.assert(date instanceof Date, '格式转换失败')
}
```

#### 2. 集成测试
流程测试（手动）：
1. 完整生成贺卡
2. 查看我的贺卡
3. 分享贺卡
4. 删除贺卡

#### 3. 真机测试
```
iOS:
  1. iPhone 扫描二维码
  2. 在微信中打开小程序
  3. 测试所有功能

Android:
  1. 安卓设备微信扫描
  2. 完整体验功能
  3. 检查UI显示
```

## 📊 性能优化

### 代码优化

#### 1. 避免频繁更新 UI
```javascript
// ❌ 不好：频繁 setData
for (let i = 0; i < 100; i++) {
  this.setData({ count: i })
}

// ✅ 好：一次性更新
const newData = {}
for (let i = 0; i < 100; i++) {
  newData.count = i
}
this.setData(newData)
```

#### 2. 异步处理长时间操作
```javascript
// ❌ 不好：阻塞主线程
generateCard() {
  // 耗时操作
  for (let i = 0; i < 1000000; i++) {
    // ...
  }
}

// ✅ 好：异步处理
generateCard() {
  setTimeout(() => {
    // 耗时操作
  }, 0)
}
```

#### 3. 内存管理
```javascript
// ❌ 不好：内存泄漏
onLoad() {
  this.interval = setInterval(() => {
    this.setData({ time: Date.now() })
  }, 1000)
}

// ✅ 好：清理资源
onUnload() {
  clearInterval(this.interval)
}
```

### 资源优化

#### 1. 图片优化
```wxss
/* 使用合理的尺寸 */
.card-image {
  width: 150rpx;
  height: 200rpx;
  background-size: cover;
}

/* 使用 lazy-load 属性 */
<image src="url" mode="aspectFill" lazy-load="true"></image>
```

#### 2. 样式优化
```wxss
/* ❌ 不好：过度嵌套 */
.page .container .card .content .text { }

/* ✅ 好：简洁命名 */
.card-text { }
```

## 🐛 调试技巧

### 1. 控制台调试
```javascript
// 打印变量
console.log('当前数据:', this.data.currentLucky)

// 条件日志
if (DEBUG) {
  console.log('调试信息:', data)
}

// 追踪函数调用
console.trace('执行路径')
```

### 2. 微信开发者工具调试
```
工具 → 控制台
├─ 查看错误信息
├─ 查看警告信息
├─ 打印自定义日志
└─ 执行 JavaScript 代码
```

### 3. Storage 调试
```javascript
// 查看所有存储
console.log('所有存储:', wx.getStorageSync(''))

// 清除存储
wx.clearStorage({
  success: () => console.log('已清除')
})

// 查看特定数据
console.log('贺卡数据:', wx.getStorageSync('savedCards'))
```

## 📚 最佳实践

### 1. 错误处理
```javascript
// ✅ 好的做法
loadCards() {
  try {
    const cards = wx.getStorageSync('savedCards') || []
    this.setData({ cards })
  } catch (e) {
    console.error('加载失败:', e)
    wx.showToast({
      title: '加载出错，请重试',
      icon: 'error'
    })
  }
}
```

### 2. 用户提示
```javascript
// ✅ 合适的提示
wx.showToast({
  title: '操作成功',
  icon: 'success',
  duration: 1500
})

// 确认框
wx.showModal({
  title: '确认删除？',
  content: '删除后无法恢复',
  success: (res) => {
    if (res.confirm) {
      // 执行删除
    }
  }
})
```

### 3. 页面跳转
```javascript
// ✅ 正确的跳转
navigateTo(e) {
  const page = e.currentTarget.dataset.page
  wx.navigateTo({
    url: `/pages/${page}/${page}`,
    fail: () => {
      console.error('导航失败')
    }
  })
}
```

## 🔐 安全建议

### 1. 输入验证
```javascript
// 验证输入
validateInput(value) {
  if (!value || value.trim() === '') {
    return false
  }
  if (value.length > 100) {
    return false
  }
  return true
}
```

### 2. 数据加密
```javascript
// 敏感数据不存储在 localStorage
// 如果必须存储，使用加密

// ❌ 不要存储密码
wx.setStorageSync('password', password)

// ✅ 使用临时令牌
wx.setStorageSync('token', encryptedToken)
```

### 3. 日志脱敏
```javascript
// ❌ 不要记录敏感信息
console.log('用户数据:', userData)

// ✅ 只记录必要信息
console.log('用户操作: 生成贺卡')
```

## 📖 注释规范

### 函数注释
```javascript
/**
 * 生成新春贺卡
 * @param {Object} cardData - 贺卡数据
 * @param {string} cardData.recipientName - 接收人名字
 * @param {string} cardData.blessing - 祝福语
 * @return {boolean} 是否生成成功
 */
generateCard(cardData) {
  // 实现代码
}
```

### 复杂逻辑注释
```javascript
// 按时间倒序排列贺卡（最新的在前）
const sortedCards = cards.reverse()

// 每日只允许抽签一次
const today = new Date().toDateString()
if (lastDrawDate === today) {
  return
}
```

## 🚀 开发工作流

### 开发流程
```
1. 创建新页面
   ├─ 新建目录 pages/pageName/
   ├─ 创建 wxml/js/wxss 文件
   ├─ 在 app.json 注册
   └─ 实现功能

2. 本地测试
   ├─ 微信开发工具编译
   ├─ 模拟器测试
   └─ 真机测试

3. 提交代码
   ├─ 检查代码质量
   ├─ 完善注释
   ├─ Git 提交
   └─ 推送远程

4. 发布上线
   ├─ 版本号更新
   ├─ 功能整理
   ├─ 提交微信审核
   └─ 审核通过后发布
```

## 📞 获取帮助

### 常见问题
- 查看 QUICKSTART.md 快速开始指南
- 查看 FEATURES.md 功能详解
- 查看微信官方文档

### 学习资源
- [微信小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [WXML 语法参考](https://developers.weixin.qq.com/miniprogram/dev/reference/wxml/)
- [API 参考文档](https://developers.weixin.qq.com/miniprogram/dev/api/)

---

**Happy Coding! 🎉**
