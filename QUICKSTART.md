# 🚀 快速开始指南

## ⚡ 5分钟快速上手

### 第1步：准备环境

#### 1. 安装微信开发者工具
- 访问 https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
- 下载并安装最新版本
- 使用微信账号登录

#### 2. 获取小程序AppID
- 登录微信公众平台 https://mp.weixin.qq.com
- 创建或选择小程序
- 在 **设置 → 基本设置** 中复制 **AppID**

### 第2步：项目配置

#### 1. 修改AppID
编辑 `project.config.json`：

```json
{
  "appid": "你的AppID",
  "projectname": "aizhufu",
  ...
}
```

#### 2. 打开项目
1. 微信开发者工具 → **文件 → 打开项目**
2. 选择项目根目录 `d:\codeBuddyProjects\aizhufu`
3. 确认 AppID 已正确填写
4. 点击 **打开**

### 第3步：本地预览

```
微信开发者工具
├─ 点击 编译 按钮
├─ 等待编译完成（约5-10秒）
└─ 在模拟器中预览效果
```

**预期看到**：
- ✅ 首页 Banner 展示
- ✅ 功能快捷入口卡片
- ✅ Tab导航切换正常
- ✅ 页面间路由正常

### 第4步：核心功能测试

#### 测试生成贺卡
```
首页 → 点击"生成贺卡" 
  → Step1 选择模板（点击卡片选中）
  → 点击"下一步"
  → Step2 点击上传区域选择图片
  → Step2 点击"下一步"
  → Step3 填写接收人名字和祝福语
  → 选择主题颜色
  → 点击"生成贺卡"
  → 查看成功提示
```

#### 测试运势签
```
首页 → 点击"运势签"
  → 点击签筒（显示抖动动画）
  → 2秒后显示签文结果
  → 查看完整签文解析和幸运信息
```

#### 测试我的贺卡
```
TabBar → 我的贺卡
  → 显示已生成的贺卡列表
  → 点击贺卡查看详情
  → 点击"分享"按钮
  → 长按贺卡查看"删除"选项
```

## 📖 目录结构说明

```
aizhufu/                          # 项目根目录
│
├── 📄 配置文件
│   ├── app.json                 # 小程序全局配置（页面、Tab等）
│   ├── app.js                   # 小程序初始化脚本
│   ├── app.wxss                 # 全局样式和工具类
│   ├── project.config.json      # 开发工具配置（修改AppID）
│   ├── sitemap.json            # 搜索引擎配置
│   └── package.json             # 依赖配置（可选）
│
├── 📂 pages/                    # 所有页面
│   ├── index/
│   │   ├── index.wxml           # 首页结构
│   │   ├── index.js             # 首页逻辑
│   │   └── index.wxss           # 首页样式
│   │
│   ├── cardEditor/              # 贺卡编辑器
│   │   ├── cardEditor.wxml      # 3步编辑流程
│   │   ├── cardEditor.js        # 数据处理和保存
│   │   └── cardEditor.wxss      # 编辑器样式
│   │
│   ├── gameCenter/              # 游戏中心
│   │   ├── gameCenter.wxml
│   │   ├── gameCenter.js
│   │   └── gameCenter.wxss
│   │
│   ├── luckyDraw/              # 运势签
│   │   ├── luckyDraw.wxml       # 签筒动画和结果展示
│   │   ├── luckyDraw.js         # 抽签逻辑和数据
│   │   └── luckyDraw.wxss       # 签文样式
│   │
│   ├── myCards/                # 我的贺卡
│   │   ├── myCards.wxml
│   │   ├── myCards.js
│   │   └── myCards.wxss
│   │
│   ├── preview/                # 贺卡预览
│   │   ├── preview.wxml
│   │   ├── preview.js
│   │   └── preview.wxss
│   │
│   └── share/                  # 分享页面
│       ├── share.wxml
│       ├── share.js
│       └── share.wxss
│
└── 📚 文档
    ├── README.md               # 项目总览文档
    ├── FEATURES.md            # 功能详解文档
    └── QUICKSTART.md          # 本文件
```

## 🎯 核心代码讲解

### 1. 贺卡生成流程

**文件**：`pages/cardEditor/cardEditor.js`

```javascript
// 生成贺卡的核心逻辑
generateCard() {
  const cardData = {
    id: Date.now(),              // 唯一ID
    template: this.data.selectedTemplate,
    image: this.data.uploadedImage,
    recipientName: this.data.recipientName,
    blessing: this.data.blessing,
    color: this.data.selectedColorValue,
    timestamp: new Date().getTime()
  }
  
  // 保存到本地存储
  const existingCards = wx.getStorageSync('savedCards') || []
  existingCards.push(cardData)
  wx.setStorageSync('savedCards', existingCards)
}
```

### 2. 每日签限制

**文件**：`pages/luckyDraw/luckyDraw.js`

