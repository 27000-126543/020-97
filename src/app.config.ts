export default defineAppConfig({
  pages: [
    'pages/patients/index',
    'pages/assessment/index',
    'pages/treatment/index',
    'pages/confirm/index',
    'pages/summary/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: '咬合沟通',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#8DA0B3',
    selectedColor: '#2BA897',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/patients/index',
        text: '患者'
      },
      {
        pagePath: 'pages/assessment/index',
        text: '评估'
      },
      {
        pagePath: 'pages/treatment/index',
        text: '方案'
      },
      {
        pagePath: 'pages/confirm/index',
        text: '确认'
      }
    ]
  }
})
