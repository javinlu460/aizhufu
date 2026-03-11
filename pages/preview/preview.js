Page({
  data: {
    card: {}
  },

  onLoad(options) {
    this.setNavigationBar()
    this.loadCard(options.id)
  },

  setNavigationBar() {
    wx.setNavigationBarTitle({
      title: '贺卡预览'
    })
  },

  loadCard(cardId) {
    try {
      const cards = wx.getStorageSync('savedCards') || []
      const card = cards.find(c => c.id == cardId)
      
      if (card) {
        // 格式化时间
        const date = new Date(card.timestamp)
        const year = date.getFullYear()
        const month = date.getMonth() + 1
        const day = date.getDate()
        
        this.setData({
          card: {
            ...card,
            date: `${year}年${month}月${day}日`
          }
        })
      } else {
        // 如果找不到，显示默认贺卡
        this.setData({
          card: {
            id: cardId,
            recipientName: '朋友',
            blessing: '祝你马年大吉！',
            color: '#ff2d2d',
            image: 'https://via.placeholder.com/750x1000?text=Card',
            template: 1,
            date: new Date().toLocaleDateString()
          }
        })
      }
    } catch (e) {
      console.error('加载贺卡失败:', e)
    }
  },

  saveCard() {
    wx.showLoading({
      title: '正在保存...'
    })

    // 延迟模拟保存过程
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '已保存到相册',
        icon: 'success'
      })
    }, 1500)
  },

  shareCard() {
    const card = this.data.card
    
    wx.showModal({
      title: '分享贺卡',
      content: `我为${card.recipientName}生成了一张新春贺卡，快来看看吧！\n贺卡祝福：${card.blessing}`,
      confirmText: '分享',
      success: () => {
        wx.showToast({
          title: '分享链接已复制',
          icon: 'success'
        })
      }
    })
  },

  editCard() {
    wx.navigateTo({
      url: '/pages/cardEditor/cardEditor'
    })
  }
})
