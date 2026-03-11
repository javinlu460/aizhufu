Page({
  data: {
    cards: [],
    totalShares: 0,
    totalLikes: 0
  },

  onLoad() {
    this.setNavigationBar()
    this.loadCards()
  },

  onShow() {
    this.loadCards()
  },

  setNavigationBar() {
    wx.setNavigationBarTitle({
      title: '我的贺卡'
    })
  },

  loadCards() {
    try {
      const cards = wx.getStorageSync('savedCards') || []
      
      // 转换数据格式，添加日期
      const formattedCards = cards.map(card => ({
        ...card,
        date: this.formatDate(card.timestamp),
        image: card.image // 使用上传的图片
      }))

      this.setData({
        cards: formattedCards.reverse() // 最新的放在前面
      })

      // 计算统计数据
      this.calculateStats(formattedCards)
    } catch (e) {
      console.error('加载贺卡失败:', e)
      this.setData({ cards: [] })
    }
  },

  formatDate(timestamp) {
    const date = new Date(timestamp)
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${month}月${day}日`
  },

  calculateStats(cards) {
    // 简单的统计逻辑，实际可根据后端数据
    this.setData({
      totalShares: Math.floor(Math.random() * cards.length * 10),
      totalLikes: Math.floor(Math.random() * cards.length * 20)
    })
  },

  viewCard(e) {
    const cardId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/preview/preview?id=${cardId}`
    })
  },

  shareCard(e) {
    e.stopPropagation()
    const cardId = e.currentTarget.dataset.id
    
    wx.showModal({
      title: '分享贺卡',
      content: '贺卡已准备好分享！',
      confirmText: '分享',
      success: () => {
        wx.showToast({
          title: '分享链接已复制',
          icon: 'success'
        })
      }
    })
  },

  deleteCard(e) {
    e.stopPropagation()
    const cardId = e.currentTarget.dataset.id
    
    wx.showModal({
      title: '删除贺卡',
      content: '确定要删除这张贺卡吗？',
      cancelText: '取消',
      confirmText: '确定',
      success: (res) => {
        if (res.confirm) {
          try {
            const cards = wx.getStorageSync('savedCards') || []
            const index = cards.findIndex(c => c.id === cardId)
            if (index > -1) {
              cards.splice(index, 1)
              wx.setStorageSync('savedCards', cards)
              this.loadCards()
              wx.showToast({
                title: '已删除',
                icon: 'success'
              })
            }
          } catch (err) {
            console.error('删除贺卡失败:', err)
          }
        }
      }
    })
  },

  goCreate() {
    wx.switchTab({
      url: '/pages/cardEditor/cardEditor'
    })
  }
})
