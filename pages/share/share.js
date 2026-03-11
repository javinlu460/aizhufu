Page({
  data: {
    views: 0,
    likes: 0,
    comments: 0
  },

  onLoad() {
    wx.setNavigationBarTitle({
      title: '分享'
    })
  },

  backHome() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
