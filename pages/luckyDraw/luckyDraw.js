Page({
  data: {
    isDrawing: false,
    drawnToday: false,
    currentLucky: null,
    history: [],
    luckies: [
      {
        grade: '上上签',
        emoji: '🏆',
        message: '恭喜，马年大吉！',
        advice: '把握机遇，事业学业都会有新的突破！',
        direction: '东方',
        color: '红色',
        number: '8',
        bgColor: '#ff2d2d',
        textColor: '#fff',
        poem: '新年伊始，百事可为',
        meaning: '预示着新年开始，一切都充满可能性，这是个好的开始。'
      },
      {
        grade: '上签',
        emoji: '⭐',
        message: '春风得意，前路光明',
        advice: '保持积极心态，好运自然会来临！',
        direction: '南方',
        color: '金色',
        number: '6',
        bgColor: '#ffd700',
        textColor: '#333',
        poem: '春回大地，万物复苏',
        meaning: '春天是生机勃勃的季节，万物都在复苏，预示着新的开始和机遇。'
      },
      {
        grade: '中上签',
        emoji: '😊',
        message: '循序渐进，稳步前行',
        advice: '踏踏实实做好每一件事，成功就在不远处！',
        direction: '西方',
        color: '蓝色',
        number: '5',
        bgColor: '#3498db',
        textColor: '#fff',
        poem: '厚积薄发，量变成质变',
        meaning: '强调积累和耐心，量的积累最终会导致质的飞跃。'
      },
      {
        grade: '中签',
        emoji: '🌙',
        message: '平安顺遂，守得云开',
        advice: '耐心等待，好事往往都是在等待中悄然来临！',
        direction: '北方',
        color: '银色',
        number: '7',
        bgColor: '#9b59b6',
        textColor: '#fff',
        poem: '风雨过后见彩虹',
        meaning: '经历风雨，最终才能看到彩虹，预示着经历考验后的成功。'
      },
      {
        grade: '中下签',
        emoji: '🌿',
        message: '柳暗花明，别有洞天',
        advice: '不要放弃，坚持就会看到转机！',
        direction: '中央',
        color: '绿色',
        number: '3',
        bgColor: '#2ecc71',
        textColor: '#fff',
        poem: '柳暗花明又一村',
        meaning: '山穷水尽之后还有新的风景，困难之后会有新的机遇。'
      },
      {
        grade: '下签',
        emoji: '⚠️',
        message: '需要更多努力',
        advice: '调整策略，相信自己，坚持不懈！',
        direction: '东南',
        color: '黄色',
        number: '2',
        bgColor: '#f39c12',
        textColor: '#fff',
        poem: '行百里者半九十',
        meaning: '走了九十里的路程中，还有十里，提醒我们要坚持到底。'
      }
    ]
  },

  onLoad() {
    this.setNavigationBar()
    this.checkDailyDraw()
    this.loadHistory()
  },

  setNavigationBar() {
    wx.setNavigationBarTitle({
      title: '运势签'
    })
  },

  checkDailyDraw() {
    try {
      const today = new Date().toDateString()
      const lastDrawDate = wx.getStorageSync('lastDrawDate')
      
      if (lastDrawDate === today) {
        this.setData({ drawnToday: true })
        const savedLucky = wx.getStorageSync('todayLucky')
        if (savedLucky) {
          this.setData({ currentLucky: savedLucky })
        }
      }
    } catch (e) {
      console.error('检查每日抽签记录失败:', e)
    }
  },

  drawLucky() {
    if (this.data.isDrawing || this.data.drawnToday) return

    this.setData({ isDrawing: true })

    // 模拟抽签过程
    setTimeout(() => {
      const lucky = this.data.luckies[Math.floor(Math.random() * this.data.luckies.length)]
      
      // 保存到本地
      try {
        const today = new Date().toDateString()
        wx.setStorageSync('lastDrawDate', today)
        wx.setStorageSync('todayLucky', lucky)
      } catch (e) {
        console.error('保存抽签结果失败:', e)
      }

      this.setData({
        isDrawing: false,
        drawnToday: true,
        currentLucky: lucky
      })

      // 显示成功提示
      wx.showToast({
        title: '抽签成功！',
        icon: 'success',
        duration: 1500
      })
    }, 2000)
  },

  resetDraw() {
    this.setData({
      currentLucky: null,
      drawnToday: false
    })
  },

  shareResult() {
    const lucky = this.data.currentLucky
    wx.showModal({
      title: '分享运势',
      content: `我抽到了${lucky.grade}：${lucky.message}`,
      confirmText: '分享',
      success: () => {
        wx.showToast({
          title: '分享链接已复制',
          icon: 'success'
        })
      }
    })
  },

  loadHistory() {
    try {
      const history = wx.getStorageSync('luckyHistory') || []
      this.setData({ history: history.slice(0, 10) })
    } catch (e) {
      console.error('加载历史记录失败:', e)
    }
  }
})
