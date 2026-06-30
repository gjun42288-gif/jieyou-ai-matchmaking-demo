const screens = [...document.querySelectorAll('.screen')]
const tabbar = document.querySelector('.tabbar')
const toast = document.querySelector('.toast')
const historyStack = []

let currentScreen = 'onboarding'
let profileApproved = false
let freeQuota = 3
let personIndex = 0
let currentEvent = 'forest'

const people = [
  { name: '林同学', age: 29, match: 92, meta: '176cm · 硕士 · 产品经理 · 长沙', tags: ['徒步', '摄影', '会做饭', '有房'], bio: '“希望遇见一个愿意沟通，也保有自己生活的人。”', theme: '' },
  { name: '周同学', age: 31, match: 88, meta: '181cm · 本科 · 建筑设计 · 岳阳', tags: ['篮球', '旅行', '咖啡', '有车'], bio: '“工作认真，生活松弛，希望一起探索新鲜的小事。”', theme: 'alt1' },
  { name: '陈同学', age: 28, match: 85, meta: '174cm · 硕士 · 高校教师 · 长沙', tags: ['音乐', '游泳', '看展', '稳定'], bio: '“理想的关系是相互支持，也尊重彼此的独处时间。”', theme: 'alt2' }
]

const events = {
  forest: { title: '“搭伙儿”森林厨房', date: '2026.06.27 · 星期六', time: '16:00－22:30', location: '深湾镇小院森林厨房', intro: '远离城市喧嚣，一起做饭、围炉晚餐，在山林里认识一群有趣又契合的朋友。', poster: 'assets/forest-kitchen.jpg', amount: 110, meta: '2026.06.27 · 深湾镇', highlights: ['标签卡破冰，先用有趣关键词认识彼此', '分组搭伙做饭，完成属于大家的晚餐', '围炉聊天、音乐小酌与心动配对'], audience: '想在自然、松弛的环境里认识新朋友，并愿意主动参与分组互动的单身青年。', includes: '活动组织、破冰道具、晚餐食材、柴火燃料、饮品与场地费用。', notice: '16:00 前抵达；可自行携带食材。提交报名后需完成资料审核，审核通过后确认最终名额。', schedule: [['16:00', '抵达小院、自我介绍与标签破冰'], ['17:00', '分组搭伙做饭，完成今日晚餐'], ['20:00', '围炉晚餐、同频问答与心动游戏'], ['22:30', '活动结束，自由返程']] },
  movie: { title: '百人光影脱单计划', date: '2026.06.28 · 星期日', time: '18:15－22:20', location: '岳麓区阳光100影城 · 芝华仕沙发厅', intro: '一场把电影、三观问答和心动速配结合起来的百人活动，让认识一个人不再只靠尬聊。', poster: 'assets/light-match.jpg', amount: 89, meta: '2026.06.28 · 阳光100影城', highlights: ['领取号码、嘉宾资料表与互动任务卡', '三观问答与初次见面快速轮换认识', '趣味幸运互动与面对面心动互选'], audience: '愿意主动参与互动、希望在同城大型活动中高效认识异性的单身青年。', includes: '影院门票、嘉宾资料表、互动任务、活动组织、饮用水与饮料。', notice: '活动含多人互动，请提前 15 分钟签到。资料审核通过后才可进入正式报名名单。', schedule: [['18:15', '集合签到，领取号码、资料表与任务卡'], ['18:30', '开始观影与轻互动模式'], ['20:30', '三观问答、快速轮换认识与幸运互动'], ['22:20', '面对面心动互选，活动结束']] },
  dopamine: { title: '多巴胺户外脱单派对', date: '2026.06.14 · 星期日', time: '19:30－22:30', location: '岳麓区新城观山印附近氛围小院', intro: '四人乐队、烧烤和轻松游戏，在户外晚风里遇见一群与你同频的有趣灵魂。', poster: 'assets/dopamine-party.jpg', amount: 110, meta: '2026.06.14 · 观山印小院', highlights: ['线下版心动速配，左滑右滑变成真实互动', '四人编制乐队、烧烤与户外音乐会', '小规模氛围局，让交流更自然'], audience: '喜欢音乐、户外氛围和轻松社交，希望告别纯线上聊天的单身青年。', includes: '活动组织、破冰游戏、乐队演出、烧烤、饮用水及场地费用。', notice: '19:30 签到，建议穿着轻松舒适。完成资料审核后由工作人员确认名额。', schedule: [['19:30', '签到与线下心动速配'], ['20:00', '分组游戏挑战与快速换桌'], ['21:00', '四人乐队音乐会与烧烤'], ['22:30', '自由交流，活动结束']] },
  rooftop: { title: '天台夏日晚风音乐会', date: '2026.06.11 · 星期四', time: '20:00－22:00', location: '岳麓区深湾镇白云路后山小院天台', intro: '一起去天台吹晚风，听现场音乐，在城市附近享受一场松弛、浪漫的夏夜约会。', poster: 'assets/rooftop-june11.jpg', amount: 66, meta: '2026.06.11 · 深湾小院', highlights: ['天台晚风、现场乐队与浪漫灯光', '话题卡深度分享与心动爆灯游戏', '限额 30 人的小型高质量社交局'], audience: '喜欢音乐、晚风与小型氛围活动，愿意真诚分享和参与互动的单身青年。', includes: '部分啤酒与饮品、水果、冷泡茶、互动道具、乐队演出及场地费用。', notice: '活动不含正餐，请吃完晚饭后前往；可选择无酒精饮品。女生 56 元，男生 76 元。', schedule: [['20:00', '天台集合，领取话题卡并开始破冰'], ['20:20', '心动爆灯、情感秘密与互动游戏'], ['21:00', '天台音乐会与自由交流'], ['22:00', '活动结束']] },
  blindbox: { title: 'AI 配对你的心动对象', amount: 1, meta: '线上 AI 匹配 · 每晚 20:00 揭晓' },
  extraWechat: { title: '额外申请联系方式', amount: 9.9, meta: '超出每月 3 次免费权益' }
}

