'use strict'
const $ = (id) => document.getElementById(id)
const esc = (x) =>
  String(x ?? '').replace(
    /[<>"'&]/g,
    (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[k],
  )
const paths = {
  desk: 'M3 4h7v7H3z M14 4h7v4h-7z M3 15h7v5H3z M14 12h7v8h-7z',
  find: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M16.5 7.5l-3 6-6 3 3-6z',
  box: 'M12 2 2.8 7v10l9.2 5 9.2-5V7z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5V13',
  book: 'M3 4Q8 2 12 6Q16 2 21 4V20Q16 18 12 21Q8 18 3 20Z M12 6v15',
  cal: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M3 10h18 M7 3v4m10-4v4 M7 14h2m3 0h2m3 0h.1M7 17h2m3 0h2',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4.4 2.7Q12 12.5 12 14M12 17h.01',
  folder: 'M2 19V5q0-2 2-2h5l3 3h7q2 0 2 2v2M2 19l3-9h17l-3 10H3z',
  plus: 'M12 5v14M5 12h14',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  filter: 'M3 7h3m4 0h11m-18 10h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  go: 'M4 12h16M14 6l6 6-6 6',
  external: 'M9 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-4M13 3h8v8M21 3 10 14',
  star: 'M12 2l3.1 6.4 7 1-5.1 5 1.3 7L12 18l-6.3 3.4 1.3-7-5.1-5 7-1z',
  users:
    'M3 20v-1a6 6 0 0 1 6-6h1a6 6 0 0 1 6 6v1 M13.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4q6 3.5 0 7M18 14q4 1 4 6',
  profile: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21a8 7 0 0 1 16 0',
  pin: 'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  building: 'M3 21h18M5 21V4h10v17M15 10h4v11M8 8h.1m3 0h.1M8 12h.1m3 0h.1M9 21v-5h2v5',
  edit: 'M4 20l5-1 12-12-4-4L5 15z M14 6l4 4 M13 20h8',
  chat: 'M21 11a9 8 0 0 1-9 8q-2 0-4-.7L3 20l1.5-4A9 8 0 1 1 21 11M8 11h.1m3.9 0h.1m3.9 0h.1',
  reply: 'M4 14v-3a8 8 0 1 1 16 0v5q0 5-5 5h-3M4 11h3v7H5a2 2 0 0 1-2-2v-3zM20 11h-3v7h2a2 2 0 0 0 2-2v-3z',
  note: 'M8 5H5v16h14V5h-3 M8 3h8v5H8z M8 14l3 3 5-6',
  money: 'M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2 M9 7l3 4 3-4m-6 4h6m-6 3h6m-3-3v6',
  copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
  close: 'M6 6l12 12M6 18 18 6',
  nut: 'M5 18C-2 9 10 4 18 4l3-2-1 4c1 10-7 19-15 12zM5 18q3-8 13-14M5 18q6 0 15-12M3 16l-1 5 5-1',
  shirt: 'M8 3a4 4 0 0 0 8 0l6 4-2 5-3-2v11H7V10l-3 2-2-5z',
  snow: 'M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-1-1-4M21 13l-4 1 1 4M6 18l1-4-4-1M18 6l-1 4 4 1',
  gift: 'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9Q11 2 7 3T8 9h8q5-5 1-6t-5 6',
  drum: 'M5 5c0-3 14-3 14 0s-14 3-14 0v14c0 3 14 3 14 0V5M4 11q8 3 16 0M4 15q8 3 16 0',
  store: 'M3 10l2-6h14l2 6q-2 5-6 1-3 4-6 0-4 4-6-1M5 13v8h14v-8M10 21v-5h4v5',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  save: 'M4 4h13l3 3v13H4z M8 4v6h7V4M8 20v-6h8v6',
  download: 'M4 16v4h16v-4M12 3v12M7 10l5 5 5-5',
  shield: 'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6',
  bulb: 'M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4',
  check: 'M5 12l5 5L20 6',
}
const ico = (k, n = 18) =>
  '<svg width="' +
  n +
  '" height="' +
  n +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  paths[k] +
  '"/></svg>'
const btn = (a, t, ic = '', cl = '', attr = '') =>
  '<button type="button" class="' +
  cl +
  '" data-act="' +
  a +
  '" ' +
  attr +
  '>' +
  (ic ? ico(ic) : '') +
  t +
  '</button>'
const tiny = (a, t, i, cl = '') => btn(a, '', i, 'square ' + cl, 'title="' + t + '" aria-label="' + t + '"')
function url(s) {
  try {
    let u = new URL(s)
    return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password ? u.href : ''
  } catch {
    return ''
  }
}
const link = (s, t, cl = '') =>
  url(s)
    ? '<a class="' +
      cl +
      '" href="' +
      esc(url(s)) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(t) +
      ico('external', 14) +
      '</a>'
    : ''
const opts = (entries, val) =>
  entries
    .map(
      ([v, t]) =>
        '<option value="' + esc(v) + '" ' + (v === val ? 'selected' : '') + '>' + esc(t) + '</option>',
    )
    .join('')
const pOpts = (v) =>
  opts(
    Object.entries(products).map(([k, p]) => [k, p.full]),
    v,
  )
const auto = (label, id, initial = '', other = '') =>
  '<label>' +
  label +
  '<input name="' +
  id +
  '" id="' +
  id +
  '" value="' +
  esc(initial) +
  '" ' +
  other +
  '></label>'
const today = (d = new Date()) =>
  [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
const stages = ['待联系', '已联系', '已询价', '已寄样', '已报价', '已成交', '暂停跟进', '停止联系']
const names = ['客户开发', '寻找客户', '产品手册', '跟进计划'],
  navIcons = ['desk', 'find', 'book', 'cal']
const steps = ['客户分析', '沟通话术', '询盘演练', '报价测算', '跟进记录'],
  stepIcons = ['profile', 'chat', 'reply', 'money', 'note']
const msg = ['微信开场', '电话沟通', '邮件草稿', '再次跟进']
const seed = JSON.parse($('seed').textContent)
const offline = location.protocol === 'file:' && !!seed
let shared = false
const key = offline ? 'saildesk-cn-file-v1' : 'saildesk-cn-web-v1'
const modeKey = 'cn-leads-v1'
let timer,
  tab = 0,
  step = 0,
  format = 0,
  scene = 0,
  filter = '',
  query = '',
  province = '',
  prod = '',
  editing = false
let current,
  list = [],
  dirty = false,
  remember = offline,
  rev = '',
  conflicting = false
function toast(t) {
  const holder = $('modal').open ? $('modal') : document.body
  holder.appendChild($('toast'))
  $('toast').textContent = t
  clearTimeout(timer)
  timer = setTimeout(() => ($('toast').textContent = ''), 3700)
}
function dialog(t, body) {
  $('modalBody').innerHTML =
    '<div class="between dialogHead"><h2 id="modalHeading">' +
    t +
    '</h2>' +
    tiny('close', '关闭', 'close', 'plain') +
    '</div>' +
    body
  if (!$('modal').open) $('modal').showModal()
  $('modal').scrollTop = 0
}
const closeDialog = () => $('modal').close()
const pack = () => ({ type: modeKey, leads: list, current: current.id, rev })
function persist() {
  if (shared) return Team.changed()
  dirty = true
  if (!remember) return !conflicting
  try {
    const prev = localStorage.getItem(key)
    if (conflicting || (JSON.parse(prev || '{}').rev || '') !== rev) {
      conflicting = true
      throw Error()
    }
    const next = crypto.randomUUID()
    localStorage.setItem(key, JSON.stringify({ ...pack(), rev: next }))
    rev = next
    return true
  } catch {
    conflicting = true
    remember = false
    privacy()
    toast('自动保存受限或其他页面已有修改，请导出备份。')
    return false
  }
}
function privacy() {
  if (shared) {
    $('privacy').innerHTML = ico('shield', 16) + '团队资料加密同步，退出后本页不保留名单。'
    return
  }
  $('privacy').innerHTML =
    ico('shield', 16) +
    (conflicting
      ? '自动保存已暂停，请立即导出备份。'
      : remember
        ? '自动保存在本机浏览器，换设备前请导出备份。'
        : '仅在当前页面使用，刷新或关闭前请导出备份。')
}
function validate(obj) {
  const bad = () => {
    throw Error('文件格式不符，请选择中国版名单或备份。')
  }
  if (obj?.type !== modeKey || !Array.isArray(obj.leads) || !obj.leads.length || obj.leads.length > 2000)
    bad()
  const ids = new Set()
  return obj.leads.map((row) => {
    if (!row || !Object.hasOwn(products, row.product) || typeof row.product !== 'string') bad()
    const r = { product: row.product, demo: row.demo === true, star: row.star === true }
    for (const k of [
      'id',
      'name',
      'industry',
      'province',
      'city',
      'role',
      'fact',
      'ask',
      'channel',
      'source',
      'contactUrl',
      'sourceLabel',
      'note',
      'next',
      'date',
      'stage',
      'why',
      'contact',
      'kind',
      'spec',
      'phone',
      'email',
      'updatedBy',
      'updatedAt',
      'rank',
      'contactKind',
      'moreUrl',
    ]) {
      if (row[k] != null && (typeof row[k] !== 'string' || row[k].length > 12000)) bad()
      r[k] = row[k] || ''
    }
    if (!r.name.trim() || !/^[a-zA-Z0-9_-]{1,60}$/.test(r.id) || ids.has(r.id)) bad()
    ids.add(r.id)
    if ((r.stage && !stages.includes(r.stage)) || (r.date && !/^\d{4}-\d\d-\d\d$/.test(r.date))) bad()
    for (const k of ['source', 'contactUrl']) if (r[k] && !url(r[k])) bad()
    if (Object.hasOwn(paths, row.icon) && typeof row.icon === 'string') r.icon = row.icon
    if (['blue', 'green', 'orange', 'cyan', 'violet'].includes(row.color)) r.color = row.color
    r.checks = Array.from({ length: 5 }, (_, i) => row.checks?.[i] === true)
    r.drafts = msg.map((_, i) => (typeof row.drafts?.[i] === 'string' ? row.drafts[i] : null))
    for (const [k, keys] of [
      ['quote', ['qty', 'price', 'freight', 'discount', 'tax', 'ship', 'days', 'detail']],
      ['history', ['when', 'text']],
    ]) {
      const clean = (x) =>
        Object.fromEntries(keys.map((field) => [field, typeof x?.[field] === 'string' ? x[field] : '']))
      if (k === 'history') {
        if (row.history && !Array.isArray(row.history)) bad()
        r.history = (row.history || []).map(clean)
      } else r.quote = clean(row.quote)
    }
    return r
  })
}
function loadSet(obj) {
  list = validate(obj)
  current = list.find((x) => x.id === obj.current) || list[0]
  resetFilters()
  tab = step = format = scene = 0
}
const stage = (f) => f.stage || stages[0],
  stopped = (f) => stage(f) === '停止联系'
const planned = (f) => !['停止联系', '暂停跟进'].includes(stage(f)) && !!f.date
const due = (f) => planned(f) && f.date <= today()
const real = () => list.filter((x) => !x.demo)
const pool = () => (real().length ? real() : list)
const scope = () =>
  pool().filter(
    (f) =>
      (!query ||
        [
          f.name,
          f.province,
          f.city,
          f.industry,
          f.product,
          products[f.product].full,
          f.fact,
          f.kind,
          f.channel,
          f.phone,
          f.email,
          f.contact,
          f.contactKind,
          f.updatedBy,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase())) &&
      (!prod || prod === f.product) &&
      (!province || province === f.province) &&
      (!filter ||
        (filter === 'phone'
          ? !!f.phone
          : filter === 'mail'
            ? !!f.email
            : filter === 'procurement'
              ? f.contactKind === '采购直联'
              : filter === 'newly'
                ? f.id.startsWith('plus')
                : filter === 'star'
                  ? f.star
                  : filter === 'due'
                    ? due(f)
                    : filter === 'history'
                      ? f.kind === '往期采购'
                      : filter === stage(f))),
  )
function resetFilters() {
  query = filter = prod = province = ''
}
function activate(f) {
  current = f
  format = scene = 0
}
function hero() {
  $('nav').innerHTML = names
    .map((n, i) =>
      btn(
        'nav',
        n,
        navIcons[i],
        tab === i ? 'active' : '',
        'data-n="' + i + '" aria-pressed="' + (tab === i) + '"',
      ),
    )
    .join('')
  $('mode').innerHTML = shared ? '团队协作' : real().length ? '本机名单' : '匿名示例'
  $('pageTitle').textContent = ['中国市场获客工作台', '寻找新客户', '包装产品手册', '跟进计划'][tab]
  const p = pool(),
    counts = [
      p.length,
      p.filter((f) => f.star).length,
      p.filter((f) => stage(f) === '待联系').length,
      p.filter(due).length,
    ]
  $('stats').innerHTML = ['候选客户', '重点客户', '待联系', '到期跟进']
    .map((l, i) => btn('metric', '<b>' + counts[i] + '</b>' + l, '', '', 'data-n="' + i + '"'))
    .join('')
  privacy()
}
function render() {
  hero()
  if (tab === 0) {
    $('main').innerHTML =
      '<div class="layout"><aside class="card" id="side"><div class="between listHead"><h2>客户名单 <span id="count"></span></h2>' +
      btn('new', '添加客户', 'plus', 'text') +
      '</div><div class="searchRow"><label class="search">' +
      ico('search') +
      '<input aria-label="搜索客户" id="query" type="search" value="' +
      esc(query) +
      '" placeholder="搜索企业、地区或行业"></label>' +
      tiny('filters', '筛选客户', 'filter', filter || province || prod ? 'selected' : '') +
      '</div><div id="results"></div></aside><article id="detail" class="card"></article></div>'
    results()
    detail()
  } else $('main').innerHTML = [null, discover, catalog, agenda][tab]()
}
function badge(f) {
  const p = products[f.product]
  return '<span class="avatar ' + (f.color || p.color) + '">' + ico(f.icon || p.icon, 23) + '</span>'
}
function status(f) {
  return (
    '<span class="status ' +
    (stopped(f) ? 'off' : stage(f) === '待联系' ? 'wait' : 'live') +
    '">' +
    esc(stage(f)) +
    '</span>'
  )
}
function results() {
  const res = scope()
  $('count').textContent = res.length
  $('results').innerHTML =
    (filter || province || prod
      ? '<div class="reset">' +
        btn(
          'reset',
          esc(
            [
              province,
              products[prod]?.title,
              {
                due: '到期跟进',
                star: '重点客户',
                history: '往期采购',
                phone: '有电话',
                mail: '有邮箱',
                procurement: '采购直联',
                newly: '新增企业',
              }[filter] || filter,
            ]
              .filter(Boolean)
              .join(' · '),
          ),
          'close',
          'text',
        ) +
        '</div>'
      : '') +
    '<div class="items">' +
    (res.length
      ? res
          .map(
            (f) =>
              '<button class="firm ' +
              (f === current ? 'chosen' : '') +
              '" aria-pressed="' +
              (f === current) +
              '" data-act="firm" data-id="' +
              f.id +
              '">' +
              badge(f) +
              '<span class="description"><strong>' +
              esc(f.name) +
              '</strong><small>' +
              esc(
                [f.city || f.province, f.industry].filter(Boolean).join(' · ') || products[f.product].title,
              ) +
              '</small></span>' +
              (f.star
                ? '<span class="star">' + ico('star', 16) + '</span>'
                : due(f)
                  ? ico('clock', 16)
                  : ico('right', 16)) +
              '</button>',
          )
          .join('')
      : '<div class="empty">没有符合条件的客户。<br>' + btn('reset', '清除筛选', '', 'text') + '</div>') +
    '</div>'
  const chosen = $('side').querySelector('.chosen')
  if (chosen) {
    const box = chosen.parentNode
    if (innerWidth < 850) box.scrollLeft = chosen.offsetLeft - 10
    else box.scrollTop = chosen.offsetTop - 165
  }
}
function toStep(i, scroll = true) {
  step = i
  detail()
  if (scroll && ($('detail').getBoundingClientRect().top < 0 || innerWidth < 850))
    $('detail').scrollIntoView({ block: 'start' })
}
const stepBtn = (n, t) => btn('step', t + ico('go'), '', 'primary', 'data-n="' + n + '"')
function detail() {
  const f = current,
    p = products[f.product]
  if (!scope().includes(f)) {
    $('detail').innerHTML = '<div class="empty">请从名单中选择客户，或调整筛选条件。</div>'
    return
  }
  $('detail').innerHTML =
    '<div class="tabs">' +
    steps
      .map((s, i) =>
        btn(
          'step',
          s,
          stepIcons[i],
          step === i ? 'active' : '',
          'data-n="' + i + '" aria-pressed="' + (step === i) + '"',
        ),
      )
      .join('') +
    '</div>' +
    '<div class="pane"><div class="between title"><div class="row"><h2>' +
    esc(f.name) +
    '</h2>' +
    status(f) +
    '</div><div class="row manage">' +
    tiny('star', f.star ? '取消重点' : '设为重点', 'star', 'plain ' + (f.star ? 'star' : '')) +
    tiny('edit', '编辑客户', 'edit', 'plain') +
    '</div></div>' +
    '<div class="meta">' +
    [
      [[...new Set([f.province, f.city].filter(Boolean))].join(' · '), 'pin'],
      [f.industry, 'building'],
      [f.role ? '建议联系 ' + f.role : '', 'profile'],
      [shared && f.updatedBy ? f.updatedBy + ' 更新于 ' + f.updatedAt : '', 'clock'],
    ]
      .filter((x) => x[0])
      .map(([t, k]) => '<span>' + ico(k, 16) + esc(t) + '</span>')
      .join('') +
    '</div>' +
    (stopped(f) && [0, 1, 2, 3].includes(step)
      ? '<div class="empty">这位客户已停止联系，话术、报价和提醒均已停用。<br>' +
        btn('step', '查看跟进记录', '', 'text', 'data-n="4"') +
        '</div>'
      : [overview, letters, drill, quote, follow][step](f, p)) +
    '</div>'
  if (step === 3 && $('amount')) calc()
}
function imagePath(id) {
  return typeof inlinePhotos === 'undefined' ? 'images/' + id + '.jpg' : inlinePhotos[id]
}
function photo(f) {
  return f.product === 'slider' && /商超|百货零售|电商自有|零售|食品/.test(f.industry) ? 'retail' : f.product
}
function overview(f, p) {
  return (
    '<div class="insight"><div class="facts"><div class="row"><h3>' +
    (f.demo ? '业务场景' : '企业业务') +
    '</h3>' +
    (f.kind ? '<span class="mark">' + esc(f.kind) + '</span>' : '') +
    '</div><p>' +
    esc(f.fact || '待核实具体产品和包装方式。') +
    '</p>' +
    (f.source ? link(f.source, f.sourceLabel || '查看资料') : '') +
    '<h3>推荐产品</h3><div class="productline">' +
    btn('product', esc(p.full) + ico('right', 15), '', 'chip', 'data-key="' + f.product + '"') +
    '<span>' +
    esc(
      f.why ||
        {
          zip: '先问装量、袋宽和封口方式',
          slider: '先确认滑块方向和实际开口宽度',
          opp: '先分清自粘袋和热封袋',
          liner: '先量桶内径、内高和外翻长度',
          freezer: '先确认储存温度和每袋装量',
        }[f.product],
    ) +
    '</span></div></div>' +
    '<button data-act="product" data-key="' +
    f.product +
    '" class="photo" aria-label="查看' +
    p.full +
    '"><img src="' +
    imagePath(photo(f)) +
    '" alt="' +
    p.full +
    '"></button></div>' +
    (!f.demo
      ? '<div class="channel"><b>' +
        esc(f.contactKind || '联系途径') +
        '</b><span>' +
        esc(f.channel || '先通过官网核实采购负责人') +
        '</span>' +
        link(f.contactUrl, '联系来源') +
        link(f.moreUrl, '合作入口') +
        (f.phone || f.email
          ? '<div class="direct">' +
            (f.phone ? btn('copyPhone', esc(f.phone), 'copy', 'chip', 'title="复制电话"') : '') +
            (f.email ? btn('copyEmail', esc(f.email), 'copy', 'chip', 'title="复制邮箱"') : '') +
            '</div>'
          : '') +
        '</div>'
      : '') +
    '<div class="question"><h3>' +
    ico('chat', 19) +
    '第一句怎么问</h3><p>' +
    esc(firstAsk(f)) +
    '</p>' +
    tiny('copyAsk', '复制问题', 'copy', 'plain') +
    '</div>' +
    '<div class="actions">' +
    (f.demo
      ? btn('import', '导入本机名单', 'folder', 'text')
      : '<span class="muted">采购意向以对方答复为准。</span>') +
    stepBtn(1, '准备沟通话术') +
    '</div>'
  )
}
function filters() {
  dialog(
    '筛选客户',
    '<form id="filters"><label>所在地区<select name="province">' +
      opts(
        [
          ['', '全部地区'],
          ...[
            ...new Set(
              pool()
                .map((f) => f.province)
                .filter(Boolean),
            ),
          ]
            .sort((a, b) => a.localeCompare(b, 'zh'))
            .map((x) => [x, x]),
        ],
        province,
      ) +
      '</select></label><label>产品<select name="prod"><option value="">全部产品</option>' +
      pOpts(prod) +
      '</select></label><label>跟进状态或分组<select name="filter">' +
      opts(
        [
          ['', '全部客户'],
          ['star', '重点客户'],
          ['due', '到期跟进'],
          ['procurement', '采购直联'],
          ['phone', '有电话'],
          ['mail', '有邮箱'],
          ['newly', '新增企业'],
          ['history', '往期采购'],
          ...stages.map((x) => [x, x]),
        ],
        filter,
      ) +
      '</select></label><div class="actions">' +
      btn('reset', '重置') +
      '<button class="primary">应用筛选</button></div></form>',
  )
}

const firstAsk = (f) => f.ask || '你们目前有单独采购' + products[f.product].full + '的需求吗？'
function drafts(f, p) {
  const start = '您好，我们是青岛世科包装，主要做' + p.full + '。',
    ask = firstAsk(f)
  return [
    start + '想请教一下，' + ask,
    start +
      '请问方便帮我转接一下负责这类采购的同事吗？\n\n接通后\n' +
      start +
      ask +
      '\n\n如果对方愿意继续聊\n' +
      p.follow +
      '我可以把产品资料发到哪个邮箱？',
    '关于' +
      p.full +
      '的供货咨询\n\n' +
      f.name +
      '的采购同事，您好！\n\n我们是青岛世科包装，生产' +
      p.full +
      '。' +
      ask +
      '\n\n如果近期有选样计划，我们可以按现用规格核对材质、尺寸与包装方式。请问方便告知新供应商需要提交哪些资料吗？\n\n谢谢！\n青岛世科包装',
    '您好，我是青岛世科包装的，想和您再确认一下' +
      p.full +
      '的需求。' +
      p.follow +
      '如果暂时没有计划，我就不再打扰了。',
  ]
}
const switchers = (v, n, a) =>
  '<div class="switchers">' +
  v
    .map((label, i) =>
      btn(a, label, '', n === i ? 'selected' : '', 'data-n="' + i + '" aria-pressed="' + (i === n) + '"'),
    )
    .join('') +
  '</div>'
function letters(f, p) {
  return (
    switchers(msg, format, 'format') +
    '<textarea id="draft" aria-label="编辑沟通话术" maxlength="8000">' +
    esc(f.drafts?.[format] ?? drafts(f, p)[format]) +
    '</textarea>' +
    '<p class="hint">' +
    [
      '通过对方同意的渠道联系，发出前补上你的姓名。',
      '先问采购归谁负责。对方明确拒绝时，登记停止联系。',
      '第一行是主题。核对收件人并补全署名后，再自行发送。',
      '仅在对方愿意继续沟通时使用。',
    ][format] +
    '</p><div class="actions">' +
    btn('restoreDraft', '还原话术', '', 'text') +
    btn('copyDraft', '复制话术', 'copy') +
    stepBtn(4, '记录跟进') +
    '</div>'
  )
}
function drill(f, p) {
  const samples = [
    ['直接询价', p.example, p.answer],
    [
      '要求寄样',
      '先给我们寄几个样品，合适再谈。',
      '可以先核对一下样袋要求吗？' + p.follow + '确认后，我再和您核对数量、收件信息、样品费和运费。',
    ],
    [
      '已有供应商',
      '现在有固定供应商，暂时没打算换。',
      '明白，谢谢您。后续如果需要备选样品，可以随时联系我。',
    ],
    [
      '拒绝联系',
      '不需要，请不要再打电话或发消息。',
      '停止推介，结束沟通。实际遇到此情况，请在跟进记录中选「停止联系」，选择后会取消提醒。',
    ],
  ]
  const s = samples[scene]
  return (
    switchers(
      samples.map((x) => x[0]),
      scene,
      'scene',
    ) +
    '<div class="dialogue"><h3>客户可能会说</h3><p>' +
    esc(s[1]) +
    '</p><h3>' +
    (scene === 3 ? '处理方式' : '可以这样回复') +
    '</h3><p>' +
    esc(s[2]) +
    '</p></div><p class="hint">以上为模拟对话，不改变客户状态。</p><div class="actions">' +
    (scene === 3 ? '' : btn('copyReply', '复制回复', 'copy')) +
    stepBtn(scene > 1 ? 4 : 3, scene > 1 ? '查看跟进记录' : '测算报价') +
    '</div>'
  )
}
function quote(f, p) {
  const q = f.quote || {}
  const number = (l, id, s, limit, pre = '') =>
    auto(
      l,
      id,
      q[id] || pre,
      'type="number" step="' + s + '" min="' + (pre ? 0 : s) + '" max="' + limit + '" required',
    )
  return (
    '<form id="quote"><div class="grid">' +
    auto('产品及规格', 'detail', q.detail || p.full, 'maxlength="240" required').replace(
      'id="detail"',
      'id="quoteDetail"',
    ) +
    '<label>单价口径<select id="tax" name="tax">' +
    opts(
      [
        ['', '请选择'],
        ['含税', '含税'],
        ['未税', '未税'],
      ],
      q.tax,
    ) +
    '</select></label>' +
    number('袋子数量（只）', 'qty', '1', 100000000) +
    number('人民币单价（元／只）', 'price', '0.0001', 10000) +
    number('另收运费（元）', 'freight', '0.01', 10000000, '0') +
    number('优惠（元）', 'discount', '0.01', 10000000, '0') +
    auto('收货地点', 'ship', q.ship, 'placeholder="省、市、区" maxlength="120"') +
    auto('交期与有效期', 'days', q.days, 'placeholder="请按实际情况填写" maxlength="120"') +
    '</div>' +
    '<div class="total between"><span>货款 ＋ 运费 － 优惠</span><strong id="amount"></strong></div>' +
    '<p class="hint">按所填单价计算，不另加税。复制前请核对规格、税费、地址、交期和有效期。</p><div class="actions">' +
    btn('copyQuote', '复制报价', 'copy') +
    stepBtn(4, '记录跟进') +
    '</div></form>'
  )
}
function calc() {
  const q = Object.fromEntries(new FormData($('quote')))
  let amount = null
  const valid = ['qty', 'price', 'freight', 'discount'].every(
    (k) =>
      $(k).validity.valid &&
      /^\d+(\.\d+)?$/.test(q[k]) &&
      (q[k].split('.')[1] || '').length <= ({ price: 4, qty: 0 }[k] ?? 2),
  )
  if (valid) {
    const c =
      Math.round((+q.qty * Math.round(+q.price * 10000)) / 100) +
      Math.round(+q.freight * 100) -
      Math.round(+q.discount * 100)
    if (c >= 0) amount = (c / 100).toFixed(2)
  }
  $('amount').textContent =
    amount !== null
      ? '¥ ' + Number(amount).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : valid
        ? '优惠超出合计'
        : '请核对数量和金额'
  return { q, amount }
}
function follow(f, p) {
  const items = ['确认由谁采购，是否接受新供应商', ...p.check, '单次用量、收货地、税费、交期和寄样安排']
  return (
    '<h3>待核对的资料</h3><div class="checks">' +
    items
      .map(
        (t, i) =>
          '<label><input type="checkbox" data-index="' +
          i +
          '" ' +
          (f.checks?.[i] ? 'checked' : '') +
          '>' +
          esc(t) +
          '</label>',
      )
      .join('') +
    '</div>' +
    '<form id="follow"><div class="grid"><label>当前状态<select id="stage" name="stage">' +
    opts(
      stages.map((x) => [x, x]),
      stage(f),
    ) +
    '</select></label>' +
    auto(
      '下次跟进日期',
      'date',
      f.date,
      'type="date" ' + (stopped(f) || stage(f) === '暂停跟进' ? 'disabled' : ''),
    ) +
    auto('联系人及联系方式', 'contact', f.contact, 'maxlength="300"') +
    auto(
      '下一步',
      'next',
      f.next,
      'maxlength="300" ' + (stopped(f) || stage(f) === '暂停跟进' ? 'disabled' : ''),
    ) +
    '</div><label>本次沟通记录<textarea name="note" id="note" maxlength="5000" placeholder="记录对方原话、已确认的规格和待办事项。">' +
    esc(f.note) +
    '</textarea></label><div class="actions"><span class="hint">状态和日期即时生效，保存可追加到历次记录。</span><button class="primary">' +
    ico('save') +
    '保存记录</button></div></form>' +
    (f.history?.length
      ? '<div class="history"><h3>历次记录</h3>' +
        f.history
          .map((x) => '<div><small>' + esc(x.when) + '</small><p>' + esc(x.text) + '</p></div>')
          .join('') +
        '</div>'
      : '')
  )
}
function agenda() {
  const fs = pool()
    .filter(planned)
    .sort((a, b) => a.date.localeCompare(b.date))
  return (
    '<div class="card section"><div class="between"><h2>跟进日程</h2>' +
    btn('nav', '返回客户名单', 'users', '', 'data-n="0"') +
    '</div>' +
    (fs.length
      ? fs
          .map(
            (f) =>
              '<button class="task" data-act="task" data-id="' +
              f.id +
              '"><span class="' +
              (due(f) ? 'due' : '') +
              '">' +
              f.date +
              ' ' +
              (due(f) ? (f.date === today() ? '今天' : '已到期') : '') +
              '</span><div><h3>' +
              esc(f.name) +
              '</h3><p>' +
              esc(f.next || '核对' + products[f.product].full + '需求') +
              '</p></div>' +
              status(f) +
              ico('right') +
              '</button>',
          )
          .join('')
      : '<div class="empty">' +
        ico('cal', 34) +
        '<h3>还没有安排跟进</h3>在客户的「跟进记录」中填写日期并保存，任务就会出现在这里。<br>' +
        stepBtn(4, '安排跟进') +
        '</div>') +
    '</div>'
  )
}
function catalog() {
  return (
    '<div class="between headingRow"><h2>五类包装产品</h2>' +
    link(shop, '查看中国制造网店铺') +
    '</div><div class="catalog">' +
    Object.entries(products)
      .map(
        ([k, p]) =>
          '<button class="card product" data-act="product" data-key="' +
          k +
          '"><img src="' +
          imagePath(k) +
          '" alt="' +
          p.full +
          '"><div><h3>' +
          p.full +
          '</h3><p>' +
          p.use +
          '</p><span class="text">选型要点 ' +
          ico('right', 15) +
          '</span></div></button>',
      )
      .join('') +
    '</div>'
  )
}
function showProduct(k) {
  const p = products[k]
  dialog(
    p.full,
    '<div class="productInfo"><img src="' +
      imagePath(k === current.product ? photo(current) : k) +
      '" alt="' +
      p.full +
      '"><p>' +
      p.use +
      '</p></div><h3>询价时先核对</h3><ol>' +
      p.check.map((t) => '<li>' + t + '</li>').join('') +
      '</ol><div class="hint">' +
      p.tip +
      '</div><div class="actions">' +
      link(shop + p.path, '店铺产品页') +
      btn('prospect', '找相关客户', 'search', 'primary', 'data-key="' + k + '"') +
      '</div>',
  )
}
let target = 'zip',
  area = '山东',
  sector = ''
function discover() {
  return (
    '<div class="card section"><div class="between"><h2>按产品找客户</h2>' +
    btn('new', '添加客户', 'plus', 'primary') +
    '</div><div class="grid three"><label>供应产品<select id="target">' +
    pOpts(target) +
    '</select></label>' +
    auto('省份或城市', 'area', area, 'maxlength="30" placeholder="全国"') +
    '<label>目标行业<select id="sector">' +
    opts(
      products[target].groups.map((x) => [x, x]),
      sector,
    ) +
    '</select></label></div><div id="sources">' +
    sources() +
    '</div></div>'
  )
}
function sources() {
  const p = products[target],
    k = sector || p.groups[0],
    place = area.trim(),
    tags = [
      [
        '查采购公告',
        [place, '"' + p.keyword + '"', '采购公告 询价'].join(' '),
        '先核对截止日期、材料和数量。往期项目可用来了解采购周期。',
      ],
      [
        '找供应商入口',
        [place, k, '供应商招募 采购 入驻 官网'].join(' '),
        '优先看企业官网上的采购中心和新供应商注册要求。',
      ],
      [
        '查生产企业',
        [place, k, '生产厂家 联系我们 包装'].join(' '),
        '核对工厂地址、商品包装和负责人，确认由谁采购。',
      ],
    ]
  return (
    '<div class="sources">' +
    tags
      .map(
        ([title, q, t], i) =>
          '<div><h3>' +
          title +
          '</h3><p>' +
          t +
          '</p><small>' +
          esc(q) +
          '</small><div class="row">' +
          link('https://www.baidu.com/s?wd=' + encodeURIComponent(q), '百度搜索') +
          btn('copyKey', '复制关键词', 'copy', 'text', 'data-val="' + esc(q) + '"') +
          '</div></div>',
      )
      .join('') +
    '</div><div class="channel"><b>公开采购平台</b>' +
    link('https://www.ccgp.gov.cn/', '中国政府采购网') +
    link('https://www.cebpubservice.com/', '中国招标投标公共服务平台') +
    link('https://cg.95306.cn/', '国铁采购平台') +
    '</div><p class="hint">点搜索后会把上面显示的关键词交给百度。核对企业官网后，点「添加客户」把企业和原网页记进名单。</p>'
  )
}
function edit(f) {
  editing = !!f
  const m = f || {}
  dialog(
    editing ? '编辑客户' : '添加客户',
    '<form id="edit">' +
      auto('企业名称', 'name', m.name, 'required maxlength="100"') +
      '<div class="grid">' +
      auto('省份', 'region', m.province ?? (tab === 1 ? area : ''), 'maxlength="30"') +
      auto('城市', 'city', m.city, 'maxlength="30"') +
      auto(
        '行业',
        'industry',
        m.industry ?? (tab === 1 ? sector || products[target].groups[0] : ''),
        'maxlength="60"',
      ) +
      '<label>推荐产品<select name="product">' +
      pOpts(m.product || (tab === 1 ? target : prod || 'zip')) +
      '</select></label></div>' +
      auto('建议联系的部门', 'role', m.role, 'maxlength="80"') +
      auto('联系途径', 'channel', m.channel, 'maxlength="260" placeholder="采购渠道或公司电话"') +
      '<div class="grid">' +
      auto('公司电话', 'phone', m.phone, 'maxlength="70"') +
      auto('公司邮箱', 'email', m.email, 'maxlength="150" type="email"') +
      '</div>' +
      auto('业务资料网址', 'source', m.source, 'type="url" maxlength="1500"') +
      auto('联系或采购网址', 'contactUrl', m.contactUrl, 'type="url" maxlength="1500"') +
      '<label>企业业务<textarea name="fact" maxlength="2000">' +
      esc(m.fact) +
      '</textarea></label><label>第一句怎么问<textarea name="ask" placeholder="留空时按产品生成" maxlength="1000">' +
      esc(m.ask) +
      '</textarea></label>' +
      (m.demo ? '<p class="hint">当前为示例。要记录真实企业，请单独添加客户。</p>' : '') +
      '<div class="actions">' +
      (editing && !m.demo ? btn('remove', '删除客户', '', 'danger') : '') +
      btn('close', '取消') +
      '<button class="primary">保存客户</button></div></form>',
  )
}
function dataDialog() {
  if (shared) return Team.menu()
  if (!offline) {
    dialog(
      '本机模式',
      '<p>本页可查看匿名示例或读取本机备份。修改只留在当前页面，关闭前请导出。要和同事协作，请返回团队登录。</p><div class="dataActions">' +
        btn('import', '导入名单', 'folder', 'primary') +
        btn('export', '导出备份', 'download') +
        btn('csv', '导出表格', 'download') +
        '</div><div class="actions">' +
        btn('demo', '切换至匿名示例') +
        btn('close', '完成', '', 'primary') +
        '</div>',
    )
    return
  }
  const n = real().length
  dialog(
    '本机数据',
    '<p>' +
      (n
        ? '当前名单有 ' + n + ' 家候选客户。'
        : '当前为匿名演练。选择「导入名单」打开中国版的本机客户文件，或直接添加客户。') +
      '</p><div class="dataActions">' +
      btn('import', '导入名单', 'folder', 'primary') +
      btn('export', '导出备份', 'download') +
      btn('csv', '导出表格', 'download') +
      '</div><p class="hint">备份文件包含名单、草稿、报价和跟进记录。表格只用于查看，恢复时请选择备份文件。</p><label class="inline"><input id="remember" type="checkbox" ' +
      (remember ? 'checked' : '') +
      '>在这台设备的当前浏览器自动保存</label><p class="hint">导入文件仅在浏览器内读取。自动保存的记录不会同步到其他设备。' +
      (offline ? '' : '同一域名下的其他页面也能读取浏览器存档。') +
      '关闭自动保存会移除浏览器内的旧存档，当前页面的记录仍可导出。共用电脑请关闭自动保存，清理浏览器数据前请导出备份。</p><div class="actions">' +
      (n ? btn('demo', '切换至匿名示例') : '') +
      (offline ? btn('factory', '恢复首轮名单') : '') +
      btn('close', '完成', '', 'primary') +
      '</div>',
  )
}
function help() {
  if (shared) return Team.help()
  dialog(
    '第一次使用',
    '<ol><li>公开页从匿名示例开始。点「本机数据」导入中国版名单，或在「寻找客户」中搜索企业并添加。</li><li>点客户名称查看业务和联系途径。星标表示重点客户，点顶部数字可筛选名单。</li><li>在「沟通话术」改好文字后手动复制。演练内容不计入客户记录，网页不会发消息。</li><li>「报价测算」使用人民币，单价最多四位小数。手动发出报价后，到「跟进记录」更新状态和日期。</li><li>在「跟进计划」查看到期任务。对方要求停止联系时，请把状态设为「停止联系」。</li></ol><p>名单中的企业是待核实的潜在客户。建议联系的部门要通过官网或总机确认。</p><div class="actions">' +
      btn('data', '本机数据', 'folder') +
      btn('close', '知道了', '', 'primary') +
      '</div>',
  )
}

let pending
function replaceSet(obj, title) {
  try {
    const fresh = validate(obj)
    pending = obj
    dialog(
      title,
      '<p>将打开 ' +
        fresh.length +
        ' 条记录，第一条是「' +
        esc(fresh[0].name) +
        '」。</p><p>当前名单和编辑内容将被替换。' +
        (remember ? '本机自动保存的内容也会一起更新。' : '') +
        '请先备份需要保留的记录。</p><div class="actions">' +
        btn('export', '导出当前备份') +
        btn('close', '取消') +
        btn('replace', '确认切换', '', 'primary') +
        '</div>',
    )
  } catch (e) {
    toast(e.message)
  }
}
const sampleSet = () => ({ type: modeKey, leads: demos })
function download(text, name, type) {
  const a = document.createElement('a'),
    tmp = URL.createObjectURL(new Blob([text], { type }))
  a.download = name
  a.href = tmp
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(tmp), 60000)
}
function csv() {
  const rows = [
    [
      '企业名称',
      '省份',
      '城市',
      '行业',
      '产品',
      '客户分组',
      '重点',
      '业务',
      '第一句',
      '建议联系',
      '联系途径',
      '公司电话',
      '公司邮箱',
      '渠道类别',
      '联系网址',
      '资料来源',
      '状态',
      '联系人',
      '下次跟进',
      '下一步',
      '最近一次记录',
    ],
    ...pool().map((f) => [
      f.name,
      f.province,
      f.city,
      f.industry,
      products[f.product].full,
      f.demo ? '匿名示例' : f.kind,
      f.star ? '是' : '否',
      f.fact,
      firstAsk(f),
      f.role,
      f.channel,
      f.phone,
      f.email,
      f.contactKind,
      f.contactUrl,
      f.source,
      stage(f),
      f.contact,
      f.date,
      f.next,
      f.history?.[0]?.text,
    ]),
  ]
  download(
    '\uFEFF' +
      rows
        .map((row) =>
          row
            .map(
              (v) =>
                '"' +
                String(v ?? '')
                  .replace(/^\s*[=+@\-＝＋－＠]/, (x) => "'" + x)
                  .replace(/"/g, '""') +
                '"',
            )
            .join(','),
        )
        .join('\r\n'),
    '中国市场客户-' + today() + '.csv',
    'text/csv;charset=utf-8',
  )
}
async function copy(t) {
  if (!t?.trim()) return toast('请先填写内容。')
  try {
    await navigator.clipboard.writeText(t)
    toast('已复制，请自行核对后使用。')
  } catch {
    dialog(
      '复制文字',
      '<textarea id="clipboard" readonly>' + esc(t) + '</textarea><p>文字已选中，请手动复制。</p>',
    )
    $('clipboard').select()
  }
}
function refresh() {
  if (tab === 0 && !scope().includes(current) && scope().length) activate(scope()[0])
  render()
}
function openPage(i) {
  tab = i
  render()
  window.scrollTo(0, 0)
}
function goFirm(f, at = 0) {
  activate(f)
  step = at
  tab = 0
  render()
  if (innerWidth < 850 || $('detail').getBoundingClientRect().top < 0) $('detail').scrollIntoView()
}
function removeOne() {
  if (shared && list.length <= 1) return toast('最后一家客户请保留，可改为暂停跟进。')
  list = list.filter((x) => x !== current)
  if (!list.length) loadSet(sampleSet())
  else {
    activate(pool()[0])
    resetFilters()
    step = 0
  }
  closeDialog()
  persist()
  render()
}
function saveCustomer(form) {
  const vals = Object.fromEntries(new FormData(form))
  for (const k in vals) vals[k] = vals[k].trim()
  if (!vals.name) return toast('请填写企业名称。')
  if (
    list.some(
      (x) => (!editing || current !== x) && x.name.replace(/\s/g, '') === vals.name.replace(/\s/g, ''),
    )
  )
    return toast('这家企业已在名单中。')
  for (const k of ['source', 'contactUrl'])
    if (vals[k] && !url(vals[k])) return toast('请填写以 https:// 或 http:// 开头的网址。')
  vals.province = vals.region
  delete vals.region
  if (!editing) {
    if (real().length >= 2000) return toast('本名单已达 2000 家，请先分批备份。')
    if (!real().length) {
      if (dirty && !confirm('添加第一家真实企业后，将退出示例名单。已修改的示例可先导出备份。继续添加吗？'))
        return
      list = []
    }
    activate({ id: 'c' + crypto.randomUUID(), rank: String(9999999999999 - Date.now()) })
    list.unshift(current)
  } else {
    if (current.product !== vals.product) {
      if (
        !confirm('更换产品后，原产品的话术、核对项目和报价将存入历次记录，新产品从空白报价开始。要更换吗？')
      )
        return
      const old = products[current.product],
        q = current.quote || {}
      const text = [
        '原产品 ' + old.full + '（' + stage(current) + '）',
        firstAsk(current),
        current.why,
        ...(current.drafts || []),
        ...['已确认采购方式', ...old.check, '已核对用量和交运'].filter((_, i) => current.checks?.[i]),
        q.detail,
        q.qty && '数量 ' + q.qty + ' 只',
        q.price && '单价 ' + q.price + ' 元 ' + (q.tax || ''),
        q.freight && '运费 ' + q.freight + ' 元',
        q.discount && '优惠 ' + q.discount + ' 元',
        q.ship,
        q.days,
        current.next,
        current.note,
      ]
        .filter(Boolean)
        .join('\n')
      ;(current.history ??= []).unshift({ when: today(), text })
      if (vals.ask === current.ask) vals.ask = ''
      if (!stopped(current) && stage(current) !== '暂停跟进' && stage(current) !== '待联系')
        current.stage = '已联系'
      Object.assign(current, { checks: [], drafts: [], quote: {}, next: '', note: '', why: '' })
      delete current.color
      delete current.icon
    }
    if (current.source !== vals.source) {
      current.sourceLabel = ''
      current.kind = ''
    }
  }
  if (
    editing &&
    (current.phone !== vals.phone || current.email !== vals.email || current.channel !== vals.channel)
  )
    current.contactKind = ''
  Object.assign(current, vals)
  closeDialog()
  resetFilters()
  const ok = persist()
  goFirm(current)
  if (ok && !shared) toast(remember ? '客户资料已保存。' : '客户已更新，请在关闭前导出备份。')
}
function saveFollow(form) {
  const v = Object.fromEntries(new FormData(form))
  if (['暂停跟进', '停止联系'].includes(v.stage)) {
    v.date = ''
    v.next = ''
  }
  const text = [v.stage, v.note.trim(), v.date ? '下次跟进 ' + v.date : '', v.next].filter(Boolean).join('\n')
  Object.assign(current, v, {
    note: '',
    history: [
      {
        when: new Date().toLocaleString('zh-CN', { hour12: false }) + (shared ? ' · ' + Team.member() : ''),
        text,
      },
      ...(current.history || []),
    ],
  })
  const ok = persist()
  resetFilters()
  render()
  if (ok && !shared) toast(remember ? '记录已保存。' : '记录已添加，请在关闭前导出备份。')
}
document.addEventListener('submit', (e) => {
  e.preventDefault()
  const form = e.target
  if (form.id === 'filters') {
    const v = Object.fromEntries(new FormData(form))
    province = v.province
    prod = v.prod
    filter = v.filter
    closeDialog()
    refresh()
  } else if (form.id === 'edit') saveCustomer(form)
  else if (form.id === 'follow') saveFollow(form)
})
document.addEventListener('input', (e) => {
  const el = e.target
  if (el.id === 'query') {
    query = el.value.trim()
    if (!scope().includes(current) && scope().length) activate(scope()[0])
    results()
    detail()
  } else if (el.id === 'draft') {
    ;(current.drafts ??= [])[format] = el.value
    persist()
  } else if (el.form?.id === 'quote') {
    current.quote = calc().q
    persist()
  } else if (el.id === 'area') {
    area = el.value
    $('sources').innerHTML = sources()
  } else if (['note', 'contact', 'date', 'next'].includes(el.id)) {
    current[el.name] = el.value
    persist()
    if (el.id === 'date') hero()
  }
})
document.addEventListener('change', async (e) => {
  const el = e.target
  if (el.id === 'file') {
    if (shared) return
    const file = el.files[0]
    el.value = ''
    if (!file) return
    if (file.size > 15e6 && !confirm('文件超过 15 MB，请确认这是本系统生成的备份。继续读取吗？')) return
    try {
      replaceSet(JSON.parse((await file.text()).replace(/^\uFEFF/, '')), '导入名单')
    } catch {
      toast('文件读取失败，请选择中国版 JSON 备份。')
    }
  } else if (el.id === 'remember') {
    try {
      if (el.checked) {
        const existing = localStorage.getItem(key)
        if (existing && (JSON.parse(existing).rev || '') !== rev) {
          el.checked = false
          return toast('其他页面保存过记录，请先导出本页备份并刷新。')
        }
        remember = true
        conflicting = false
        localStorage.removeItem(key + '-manual')
        persist()
        el.checked = remember
      } else {
        if (
          localStorage.getItem(key) &&
          !confirm('关闭自动保存会清除这份浏览器存档。当前页面的内容仍可导出。要继续吗？')
        ) {
          el.checked = true
          return
        }
        if ((JSON.parse(localStorage.getItem(key) || '{}').rev || '') === rev) localStorage.removeItem(key)
        rev = ''
        remember = false
        dirty = true
        localStorage.setItem(key + '-manual', '1')
      }
      privacy()
    } catch {
      el.checked = false
      remember = false
      privacy()
      toast('浏览器限制了自动保存，请导出备份。')
    }
  } else if (el.id === 'stage') {
    const off = ['停止联系', '暂停跟进'].includes(el.value)
    current.stage = el.value
    $('date').disabled = off
    $('next').disabled = off
    if (off) {
      current.date = $('date').value = ''
      current.next = $('next').value = ''
    }
    persist()
    hero()
    document.querySelector('.title .status').outerHTML = status(current)
  } else if (el.dataset.index !== undefined) {
    ;(current.checks ??= [])[+el.dataset.index] = el.checked
    persist()
  } else if (el.id === 'target') {
    target = el.value
    sector = ''
    render()
  } else if (el.id === 'sector') {
    sector = el.value
    $('sources').innerHTML = sources()
  }
})
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]')
  if (!b) return
  if (!$('desk').contains(b) && !$('modal').contains(b)) return
  const d = b.dataset,
    n = +d.n,
    f = current,
    p = products[f.product]
  if (shared && ['import', 'replace', 'demo', 'factory'].includes(d.act)) return
  switch (d.act) {
    case 'copyPhone':
      return copy(f.phone)
    case 'copyEmail':
      return copy(f.email)
    case 'nav':
      return openPage(n)
    case 'help':
      return help()
    case 'close':
      return closeDialog()
    case 'data':
      return dataDialog()
    case 'csv':
      return csv()
    case 'import':
      return $('file').click()
    case 'export':
      download(JSON.stringify(pack(), null, 2), '中国市场备份-' + today() + '.json', 'application/json')
      if (!shared) dirty = false
      return
    case 'demo':
      return replaceSet(sampleSet(), '切换名单')
    case 'factory':
      return replaceSet(seed, '恢复首轮名单')
    case 'replace':
      loadSet(pending)
      pending = null
      closeDialog()
      persist()
      return openPage(0)
    case 'metric':
      resetFilters()
      filter = ['', 'star', '待联系', 'due'][n]
      tab = step = 0
      refresh()
      return
    case 'filters':
      return filters()
    case 'reset':
      closeDialog()
      resetFilters()
      return render()
    case 'new':
      return edit(null)
    case 'edit':
      return edit(f)
    case 'remove':
      return dialog(
        '删除客户',
        '<p>确认删除「' +
          esc(f.name) +
          '」及其草稿、报价和全部跟进记录？</p><div class="actions">' +
          btn('close', '取消') +
          btn('confirmRemove', '确认删除', '', 'danger') +
          '</div>',
      )
    case 'confirmRemove':
      return removeOne()
    case 'product':
      return showProduct(d.key)
    case 'prospect':
      target = d.key
      sector = ''
      closeDialog()
      return openPage(1)
    case 'copyKey':
      return copy(d.val)
    case 'star':
      f.star = !f.star
      persist()
      return refresh()
    case 'firm':
      return goFirm(list.find((x) => x.id === d.id))
    case 'task':
      resetFilters()
      return goFirm(
        list.find((x) => x.id === d.id),
        4,
      )
    case 'step':
      if (tab !== 0) {
        resetFilters()
        return goFirm(current, n)
      }
      return toStep(n)
    case 'copyAsk':
      return copy(firstAsk(f))
    case 'format':
      format = n
      return detail()
    case 'copyDraft':
      return copy($('draft').value)
    case 'restoreDraft':
      ;(f.drafts ??= [])[format] = null
      persist()
      return detail()
    case 'scene':
      scene = n
      return detail()
    case 'copyReply':
      return copy(document.querySelector('.dialogue p:last-child').textContent)
    case 'copyQuote': {
      const { amount, q } = calc()
      if (
        amount === null ||
        !$('quote').reportValidity() ||
        ![q.detail, q.tax, q.days, q.ship].every((x) => x.trim())
      )
        return toast('请补全规格、金额、税费、收货地点、交期与有效期。')
      return copy(
        f.name +
          '，您好！\n' +
          q.detail +
          '\n' +
          q.qty +
          ' 只 × ' +
          q.price +
          ' 元／只（' +
          q.tax +
          '）\n另收运费 ' +
          q.freight +
          ' 元，优惠 ' +
          q.discount +
          ' 元，合计人民币 ' +
          amount +
          ' 元。\n收货地点为' +
          q.ship +
          '。\n' +
          q.days,
      )
    }
  }
})
window.addEventListener('beforeunload', (e) => {
  if (dirty && !remember) {
    e.preventDefault()
    e.returnValue = ''
  }
})
$('help').innerHTML = ico('help') + '<span>使用指南</span>'
$('help').setAttribute('aria-label', '使用指南')
$('data').innerHTML = ico('folder') + '本机数据' + ico('down', 14)
try {
  const saved = offline ? JSON.parse(localStorage.getItem(key) || 'null') : null
  if (saved) {
    loadSet(saved)
    remember = true
    rev = saved.rev || ''
  } else {
    if (offline && localStorage.getItem(key + '-manual')) remember = false
    loadSet(seed || sampleSet())
  }
} catch {
  remember = false
  loadSet(seed || sampleSet())
  toast('未能读取浏览器存档，请在本机数据中导入备份。')
}
render()
