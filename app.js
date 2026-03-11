App({
  onLaunch() {
    this.checkUpdateVersion()
    this.initTheme()
  },

  checkUpdateVersion() {
    const updateManager = wx.getUpdateManager()
    updateManager.onCheckForUpdate((res) => {
      if (res.hasUpdate) {
        updateManager.onUpdateReady(() => {
          wx.showModal({
            title: '发现新版本',
            content: '新版本已准备好，是否立即更新？',
            success: (res) => {
              if (res.confirm) {
                updateManager.applyUpdate()
              }
            }
          })
        })
      }
    })
  },

  initTheme() {
    // 初始化主题
    wx.onThemeChange(({ theme }) => {
      this.setData({ theme })
    })
  },

  globalData: {
    theme: 'light',
    userInfo: null,
    savedCards: []
  }
})