function showToast(message) {
  toast.textContent = message
  toast.classList.add('show')
  clearTimeout(showToast.timer)
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800)
}

function navigate(name, push = true) {
  if (name === 'heart' && !profileApproved) {
    openModal('unlockModal')
    return
  }
  if (push && currentScreen !== name) historyStack.push(currentScreen)
  currentScreen = name
  screens.forEach(screen => screen.classList.toggle('active', screen.dataset.screen === name))
  document.querySelector('.viewport').scrollTop = 0
  const tabScreens = ['home', 'heart', 'activities', 'mine']
  tabbar.classList.toggle('hidden', !tabScreens.includes(name))
  document.querySelectorAll('[data-tab]').forEach(button => button.classList.toggle('active', button.dataset.tab === name))
}

function goBack() {
  const previous = historyStack.pop() || 'home'
  navigate(previous, false)
}

function openModal(id) {
  const modal = document.getElementById(id)
  modal.classList.add('open')
  modal.setAttribute('aria-hidden', 'false')
}

function closeModals() {
  document.querySelectorAll('.modal').forEach(modal => {
    modal.classList.remove('open')
    modal.setAttribute('aria-hidden', 'true')
  })
}

function updateProfileState() {
  document.querySelectorAll('.lock-state').forEach(item => { item.textContent = '已解锁' })
  document.getElementById('profileStatus').textContent = '资料已完善 · 人工审核通过（模拟）'
}

function renderPerson() {
  const person = people[personIndex % people.length]
  document.getElementById('personPhoto').className = `person-photo ${person.theme}`
  document.getElementById('personName').innerHTML = `${person.name} <small>${person.age}</small>`
  document.getElementById('matchRate').textContent = `${person.match}% 匹配`
  document.getElementById('personMeta').textContent = person.meta
  document.getElementById('personTags').innerHTML = person.tags.map(tag => `<span>${tag}</span>`).join('')
  document.getElementById('personBio').textContent = person.bio
  document.getElementById('photoCount').textContent = `${personIndex % 3 + 1} / 3`
}

function nextPerson(direction) {
  const card = document.getElementById('personCard')
  card.classList.add(direction === 'like' ? 'swipe-right' : 'swipe-left')
  setTimeout(() => {
    personIndex = (personIndex + 1) % people.length
    renderPerson()
    card.classList.remove('swipe-right', 'swipe-left')
  }, 290)
}

function updateQuota() {
  document.getElementById('quotaValue').textContent = freeQuota
  document.getElementById('mineQuota').textContent = freeQuota
  document.getElementById('quotaRing').textContent = `${freeQuota}/3`
}