```javascript
// 检查是否已抽签过今天
checkDailyDraw() {
  const today = new Date().toDateString()
  const lastDrawDate = wx.getStorageSync('lastDrawDate')
  
  if (lastDrawDate === today) {
    this.setData({ drawnToday: true })
  }
}
```

### 3. 数据加载

**文件**：`pages/myCards/myCards.js`

```javascript
// 从本地存储加载贺卡
loadCards() {
  const cards = wx.getStorageSync('savedCards') || []
  const formattedCards = cards.map(card => ({
    ...card,
    date: this.formatDate(card.timestamp)
  }))
  this.setData({ cards: formattedCards.reverse() })
}
```

## 🎨 样式文件说明

### 全局样式（app.wxss）

```wxss
/* 主色调 */
.primary-color { color: #ff2d2d; }
.primary-bg { background-color: #ff2d2d; }

/* 工具类 */
.flex-center { display: flex; justify-content: center; }
.text-center { text-align: center; }

/* 按钮 */
.btn-primary { background: #ff2d2d; color: white; }
```

### 页面特定样式

每个页面的 `.wxss` 文件包含：
- 页面布局（Grid、Flex）
- 动画效果
- 响应式设计
- 交互反馈

## 🐛 常见问题

### Q1：修改了代码但预览没变化？

**A**：需要重新编译
1. 微信开发者工具 → 工具 → 清除缓存
2. 点击编译或使用快捷键 **Ctrl+B**
3. 模拟器会刷新显示最新内容

### Q2：如何修改配色和主题？

**A**：
1. **全局颜色**：修改 `app.wxss` 中的变量
2. **页面主题**：修改对应 `.wxss` 文件
3. **主色调**：改 `#ff2d2d` （中国红）

### Q3：本地存储的数据在哪里查看？

**A**：
1. 微信开发者工具 → 工具 → 控制台
2. 输入：`wx.getStorageSync('savedCards')`
3. 查看返回的数据

### Q4：如何添加新的模板？

**A**：编辑 `pages/cardEditor/cardEditor.js`

```javascript
templates: [
  {
    id: 1,
    name: '新模板名称',
    thumbnail: '缩略图URL',
    bg: '模板背景图URL'
  }
  // 继续添加...
]
```

### Q5：如何修改签文内容？

**A**：编辑 `pages/luckyDraw/luckyDraw.js` 中的 `luckies` 数组

```javascript
{
  grade: '上上签',
  message: '恭喜，马年大吉！',
  advice: '把握机遇，事业学业都会有新的突破！',
  // ... 其他字段
}
```

## 🚀 部署到小程序

### 1. 本地测试完成

- ✅ 所有功能正常
- ✅ 没有控制台错误
- ✅ 样式显示正确

### 2. 上传代码

```
微信开发者工具
├─ 点击菜单 上传
├─ 填写版本号和说明
├─ 选择"上传"
└─ 等待上传完成
```

### 3. 微信平台发布

```
https://mp.weixin.qq.com
├─ 版本管理 → 开发版本
├─ 选择上传的版本
├─ 点击"提交审核"
├─ 填写审核信息
└─ 等待审核（通常1-3天）
```

### 4. 版本上线

```
审核通过后
├─ 版本管理 → 审核版本
├─ 点击"发布上线"
└─ 向用户发布新版本
```

## 📱 真机测试

### iOS 测试
1. iPhone 扫描预览二维码
2. 点击弹窗中的"打开"
3. 在微信中查看小程序

### 安卓测试
1. 使用安卓设备微信扫描二维码
2. 选择打开方式为"微信"
3. 完整体验功能

## 📊 性能检查

使用微信开发者工具的性能分析工具：

```
工具 → 性能分析
├─ 检查加载时间（< 3秒）
├─ 检查内存占用
├─ 检查网络请求
└─ 查看性能瓶颈
```

## 🎓 学习资源

### 微信小程序官方文档
- [小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [API 参考](https://developers.weixin.qq.com/miniprogram/dev/api/)
- [组件参考](https://developers.weixin.qq.com/miniprogram/dev/component/)

### WXML/WXSS 教程
- [WXML 语法](https://developers.weixin.qq.com/miniprogram/dev/reference/wxml/)
- [WXSS 样式](https://developers.weixin.qq.com/miniprogram/dev/reference/wxss/)

## ✅ 下一步

1. **本地运行**：按照上面的步骤运行项目
2. **功能测试**：完整测试所有页面和功能
3. **样式调整**：根据需求修改颜色和样式
4. **数据扩展**：添加更多模板和签文
5. **云端部署**：上传到微信平台

## 💬 需要帮助？

如有问题，请检查：
- ✅ AppID 是否正确
- ✅ 微信开发者工具版本是否最新
- ✅ 是否有编译错误（控制台查看）
- ✅ 是否正确理解 WXML/JS/WXSS 的关系

祝你开发顺利！🎉
