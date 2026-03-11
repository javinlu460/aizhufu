Page({
  data: {
    leaderboard: [
      {
        rank: '🥇',
        rankColor: '#ffd700',
        name: '新年快乐',
        score: 18888,
        medal: '🏆'
      },
      {
        rank: '🥈',
        rankColor: '#c0c0c0',
        name: '马上有钱',
        score: 16666,
        medal: '🎖️'
      },
      {
        rank: '🥉',
        rankColor: '#cd7f32',
        name: '春风得意',
        score: 14444,
        medal: '🎖️'
      },
      {
        rank: '4',
        rankColor: '#999',
        name: '大吉大利',
        score: 12222,
        medal: ''
      },
      {
        rank: '5',
        rankColor: '#999',
        name: '新年新气象',
        score: 10000,
        medal: ''
      }
    ]
  },

  onLoad() {
    this.setNavigationBar()
  },

  setNavigationBar() {
    wx.setNavigationBarTitle({
      title: '游戏中心'
    })
  },

  navigateTo(e) {
    const page = e.currentTarget.dataset.page
    wx.navigateTo({
      url: `/pages/${page}/${page}`
    })
  },

  playGame(e) {
    const game = e.currentTarget.dataset.game
    
    wx.showModal({
      title: '敬请期待',
      content: '该小游戏即将上线，届时会有惊喜奖励！',
      confirmText: '知道了'
    })
    
    // 未来可以导航到具体的游戏页面
    // wx.navigateTo({
    //   url: `/pages/games/${game}/${game}`
    // })
  }
})
