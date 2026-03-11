Page({
  data: {
    step: 1,
    templates: [
      {
        id: 1,
        name: '马年大吉',
        thumbnail: 'https://via.placeholder.com/200x200?text=Template1',
        bg: 'https://via.placeholder.com/750x1000?text=BG1'
      },
      {
        id: 2,
        name: '春风得意',
        thumbnail: 'https://via.placeholder.com/200x200?text=Template2',
        bg: 'https://via.placeholder.com/750x1000?text=BG2'
      },
      {
        id: 3,
        name: '马到功成',
        thumbnail: 'https://via.placeholder.com/200x200?text=Template3',
        bg: 'https://via.placeholder.com/750x1000?text=BG3'
      },
      {
        id: 4,
        name: '新年快乐',
        thumbnail: 'https://via.placeholder.com/200x200?text=Template4',
        bg: 'https://via.placeholder.com/750x1000?text=BG4'
      }
    ],
    colors: [
      { id: 1, name: '红色', value: '#ff2d2d', textColor: '#fff' },
      { id: 2, name: '金色', value: '#ffd700', textColor: '#333' },
      { id: 3, name: '绿色', value: '#2ecc71', textColor: '#fff' },
      { id: 4, name: '蓝色', value: '#3498db', textColor: '#fff' },
      { id: 5, name: '紫色', value: '#9b59b6', textColor: '#fff' },
      { id: 6, name: '粉色', value: '#ff69b4', textColor: '#fff' }
    ],
    selectedTemplate: 1,
    uploadedImage: '',
    recipientName: '',
    blessing: '',
    selectedColor: 1,
    selectedColorValue: '#ff2d2d',
    selectedColorTextColor: '#fff',
    generating: false,
    showSuccess: false
  },

  onLoad() {
    this.setNavigationBar()
  },

  setNavigationBar() {
    wx.setNavigationBarTitle({
      title: '生成贺卡'
    })
  },

  selectTemplate(e) {
    this.setData({
      selectedTemplate: e.currentTarget.dataset.id
    })
  },

  nextStep() {
    const { step, uploadedImage, recipientName, blessing } = this.data
    
    if (step === 1) {
      this.setData({ step: 2 })
    } else if (step === 2 && uploadedImage) {
      this.setData({ step: 3 })
    } else if (step === 3 && recipientName && blessing) {
      this.generateCard()
    }
  },

  prevStep() {
    const { step } = this.data
    if (step > 1) {
      this.setData({ step: step - 1 })
    }
  },

  chooseImage() {
    wx.chooseImage({
      count: 1,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          uploadedImage: res.tempFilePaths[0]
        })
      },
      fail: () => {
        wx.showToast({
          title: '选择图片失败',
          icon: 'error'
        })
      }
    })
  },

  onInputChange(e) {
    const field = e.currentTarget.dataset.field
    this.setData({
      [field]: e.detail.value
    })
  },

  selectColor(e) {
    const colorId = e.currentTarget.dataset.id
    const color = this.data.colors.find(c => c.id === colorId)
    this.setData({
      selectedColor: colorId,
      selectedColorValue: color.value,
      selectedColorTextColor: color.textColor
    })
  },

  generateCard() {
    const { selectedTemplate, uploadedImage, recipientName, blessing } = this.data
    
    if (!uploadedImage || !recipientName || !blessing) {
      wx.showToast({
        title: '请完善信息',
        icon: 'error'
      })
      return
    }

    this.setData({ generating: true })

    // 模拟生成贺卡的过程
    setTimeout(() => {
      const cardData = {
        id: Date.now(),
        template: selectedTemplate,
        image: uploadedImage,
        recipientName,
        blessing,
        color: this.data.selectedColorValue,
        timestamp: new Date().getTime()
      }

      // 保存到本地存储
      const app = getApp()
      if (!app.globalData.savedCards) {
        app.globalData.savedCards = []
      }
      app.globalData.savedCards.push(cardData)

      // 同时保存到 localStorage
      try {
        const existingCards = wx.getStorageSync('savedCards') || []
        existingCards.push(cardData)
        wx.setStorageSync('savedCards', existingCards)
      } catch (e) {
        console.error('保存贺卡失败:', e)
      }

      this.setData({
        generating: false,
        showSuccess: true
      })

      // 3秒后自动关闭
      setTimeout(() => {
        this.viewCard()
      }, 2000)
    }, 1500)
  },

  viewCard() {
    const cardId = Date.now()
    wx.navigateTo({
      url: `/pages/preview/preview?id=${cardId}`
    })
  },

  shareCard() {
    // 分享功能
    wx.showModal({
      title: '分享贺卡',
      content: '贺卡已准备好分享！',
      confirmText: '分享',
      success: () => {
        wx.showToast({
          title: '已复制分享链接',
          icon: 'success'
        })
      }
    })
  },

  closeSuccess() {
    this.setData({ showSuccess: false })
  }
})
