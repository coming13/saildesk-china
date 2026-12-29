'use strict'
const apiBase = 'https://saildesk-cn-sync-8c29.qf-cloud-3a4bced7.workers.dev'
const secondarySite = 'https://sealtech-rollers-8c29.pages.dev'
const githubSite = 'https://coming13.github.io/saildesk-china/'
const Team = (() => {
  const alternate = $('alternative')
  const onGithub = location.origin === new URL(githubSite).origin
  alternate.href = onGithub ? (secondarySite || apiBase) + '/' : githubSite
  alternate.textContent = onGithub ? '打开备用网址' : '打开 GitHub 网址'
  alternate.hidden = false
  const endpoints = secondarySite ? [secondarySite + '/api', apiBase] : [apiBase]
  let preferred = location.origin === apiBase ? apiBase : endpoints[0]
  let room = null,
    busy = false,
    timerId,
    retry,
    conflict,
    expiresTimer,
    lastGood = ''
  const member = () => room?.member || '团队成员'
  const asString = (f) => (f ? JSON.stringify(f) : '')
  const byId = (id) => list.find((f) => f.id === id)
  const sortTeam = () =>
    list.sort((a, b) => (a.rank || 'z').localeCompare(b.rank || 'z') || a.id.localeCompare(b.id))
  const normalize = (f) => validate({ type: modeKey, leads: [f] })[0]
  function statusText(t, bad = false) {
    if (!$('teamState')) return
    $('teamState').textContent = t
    $('teamState').classList.toggle('bad', bad)
  }
  function showBar() {
    $('teamBar').hidden = false
    $('teamBar').innerHTML = shared
      ? '<div class="row">' +
        ico('users', 17) +
        '<strong>' +
        esc(member()) +
        '</strong><span id="teamState" role="status">已登录</span></div><div class="row">' +
        btn('pull', '立即同步', '', 'text') +
        btn('leave', '退出登录', '', 'text') +
        '</div>'
      : '<div>本机模式 · 不与团队同步</div>' + btn('backLogin', '返回团队登录', '', 'text')
  }
  function openDesk() {
    $('gate').hidden = true
    $('desk').hidden = false
    $('data').innerHTML = shared ? ico('users') + '团队数据' + ico('down', 14) : ico('folder') + '本机数据'
    showBar()
    render()
    window.scrollTo(0, 0)
  }
  // The paths reach the same room. On retry, keep every edit nonce and body unchanged.
  async function request(path, data, session, keepalive = false) {
    const choices = [preferred, ...endpoints.filter((x) => x !== preferred)]
    const payload = JSON.stringify(data)
    for (let i = 0; i < choices.length; i++) {
      const origin = choices[i]
      const ctrl = new AbortController()
      const timer = setTimeout(
        () => ctrl.abort(),
        i === 0 && choices.length > 1 ? (path === '/login' ? 5500 : 10500) : 18000,
      )
      try {
        const r = await fetch(origin + path, {
          method: 'POST',
          mode: 'cors',
          credentials: 'omit',
          cache: 'no-store',
          redirect: 'error',
          referrerPolicy: 'strict-origin',
          signal: ctrl.signal,
          keepalive,
          headers: {
            'Content-Type': 'application/json',
            ...(session ? { Authorization: 'Bearer ' + session.token } : {}),
          },
          body: payload,
        })
        if (!r.ok && r.status !== 409) throw Object.assign(Error('服务响应异常'), { status: r.status })
        const val = await r.json()
        if (
          !val ||
          (path === '/login' && typeof val.token !== 'string') ||
          (path === '/sync' && !Array.isArray(val.rows) && val.error !== 409)
        )
          throw Error('服务返回的内容无法识别')
        preferred = origin
        return val
      } catch (error) {
        if (
          (error.status && error.status < 500 && ![404, 408].includes(error.status)) ||
          i === choices.length - 1
        )
          throw error
        if (path === '/login' && !shared) $('signButton').textContent = '正在切换连接…'
      } finally {
        clearTimeout(timer)
      }
    }
  }
  function signError(e) {
    if (e.status === 401) return '团队密码不正确，请核对后重试。'
    if (e.status === 429) return '尝试次数较多，请过一分钟再试。'
    if (e.status === 403) return '当前网址无法登录。请用工作台的正式网址打开。'
    if (e.status >= 500) return '同步服务暂时没有响应，请稍后重试。'
    if (e.empty) return '团队名单还未准备好。'
    if (e.record) return '客户资料未能解密或读取，请刷新页面。原记录未被改动。'
    if (navigator.onLine === false) return '电脑当前未联网。连上网络后请重新登录。'
    return '网页已打开，但两条连接均超时。请检查网络或切换至手机热点重试。'
  }
  async function signIn(e) {
    e.preventDefault()
    const b = $('signButton')
    if (b.disabled) return
    b.disabled = true
    b.textContent = '正在读取团队名单…'
    $('authError').textContent = ''
    let session
    try {
      const pass = $('pass').value
      const { key, proof } = await TeamCrypto.unlock(pass)
      const { token, expires } = await request('/login', { proof })
      session = {
        key,
        token,
        expires,
        member: $('member').value.trim() || '团队成员',
        since: 0,
        base: new Map(),
      }
      let result,
        items = []
      do {
        result = await request('/sync', { edits: [], since: session.since }, session)
        for (const row of result.rows) {
          let f
          try {
            f = row.body ? normalize(await TeamCrypto.read(key, row)) : null
          } catch {
            throw Object.assign(Error(), { record: true })
          }
          session.base.set(row.id, { v: row.v, text: asString(f) })
          if (f) items.push(f)
          session.since = row.v
        }
      } while (result.more)
      if (!items.length) throw Object.assign(Error(), { empty: true })
      $('pass').value = ''
      $('member').value = ''
      loadSet({ type: modeKey, leads: items })
      sortTeam()
      activate(list[0])
      dirty = remember = conflicting = false
      rev = ''
      pending = null
      room = session
      shared = true
      retry = conflict = null
      openDesk()
      settled()
      expiresTimer = setTimeout(() => exitSession(true), 8 * 3600 * 1000)
    } catch (err) {
      if (session) request('/logout', {}, session).catch(() => {})
      $('authError').textContent = signError(err)
      if (err.status === 401) $('pass').select()
    } finally {
      b.disabled = false
      b.textContent = '登录工作台'
    }
  }
  const allChanges = () => {
    const delta = [],
      seen = new Set()
    for (const f of list) {
      const base = room.base.get(f.id)
      const text = asString(f)
      if (base?.text !== text) delta.push({ id: f.id, text, base: base?.v || 0 })
      seen.add(f.id)
    }
    for (const [id, base] of room.base)
      if (base.text && !seen.has(id)) delta.push({ id, text: '', base: base.v })
    return delta
  }
  function schedule(delay = 8000) {
    clearTimeout(timerId)
    if (shared && !conflict) timerId = setTimeout(() => sync(), delay)
  }
  function settled() {
    lastGood = new Date().toLocaleTimeString('zh-CN', { hour12: false })
    dirty = allChanges().length > 0
    if (conflict) {
      statusText('同一客户有两份修改，请核对', true)
      return
    }
    statusText(dirty ? '等待同步…' : '已同步 ' + lastGood)
    schedule(dirty ? 380 : 8000)
  }
  function changed() {
    if (!room) return false
    if (current && room.base.get(current.id)?.text !== asString(current)) {
      current.updatedBy = member()
      current.updatedAt = new Date().toLocaleString('zh-CN', { hour12: false })
    }
    dirty = true
    if (!conflict) {
      statusText('正在同步…')
      schedule(550)
    }
    return true
  }
  async function outgoing(s) {
    if (retry) return retry
    const pack = [],
      edits = []
    let size = 0
    for (const d of allChanges()) {
      const body = d.text ? await TeamCrypto.seal(s.key, JSON.parse(d.text)) : ''
      if (body.length > 750000) throw Object.assign(Error(), { status: 413 })
      if (size + body.length > 1500000 || edits.length === 90) break
      size += body.length
      pack.push(d)
      edits.push({ id: d.id, base: d.base, body, nonce: recordId() })
    }
    return { pack, edits }
  }
  function applyRow(id, f) {
    const i = list.findIndex((x) => x.id === id)
    if (f) {
      if (i < 0) list.push(f)
      else list[i] = f
    } else if (i >= 0) list.splice(i, 1)
    if (current?.id === id) current = f || list[0]
  }
  function paint(touched) {
    if (!touched.length) return
    sortTeam()
    const selected =
      touched.includes(current?.id) || document.querySelector('.title h2')?.textContent !== current?.name
    if (!list.length) {
      exitSession(true)
      return
    }
    if (!current || !list.includes(current)) activate(list[0])
    if (tab === 3) {
      render()
      return
    }
    hero()
    if (tab !== 0) return
    const container = document.querySelector('.items')
    const scroll = container ? [container.scrollLeft, container.scrollTop] : [0, 0]
    results()
    document.querySelector('.items')?.scrollTo(...scroll)
    if (selected || !scope().includes(current) || !$('detail').querySelector('.pane')) detail()
  }
  function conflictWindow() {
    if (!conflict || $('modal').open) return
    const f = byId(conflict.id),
      other = conflict.remote
    const summary = (x) =>
      x
        ? esc(
            [x.updatedBy, x.updatedAt, stage(x), x.next, x.note, x.history?.[0]?.text]
              .filter(Boolean)
              .join(' · ')
              .slice(0, 220),
          )
        : '已经删除'
    dialog(
      '同一家客户有两份修改',
      '<p>' +
        esc(f?.name || other?.name) +
        '</p><h3>团队最新记录</h3><p>' +
        summary(other) +
        '</p><h3>本页修改</h3><p>' +
        summary(f) +
        '</p><p>请选择要保留的整条客户记录。可先导出本页备份。</p><div class="actions">' +
        btn('export', '导出本页备份', 'download', 'text') +
        btn('ours', '用本页覆盖') +
        btn('theirs', '采用团队记录', '', 'primary') +
        '</div>',
    )
  }
  async function sync(force = false) {
    if (!shared) return
    if (conflict) return conflictWindow()
    if (busy) return
    if (($('modal').open && $('edit')) || (!force && document.hidden && !dirty)) {
      schedule()
      return
    }
    const s = room
    busy = true
    clearTimeout(timerId)
    if (force) statusText('正在同步…')
    try {
      const sent = await outgoing(s)
      if (s !== room) return
      if (sent.edits.length) retry = sent
      const answer = await request('/sync', { since: s.since, edits: sent.edits }, s)
      if (s !== room) return
      retry = null
      if (answer.error === 409) {
        const row = answer.conflict
        conflict = {
          id: row.id,
          v: row.v,
          remote: row.body ? normalize(await TeamCrypto.read(s.key, row)) : null,
        }
        dirty = true
        statusText('存在不同修改，点立即同步核对', true)
        conflictWindow()
        return
      }
      for (const [i, d] of sent.pack.entries()) s.base.set(d.id, { v: answer.versions[i].v, text: d.text })
      const touched = []
      for (const row of answer.rows) {
        const known = s.base.get(row.id) || { v: 0, text: '' }
        if (row.v <= known.v) {
          s.since = row.v
          continue
        }
        const remote = row.body ? normalize(await TeamCrypto.read(s.key, row)) : null
        if (s !== room) return
        if ($('modal').open && $('edit')) break
        if (asString(byId(row.id)) !== known.text) {
          conflict = { id: row.id, v: row.v, remote }
          dirty = true
          break
        }
        applyRow(row.id, remote)
        s.base.set(row.id, { v: row.v, text: asString(remote) })
        s.since = row.v
        touched.push(row.id)
      }
      paint(touched)
      settled()
      if (conflict) conflictWindow()
      else if (answer.more) schedule(20)
      if (force && !dirty) toast('已取得团队最新记录。')
    } catch (err) {
      if (s !== room) return
      if (err.status === 401) return exitSession(true)
      statusText(
        err.status === 413
          ? '记录过长，请缩短后重试'
          : dirty
            ? '修改尚未同步，正在重试'
            : '网络异常，上次同步 ' + lastGood,
        true,
      )
      schedule(10000)
    } finally {
      busy = false
    }
  }
  function resolveConflict(ours) {
    if (!conflict) return
    const { id, v, remote } = conflict
    if (ours && !confirm('确定用本页记录覆盖这家客户的团队版本吗？')) return
    if (!ours) applyRow(id, remote)
    room.base.set(id, { v, text: asString(remote) })
    conflict = null
    closeDialog()
    paint([id])
    dirty = allChanges().length > 0
    sync(true)
  }
  function exitSession(expired = false) {
    if (!expired && dirty && !confirm('还有修改未同步。确定放弃这些修改并退出吗？')) return
    const s = room
    if (s) request('/logout', {}, s, true).catch(() => {})
    clearTimeout(timerId)
    clearTimeout(expiresTimer)
    shared = false
    dirty = false
    room = null
    retry = null
    conflict = null
    if ($('modal').open) closeDialog()
    $('modalBody').replaceChildren()
    $('teamBar').replaceChildren()
    $('teamBar').hidden = true
    $('toast').textContent = ''
    $('desk').hidden = true
    $('gate').hidden = false
    $('pass').value = ''
    $('authError').textContent = expired ? '登录已到期，请重新登录。' : ''
    loadSet(sampleSet())
    render()
    window.scrollTo(0, 0)
  }
  function menu() {
    dialog(
      '团队数据',
      '<p>当前显示名称为「' +
        esc(member()) +
        '」，共 ' +
        list.length +
        ' 条客户记录。页面会自动同步修改。密码由团队共用，拥有密码的人可以查看、修改和导出名单。</p><p>导出的文件包含明文客户资料，请妥善保管。</p><div class="dataActions">' +
        btn('export', '导出备份', 'download') +
        btn('csv', '导出表格', 'download') +
        '</div><div class="actions">' +
        btn('leave', '退出登录') +
        btn('close', '完成', '', 'primary') +
        '</div>',
    )
  }
  function help() {
    dialog(
      '团队协作',
      '<ol><li>同事在另一台电脑用同一个密码登录，即可查看这份名单。显示名称由登录者填写。</li><li>点名单旁的筛选按钮，选择「官网列出滚轮」「有电话」或「有邮箱」。点号码或邮箱可以复制。销售和总机可用于询问采购负责人。</li><li>在跟进记录中更新状态和日期，点保存记录可追加到历史。页面会加密发送修改，其他打开的页面约每 8 秒检查一次更新。</li><li>两人同时修改同一家企业时，会提示选择要保留的版本。看到「已同步」后再关闭页面。</li><li>网页不自动发消息。用完点「退出登录」。团队密码只交给有权查看名单和报价的同事。</li></ol><div class="actions">' +
        btn('close', '知道了', '', 'primary') +
        '</div>',
    )
  }
  $('signIn').addEventListener('submit', signIn)
  $('preview').onclick = () => {
    loadSet(sampleSet())
    openDesk()
  }
  document.addEventListener('click', (e) => {
    const action = e.target.closest('button')?.dataset.act
    if (action === 'backLogin') {
      if (!dirty || confirm('本机模式尚有修改，确定返回登录页吗？')) {
        dirty = false
        location.reload()
      }
    }
    if (!shared) return
    if (action === 'leave') exitSession()
    if (action === 'pull') sync(true)
    if (action === 'theirs' || action === 'ours') resolveConflict(action === 'ours')
  })
  window.addEventListener('online', () => sync())
  document.addEventListener('visibilitychange', () => {
    if (shared && !document.hidden) sync()
  })
  window.addEventListener('pagehide', () => {
    if (shared) exitSession(true)
  })
  if (
    typeof TeamCrypto !== 'undefined' &&
    window.isSecureContext &&
    window.crypto?.subtle &&
    typeof AbortController === 'function' &&
    typeof $('modal').showModal === 'function' &&
    typeof render === 'function' &&
    typeof recordId === 'function' &&
    typeof products === 'object' &&
    current
  ) {
    $('signButton').disabled = false
    $('preview').disabled = false
    $('loadingNotice').hidden = true
    if (location.protocol === 'https:' && 'serviceWorker' in navigator)
      navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).catch(() => {})
  } else {
    $('loadingNotice').textContent =
      '浏览器未能加载加密登录。请复制完整网址到新版 Edge、Chrome 或 Safari 打开。'
  }
  return { changed, menu, help, member }
})()