function openDetail(id) {
  const item = events[id]
  currentEvent = id
  document.getElementById('detailPoster').src = item.poster
  document.getElementById('detailPosterFull').src = item.poster
  document.getElementById('detailDate').textContent = item.date
  document.getElementById('detailTitle').textContent = item.title
  document.getElementById('detailIntro').textContent = item.intro
  document.getElementById('detailTime').textContent = item.time
  document.getElementById('detailLocation').textContent = item.location
  document.getElementById('detailHighlights').innerHTML = item.highlights.map(text => `<li>${text}</li>`).join('')
  document.getElementById('detailSchedule').innerHTML = item.schedule.map(row => `<p><b>${row[0]}</b> ${row[1]}</p>`).join('')
  document.getElementById('detailAudience').textContent = item.audience
  document.getElementById('detailIncludes').textContent = item.includes
  document.getElementById('detailNotice').textContent = item.notice
  const button = document.getElementById('detailPayButton')
  button.dataset.pay = id
  button.textContent = `立即报名 · ¥${item.amount}`
  navigate('detail')
}

function openPayment(id) {
  const item = events[id]
  currentEvent = id
  document.getElementById('payTitle').textContent = item.title
  document.getElementById('payMeta').textContent = item.meta
  document.getElementById('payAmount').textContent = item.amount
  navigate('payment')
}

function showActivityPane(name) {
  document.querySelectorAll('[data-activity-tab]').forEach(item => item.classList.toggle('active', item.dataset.activityTab === name))
  document.querySelectorAll('[data-pane]').forEach(pane => pane.classList.toggle('active', pane.dataset.pane === name))
}

document.getElementById('ageRange').addEventListener('input', event => {
  document.getElementById('ageValue').textContent = event.target.value
})

document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.go)))
document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.tab)))
document.querySelectorAll('[data-back]').forEach(button => button.addEventListener('click', goBack))

document.querySelectorAll('[data-event]').forEach(item => item.addEventListener('click', event => {
  if (event.target.closest('[data-pay]')) return
  openDetail(item.dataset.event)
}))

document.addEventListener('click', event => {
  const payButton = event.target.closest('[data-pay]')
  if (payButton) {
    event.stopPropagation()
    openPayment(payButton.dataset.pay)
  }
})

document.querySelectorAll('[data-activity-tab]').forEach(button => button.addEventListener('click', () => {
  showActivityPane(button.dataset.activityTab)
}))

document.querySelectorAll('.modal-mask').forEach(mask => mask.addEventListener('click', closeModals))

document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.action
  if (action === 'close-modal') closeModals()
  if (action === 'complete-now' || action === 'complete-activity-profile') { closeModals(); navigate('profile') }
  if (action === 'mock-upload') { button.textContent = '✓ 已模拟上传'; button.disabled = true; showToast('凭证已模拟上传') }
  if (action === 'submit-profile') {
    if (!document.getElementById('profileConsent').checked) { showToast('请先同意资料展示授权'); return }
    profileApproved = true
    updateProfileState()
    showToast('模拟审核通过，心动站已解锁')
    setTimeout(() => navigate('heart'), 650)
  }
  if (action === 'dislike') { showToast('已略过'); nextPerson('dislike') }
  if (action === 'like') { showToast('已发送心动'); nextPerson('like') }
  if (action === 'request-wechat') {
    if (freeQuota <= 0) { openPayment('extraWechat'); return }
    document.getElementById('wechatCopy').textContent = `本月还有 ${freeQuota} 次免费机会。申请后将由平台通知对方确认。`
    openModal('wechatModal')
  }
  if (action === 'confirm-wechat') {
    closeModals()
    freeQuota -= 1
    updateQuota()
    showToast('申请已提交，等待对方确认')
    nextPerson('like')
  }
  if (action === 'mock-pay') {
    if (!profileApproved) { openModal('activityUnlockModal'); return }
    showToast('测试支付成功，未产生真实扣款')
    setTimeout(() => navigate('mine'), 650)
  }
  if (action === 'notices') navigate('mine')
  if (action === 'filter') showToast('筛选已预留：年龄、地区、学历')
  if (action === 'all-notices') showToast('已展示全部心动通知')
  if (action === 'my-likes') { profileApproved ? navigate('heart') : openModal('unlockModal') }
  if (action === 'privacy') showToast('手机号与凭证不会对其他嘉宾公开')
  if (action === 'open-ai-event') { showActivityPane('online'); navigate('activities') }
}))

renderPerson()
updateQuota()
