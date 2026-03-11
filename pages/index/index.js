Page({
  data: {
    templates: [
      {
        id: 1,
        name: '马年大吉',
        image: 'https://via.placeholder.com/200x280?text=Template1'
      },
      {
        id: 2,
        name: '春风得意',
        image: 'https://via.placeholder.com/200x280?text=Template2'
      },
      {
        id: 3,
        name: '马到功成',
        image: 'https://via.placeholder.com/200x280?text=Template3'
      },
      {
        id: 4,
        name: '新年快乐',
        image: 'https://via.placeholder.com/200x280?text=Template4'
      }
    ],
    reviews: [
      {
        id: 1,
        user: '小明',
        rating: 5,
        content: '太棒了！生成的贺卡特别有创意，朋友都夸呢！'
      },
      {
        id: 2,
        user: '小红',
        rating: 5,
        content: '界面简洁易用，一分钟就搞定了贺卡，非常推荐！'
      },
      {
        id: 3,
        user: '小王',
        rating: 5,
        content: '游戏很有趣，每天都要来玩一把！'
      }
    ]
  },

  onLoad() {
    this.setNavigationBar()
  },

  setNavigationBar() {
    wx.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: '#ff2d2d',
      animation: {
        duration: 400,
        timingFunc: 'easeIn'
      }
    })
  },

  navigateTo(e) {
    const page = e.currentTarget.dataset.page
    wx.navigateTo({
      url: `/pages/${page}/${page}`
    })
  }
})
