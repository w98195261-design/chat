const GAME_DURATION = 30;

Page({
  data: {
    score: 0,
    timeLeft: GAME_DURATION,
    isRunning: false,
    bestScore: 0
  },
  onLoad() {
    const bestScore = wx.getStorageSync('bestScore') || 0;
    this.setData({ bestScore });
  },
  onUnload() {
    this.clearTimer();
  },
  startGame() {
    if (this.data.isRunning) {
      return;
    }
    this.setData({
      score: 0,
      timeLeft: GAME_DURATION,
      isRunning: true
    });
    this.clearTimer();
    this.timer = setInterval(() => {
      const nextTime = this.data.timeLeft - 1;
      if (nextTime <= 0) {
        this.finishGame();
      } else {
        this.setData({ timeLeft: nextTime });
      }
    }, 1000);
  },
  handleTap() {
    if (!this.data.isRunning) {
      wx.showToast({
        title: '点击开始挑战',
        icon: 'none'
      });
      return;
    }
    this.setData({ score: this.data.score + 1 });
  },
  finishGame() {
    this.clearTimer();
    const finalScore = this.data.score;
    const bestScore = Math.max(this.data.bestScore, finalScore);
    wx.setStorageSync('bestScore', bestScore);
    this.setData({
      timeLeft: 0,
      isRunning: false,
      bestScore
    });
    wx.showModal({
      title: '挑战结束',
      content: `本次得分 ${finalScore} 分，历史最高 ${bestScore} 分。`,
      showCancel: false,
      confirmText: '再来一局'
    }).then(() => {
      this.startGame();
    });
  },
  resetBestScore() {
    wx.showModal({
      title: '清空记录',
      content: '确定清空历史最高分吗？',
      confirmText: '清空',
      cancelText: '取消'
    }).then(({ confirm }) => {
      if (confirm) {
        wx.setStorageSync('bestScore', 0);
        this.setData({ bestScore: 0 });
      }
    });
  },
  clearTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
});
