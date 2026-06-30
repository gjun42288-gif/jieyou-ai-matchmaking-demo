const titles = { dashboard: '运营工作台', profiles: '资料整理与审核', events: '活动名单', matching: 'AI 配对中心' }
const toast = document.querySelector('.toast')

function showToast(message) {
  toast.textContent = message
  toast.classList.add('show')
  clearTimeout(showToast.timer)
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1900)
}

function showView(name) {
  document.querySelectorAll('[data-page]').forEach(page => page.classList.toggle('active', page.dataset.page === name))
  document.querySelectorAll('[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === name))
  document.getElementById('pageTitle').textContent = titles[name]
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)))
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => showView(button.dataset.open)))

document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.action
  if (action === 'organize') {
    button.innerHTML = '<i>AI</i> 正在脱敏并整理…'
    button.disabled = true
    setTimeout(() => {
      document.getElementById('structuredFields').innerHTML = '<label>昵称<b>Yunyun</b></label><label>性别 / 年龄<b>女 · 31 岁</b></label><label>职业 / 地区<b>教师 · 岳阳市</b></label><label>学历<b>硕士（待核验）</b></label><label>年薪<b>12 万元（待核验）</b></label><label>房车情况<b>1 辆车 · 长沙全款房</b></label><label class="wide">兴趣标签<b>爬山 · 游泳 · 小提琴</b></label>'
      document.getElementById('riskBox').innerHTML = '<b>发现 2 项待人工确认</b><p>① 年薪“12”已推断为 12 万元，请核对原始资料；② 学历、年薪及房车情况需查看上传凭证。</p>'
      document.getElementById('aiResultStatus').textContent = '已整理 · 置信度 96%'
      button.innerHTML = '<i>AI</i> 重新整理并检查'
      button.disabled = false
      showToast('AI 整理完成，请人工确认关键字段')
    }, 850)
    return
  }
  if (action === 'run-match') {
    document.getElementById('matchStatus').textContent = 'AI 正在计算候选组合…'
    button.disabled = true
    setTimeout(() => {
      document.getElementById('matchStatus').textContent = '刚刚生成 · 14 组候选'
      button.disabled = false
      showToast('已生成 14 组配对建议，等待人工复核')
    }, 950)
    return
  }
  const messages = {
    search: '搜索框已预留', notice: '当前有 5 条运营通知', 'batch-import': '批量导入入口已预留', 'save-draft': '草稿已保存', 'approve-profile': '已人工确认，资料审核通过', 'review-one': '已打开该用户的凭证审核页（原型提示）', 'new-event': '新建活动流程已预留', 'change-event': '活动选择器已打开（原型提示）', 'export-men': '男生名单已生成（原型不下载真实文件）', 'export-women': '女生名单已生成（原型不下载真实文件）', 'export-all': '活动资料包已生成：男生表、女生表、签到表', history: '已打开历史 AI 配对批次（原型提示）', 'pair-detail': '匹配依据：硬性规则通过 + 兴趣与关系期待相似', 'publish-match': '已设置今晚 20:00 发布，发布前仍可撤回'
  }
  showToast(messages[action] || '该功能已预留')
}))
