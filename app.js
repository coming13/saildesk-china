'use strict'
const $ = (id) => document.getElementById(id)
const esc = (x) =>
  String(x ?? '').replace(
    /[<>"'&]/g,
    (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[k],
  )
function recordId() {
  if (crypto.randomUUID) return crypto.randomUUID()
  const b = crypto.getRandomValues(new Uint8Array(16))
  b[6] = (b[6] & 15) | 64
  b[8] = (b[8] & 63) | 128
  return Array.from(
    b,
    (v, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + v.toString(16).padStart(2, '0'),
  ).join('')
}
const paths = {
  roller:
    'M6 4h12c2 0 4 3.6 4 8s-2 8-4 8H6c-2.2 0-4-3.6-4-8s1.8-8 4-8Zm0 0c2.2 0 4 3.6 4 8s-1.8 8-4 8M6 10v4M10 8h9',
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
  saved: 'M6 3H18V21L12 17L6 21Z',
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
const msg = ['首次邮件', '电话沟通', '索要图纸', '再次跟进']
const seed = JSON.parse($('seed').textContent)
const offline = location.protocol === 'file:' && !!seed
let shared = false
const key = offline ? 'saildesk-roller-file-v1' : 'saildesk-roller-web-v1'
const modeKey = 'roller-leads-v1'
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
    const next = recordId()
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
    throw Error('文件格式不符，请选择海外滚轮名单或备份。')
  }
  if (obj?.type !== modeKey || !Array.isArray(obj.leads) || !obj.leads.length || obj.leads.length > 2000)
    bad()
  const ids = new Set()
  return obj.leads.map((row) => {
    if (
      !row ||
      !Object.prototype.hasOwnProperty.call(products, row.product) ||
      typeof row.product !== 'string'
    )
      bad()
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
      'askEn',
      'state',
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
      'signal',
      'signalReason',
      'tradeKind',
      'tradeNote',
      'tradeBills',
      'tradeUrl',
      'checkedOn',
      'needType',
      'needDate',
      'needUntil',
      'needExcerpt',
      'needPosition',
      'needSource',
      'needLabel',
      'needFact',
      'needCaveat',
      'orderUrl',
      'orderLabel',
      'additionalUrl',
      'additionalLabel',
      'response',
      'replyText',
      'replyDate',
      'replyEnd',
    ]) {
      if (row[k] != null && (typeof row[k] !== 'string' || row[k].length > 12000)) bad()
      r[k] = row[k] || ''
    }
    if (
      !isOverseas(r.province) ||
      !countries.includes(r.province) ||
      !r.name.trim() ||
      !/^[a-zA-Z0-9_-]{1,60}$/.test(r.id) ||
      ids.has(r.id)
    )
      bad()
    ids.add(r.id)
    if ((r.stage && !stages.includes(r.stage)) || (r.date && !/^\d{4}-\d\d-\d\d$/.test(r.date))) bad()
    for (const k of ['source', 'contactUrl', 'needSource', 'orderUrl', 'additionalUrl', 'tradeUrl'])
      if (r[k] && !url(r[k])) bad()
    if (Object.prototype.hasOwnProperty.call(paths, row.icon) && typeof row.icon === 'string')
      r.icon = row.icon
    if (['blue', 'green', 'orange', 'cyan', 'violet'].includes(row.color)) r.color = row.color
    r.checks = Array.from({ length: 5 }, (_, i) => row.checks?.[i] === true)
    r.drafts = [...msg, '其他语言'].map((_, i) =>
      typeof row.drafts?.[i] === 'string' ? row.drafts[i] : null,
    )
    for (const [k, keys] of [
      ['quote', ['qty', 'price', 'freight', 'discount', 'tax', 'ship', 'days', 'detail', 'currency']],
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
function rating(f) {
  const type = demand(f)
  if (f.demo || stopped(f) || stage(f) === '暂停跟进' || type === 'declined') return 0
  if (type === 'live') return 2
  const confirmed = f.response === 'plan' && f.replyText?.trim() && f.replyDate && f.replyDate <= today()
  if (confirmed && ageDays(f.replyDate) <= 180) return 2
  if (f.signal === 'weak') return 0
  if (f.signal === 'import' && type === 'past' && ageDays(f.needDate) <= 365) return 2
  if (
    f.signal === 'pastActive' &&
    type === 'past' &&
    f.additionalUrl &&
    hasChinaSupply(f) &&
    ageDays(f.checkedOn) <= 365
  )
    return 2
  if (
    f.signal === 'repair' &&
    ['maintenance', 'contract'].includes(type) &&
    f.needSource &&
    f.needExcerpt &&
    ageDays(f.checkedOn) <= 365
  )
    return 2
  if (
    f.signal === 'supply' &&
    type === 'stock' &&
    f.needSource &&
    f.needExcerpt &&
    f.orderUrl &&
    ageDays(f.checkedOn) <= 365
  )
    return 2
  return f.kind === '明确滚轮' || f.signal === 'fit' || f.needSource || confirmed || type === 'expired'
    ? 1
    : 0
}
function ageDays(d) {
  const n = (Date.parse(today()) - Date.parse(d)) / 86400000
  return n >= 0 ? n : Infinity
}
function ratingWhy(f) {
  const n = rating(f)
  if (stopped(f) || stage(f) === '暂停跟进') return '联系已暂停。'
  if (demand(f) === 'declined') return '已收到暂不采购的答复。'
  if (demand(f) === 'live') return '客户明确询购滚轮，仍在报价期内。'
  if (n === 2 && f.response === 'plan' && ageDays(f.replyDate) <= 180)
    return '近半年对方确认有采购计划，报价时间待定。'
  if (n < 2 && ['import', 'repair', 'pastActive', 'supply'].includes(f.signal))
    return '请重新核对到货、换轮或备货情况。'
  if (f.signalReason) return f.signalReason
  if (!n) return '现有业务资料没有明确说明是否使用目标滚轮。'
  if (f.needSource) return '有相关项目记录，需向对方确认滚轮由谁采购。'
  if (f.kind !== '明确滚轮') return '请核对下一次采购时间。'
  return '业务涉及目标滚轮，尚未查到近期外购或补货记录。'
}
function stars(f) {
  const n = rating(f)
  return n
    ? '<span class="rating" role="img" aria-label="' +
        n +
        '颗星" title="' +
        esc(ratingWhy(f)) +
        '">' +
        ico('star', 17).repeat(n) +
        '</span>'
    : ''
}
const gradeFilters = {
  two: '两星 · 优先联系',
  one: '一星 · 业务相关',
  zero: '未标星',
  reachable: '两星 · 有电话或邮箱',
  recorded: '两星 · 有提单或维修项目',
  china: '中国供货记录',
  chinaTop: '中国供货 · 两星有联系方式',
}
const byGrade = { two: 2, one: 1, zero: 0 }
const tradeLabels = {
  cnPort: '提单列明中国装运或中国原产',
  cnSupplier: '中国发货企业 · 装货港待核',
  other: '印度供货',
}
function hasChinaSupply(f) {
  return ['cnPort', 'cnSupplier'].includes(f.tradeKind) && !!(f.needSource && f.tradeBills && f.tradeUrl)
}
function matchesPriority(f, k) {
  if (k === 'reachable') return rating(f) === 2 && !!(f.phone || f.email)
  if (k === 'recorded') return rating(f) === 2 && ['past', 'contract'].includes(f.needType) && !!f.needSource
  if (k === 'contract') return demand(f) === 'contract'
  if (k === 'china') return hasChinaSupply(f)
  if (k === 'chinaTop') return hasChinaSupply(f) && rating(f) === 2 && !!(f.phone || f.email)
  if (k === 'live') return demand(f) === 'live'
  return rating(f) === byGrade[k]
}
function shipment(f) {
  if (!f.tradeBills || !Object.hasOwn(tradeLabels, f.tradeKind)) return ''
  return (
    '<div class="shipment"><div class="row"><b>' +
    esc(tradeLabels[f.tradeKind]) +
    '</b>' +
    link(f.tradeUrl, f.tradeKind === 'cnSupplier' ? '核对发货企业' : '核对提单') +
    '</div><p>' +
    esc(f.tradeNote) +
    '</p><p class="bills">提单号　' +
    esc(f.tradeBills) +
    '</p></div>'
  )
}
function ratingGuide() {
  return (
    '<details class="ratingGuide"><summary>星级怎么算</summary>' +
    '<p><b>★★ 优先联系</b>　先看近半年确认的采购计划、仍能报价的询价和近一年的滚轮到货记录。较早的提单要能对上现用产品，还要有多次进货、近期同类配件进口或后续供箱项目。</p>' +
    '<p>维修商须有具体换轮项目，或明确承接该类箱体的滚轮更换、安装。备件商须明确为接地轮备货，并能核对型号、批量供货或安装安排。这些资料每年需重新核对。外购时间和数量还要向对方确认。</p>' +
    '<p><b>★ 业务相关</b>　仅列出产品、库存余数、一般维修或整箱配置。单有采购邮箱不加星。资料不足、用途不符或对方拒绝时不标星。</p>' +
    '<p>“中国供货”包括中国装运、原产国为中国或发货企业在中国的提单。收货方可能是代理。星级决定联系顺序。“正在询价”另看报价期限。团队在跟进记录里登记答复后，星级随之更新。</p>' +
    '<div class="demandLinks">' +
    link(
      'https://experts.illinois.edu/en/publications/identifying-key-customers-for-novel-industrial-products/',
      '工业品复购研究',
    ) +
    link('https://www.sciencedirect.com/science/article/pii/S092552731930101X', '备件与维修研究') +
    link(
      'https://www.marathonequipment.com/wp-content/uploads/2021/12/2021-marathon-warranty-policy-6-1-2021.pdf#page=13',
      '滚轮更换工时表',
    ) +
    '</div></details>'
  )
}

const demandNames = {
  contract: '换轮项目',
  stock: '备件库存',
  supplier: '可申请供货',
  live: '正在询价',
  plan: '有采购计划',
  past: '曾进口滚轮',
  package: '整箱配套',
  maintenance: '换轮服务',
  unknown: '待核实',
  declined: '暂无需求',
  expired: '询价已过期',
}
function demand(f) {
  if (f.demo) return 'unknown'
  if (f.response === 'no') return 'declined'
  if (f.response === 'plan' && f.replyDate && f.replyText?.trim() && ageDays(f.replyDate) <= 180)
    return 'plan'
  if (
    f.response === 'yes' &&
    f.replyText?.trim() &&
    f.replyDate &&
    f.replyDate <= today() &&
    f.replyEnd &&
    f.replyEnd >= f.replyDate
  ) {
    return f.replyEnd >= today() ? 'live' : 'expired'
  }
  if (
    f.needType === 'open' &&
    f.needSource &&
    f.needExcerpt &&
    f.needDate &&
    f.needUntil &&
    f.needDate <= today()
  ) {
    return f.needUntil >= today() ? 'live' : 'expired'
  }
  return f.needSource &&
    ['supplier', 'past', 'package', 'maintenance', 'stock', 'contract'].includes(f.needType)
    ? f.needType
    : 'unknown'
}
function demandCard(f) {
  if (f.demo) return ''
  const type = demand(f),
    documented = f.needFact && f.needSource
  const manual = !!f.response
  const hint = {
    unknown:
      f.kind === '明确滚轮'
        ? '官网列过滚轮。还需问清是否外购、下次用量和采购时间。'
        : '仅有业务资料。先问是否使用这种滚轮、谁负责采购。',
    plan: '客户已确认采购计划，尚未约定报价期限。',
    past: '有滚轮到货记录，尚未确认下一批采购。',
    package: '项目涉及整箱配套，尚未确认单独外购滚轮。',
    supplier: '可登记供应商资料，当前未见具体采购批次。',
    contract: '项目列有滚轮维修或更换，下一批采购安排待确认。',
    stock: '库存数量会变化，补货安排需向采购部确认。',
    maintenance: '需要核对谁负责备件和下一次更换时间。',
    live: '请核对询价原文、图纸和报价截止时间。',
    expired: '已过报价期限，需重新确认采购计划。',
    declined: '对方已表示暂无需求。',
  }[type]
  const ttl = manual ? (f.response === 'yes' ? f.replyEnd : '') : f.needUntil
  return (
    '<section class="demand ' +
    type +
    '"><div class="row"><h3>采购需求</h3>' +
    stars(f) +
    '<b>' +
    demandNames[type] +
    '</b>' +
    (ttl ? '<span>报价截止 ' + esc(ttl) + '</span>' : '') +
    '</div><p class="verdict">' +
    esc(ratingWhy(f)) +
    '</p>' +
    (documented && !manual ? '<p>' + esc(hint) + '</p>' : '') +
    (manual ? '<p>客户答复　' + esc([f.replyDate, f.replyText].filter(Boolean).join(' · ')) + '</p>' : '') +
    shipment(f) +
    (documented
      ? '<p class="finding">' +
        esc(f.needFact) +
        '</p><div class="sourceQuote"><strong>' +
        esc(f.needDate || '原文') +
        '</strong>　' +
        esc(f.needExcerpt) +
        '</div>' +
        '<div class="demandLinks">' +
        link(f.needSource, f.needLabel || '查看原文') +
        link(f.orderUrl, f.orderLabel || '查看合同') +
        link(f.additionalUrl, f.additionalLabel || '补充资料') +
        '</div>' +
        '<div class="where">' +
        esc(f.needPosition) +
        '</div><div class="where">' +
        esc(f.needCaveat) +
        '</div>'
      : '<div class="demandLinks">' +
        link(f.source, f.sourceLabel || '查看业务原文') +
        (f.contactKind === '采购渠道' ? '<span>采购联系方式仅供核实。</span>' : '') +
        '</div>') +
    ratingGuide() +
    '</section>'
  )
}
function demandForm(f) {
  return f.demo
    ? ''
    : '<details class="recordNeed" ' +
        (f.response ? 'open' : '') +
        '><summary>记录采购答复 · ' +
        demandNames[demand(f)] +
        '</summary>' +
        '<p class="hint">对方明确询购滚轮时，记录原话、规格或数量和报价期限。过期后自动移出“正在询价”。</p>' +
        '<div class="grid"><label>客户答复<select name="response" id="response">' +
        opts(
          [
            ['', '尚未确认'],
            ['plan', '确认有计划，期限待定'],
            ['yes', '明确询购滚轮，有报价期限'],
            ['no', '暂无需求'],
          ],
          f.response,
        ) +
        '</select></label>' +
        auto('收到答复', 'replyDate', f.replyDate, 'type="date" max="' + today() + '"') +
        auto('报价截止', 'replyEnd', f.replyEnd, 'type="date"') +
        auto(
          '原话、规格或数量及来源',
          'replyText',
          f.replyText,
          'maxlength="800" placeholder="如邮件、电话及对方原话"',
        ) +
        '</div></details>'
}

const pool = () => (real().length ? real() : list)
const scope = () =>
  pool()
    .filter(
      (f) =>
        (!query ||
          [
            f.name,
            f.province,
            f.city,
            f.state,
            f.askEn,
            f.why,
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
            f.needFact,
            f.tradeNote,
            f.tradeBills,
            hasChinaSupply(f) ? '中国供货' : '',
            f.needPosition,
            f.needExcerpt,
            f.replyText,
            demandNames[demand(f)],
          ]
            .join(' ')
            .toLowerCase()
            .includes(query.toLowerCase())) &&
        (!prod || prod === f.product) &&
        (!province ||
          province === f.province ||
          (province === '欧洲' && europe.includes(f.province)) ||
          (province === '北美' && ['美国', '加拿大', '墨西哥'].includes(f.province))) &&
        (!filter ||
          (Object.hasOwn(gradeFilters, filter)
            ? matchesPriority(f, filter)
            : Object.hasOwn(demandNames, filter)
              ? demand(f) === filter
              : filter === 'phone'
                ? !!f.phone
                : filter === 'mail'
                  ? !!f.email
                  : filter === 'explicit'
                    ? f.kind === '明确滚轮'
                    : filter === 'newly'
                      ? f.id.startsWith('c')
                      : filter === 'star'
                        ? f.star
                        : filter === 'due'
                          ? due(f)
                          : filter === 'buy'
                            ? f.contactKind === '采购渠道'
                            : filter === stage(f))),
    )
    .sort((a, b) => rating(b) - rating(a) || Number(demand(b) === 'live') - Number(demand(a) === 'live'))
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
  $('pageTitle').textContent = ['海外滚轮获客工作台', '寻找新客户', '滚轮产品手册', '跟进计划'][tab]
  const p = pool(),
    counts = [
      p.length,
      p.filter((f) => f.star).length,
      p.filter((f) => stage(f) === '待联系').length,
      p.filter(due).length,
    ]
  $('stats').innerHTML = ['候选客户', '已收藏', '待联系', '到期跟进']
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
      '" placeholder="搜索企业、地区或提单号"></label>' +
      tiny('filters', '筛选客户', 'filter', filter || province || prod ? 'selected' : '') +
      '</div><div id="regions" aria-label="按地区筛选"></div><div id="results"></div></aside><article id="detail" class="card"></article></div>'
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
  $('regions').innerHTML = [
    ['', '全部'],
    ['美国', '美国'],
    ['欧洲', '欧洲'],
    ['加拿大', '加拿大'],
  ]
    .filter(([v]) => !v || v === '欧洲' || pool().some((f) => f.province === v))
    .map(([v, t]) =>
      btn(
        'region',
        t,
        '',
        province === v && (v || !filter) ? 'selected' : 'plain',
        'data-value="' + v + '" aria-pressed="' + (province === v) + '"',
      ),
    )
    .join('')
  if (pool().some((f) => f.contactKind === '采购渠道'))
    $('regions').innerHTML += btn(
      'buyers',
      '采购渠道',
      '',
      filter === 'buy' ? 'selected' : 'plain',
      'aria-pressed="' + (filter === 'buy') + '"',
    )
  if (real().length)
    $('regions').innerHTML +=
      '<div class="purchases" aria-label="按采购需求筛选">' +
      ['two', 'one', 'zero', 'live', 'china', 'chinaTop', 'contract']
        .map((k) =>
          btn(
            'demand',
            {
              two: '★★',
              one: '★',
              zero: '未标星',
              live: '正在询价',
              contract: '换轮项目',
              china: '中国供货',
              chinaTop: '中国供货 · ★★ 可联系',
            }[k] +
              ' ' +
              pool().filter((f) => matchesPriority(f, k)).length,
            '',
            filter === k ? 'selected' : 'plain',
            'title="' +
              (gradeFilters[k] || demandNames[k]) +
              '" data-value="' +
              k +
              '" aria-pressed="' +
              (filter === k) +
              '"',
          ),
        )
        .join('') +
      '</div>'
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
                ...gradeFilters,
                ...demandNames,
                due: '到期跟进',
                star: '已收藏',
                buy: '采购渠道',
                phone: '有电话',
                mail: '有邮箱',
                explicit: '官网列出滚轮',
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
              esc([f.province, f.industry].filter(Boolean).join(' · ') || products[f.product].title) +
              '</small>' +
              (f.demo
                ? ''
                : stars(f) +
                  '<span class="needTag ' +
                  demand(f) +
                  '">' +
                  (demand(f) === 'past' && hasChinaSupply(f)
                    ? '中国供货 · ' + (f.needDate || '').slice(0, 4)
                    : demandNames[demand(f)]) +
                  '</span>') +
              '</span>' +
              (f.star
                ? '<span class="bookmarked" title="已收藏">' + ico('saved', 16) + '</span>'
                : due(f)
                  ? ico('clock', 16)
                  : ico('right', 16)) +
              '</button>',
          )
          .join('')
      : '<div class="empty">' +
        (filter === 'live' ? '还没有确认且未过期的滚轮询价。可先查看两星客户。' : '没有符合条件的客户。') +
        '<br>' +
        btn('reset', '清除筛选', '', 'text') +
        '</div>') +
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
    tiny('star', f.star ? '取消收藏' : '收藏客户', 'saved', 'plain ' + (f.star ? 'bookmarked' : '')) +
    tiny('edit', '编辑客户', 'edit', 'plain') +
    '</div></div>' +
    '<div class="meta">' +
    [
      [[...new Set([f.province, f.state, f.city].filter(Boolean))].join(' · '), 'pin'],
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
  return f.product
}
function contactBlock(f) {
  return !f.demo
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
    : ''
}
function overview(f, p) {
  return (
    demandCard(f) +
    (f.tradeKind ? contactBlock(f) : '') +
    '<div class="insight"><div class="facts"><div class="row"><h3>' +
    (f.demo ? '业务场景' : f.needFact === f.fact ? '产品核对' : '企业业务') +
    '</h3>' +
    (f.kind ? '<span class="mark">' + esc(f.kind === '明确滚轮' ? '官网列出滚轮' : f.kind) + '</span>' : '') +
    '</div><p>' +
    (f.fact === f.needFact
      ? esc(f.industry)
      : esc(f.fact || '先确认采购的是后接地滚轮、前导向轮还是整套支架。')) +
    '</p>' +
    (f.source && (f.needSource || f.demo) && f.source !== f.needSource
      ? link(f.source, f.sourceLabel || '查看资料')
      : '') +
    '<h3>先核对规格</h3><div class="productline">' +
    btn('product', esc(p.full) + ico('right', 15), '', 'chip', 'data-key="' + f.product + '"') +
    '<span>' +
    esc(f.why || '请索取图纸并核对外径、筒长、轴径和支架内距。') +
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
    (!f.tradeKind ? contactBlock(f) : '') +
    '<div class="question"><h3>' +
    ico('chat', 19) +
    '第一句怎么问</h3><p class="translation">' +
    esc(f.ask || '贵司向外采购后接地滚轮吗？') +
    '</p><p lang="en">' +
    esc(firstAsk(f)) +
    '</p>' +
    tiny('copyAsk', '复制英文问题', 'copy', 'plain') +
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
          ['欧洲', '欧洲'],
          ['北美', '北美'],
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
          ['star', '已收藏'],
          ['due', '到期跟进'],
          ...Object.entries(gradeFilters),
          ...Object.entries(demandNames),
          ['explicit', '官网列出滚轮'],
          ['phone', '有电话'],
          ['mail', '有邮箱'],
          ['newly', '新增企业'],
          ['buy', '采购渠道'],
          ...stages.map((x) => [x, x]),
        ],
        filter,
      ) +
      '</select></label><div class="actions">' +
      btn('reset', '重置') +
      '<button class="primary">应用筛选</button></div></form>',
  )
}

const firstAsk = (f) =>
  f.askEn || 'Do you source rear ground rollers for roll-off containers from outside suppliers?'
function localLetter(f) {
  const company = 'Qingdao Sealtech Packaging Materials Co., Ltd.'
  const letters = {
    意大利: [
      '意大利语',
      'Rulli posteriori per cassoni scarrabili',
      'Buongiorno,',
      'acquistate da fornitori esterni i rulli posteriori in acciaio per cassoni scarrabili? A Qingdao produciamo rulli con diametro esterno di 140 e 165 mm e valutiamo anche misure su disegno.',
      'Potreste indicarci il diametro, la lunghezza del rullo, il diametro del perno e la quantità per ordine?',
      'Cordiali saluti,',
    ],
    法国: [
      '法语',
      'Rouleaux arrière pour bennes amovibles',
      'Bonjour,',
      'Achetez-vous vos rouleaux arrière en acier pour bennes amovibles auprès de fournisseurs extérieurs ? Nous fabriquons à Qingdao des rouleaux de 140 et 165 mm de diamètre extérieur et pouvons étudier votre plan pour d’autres dimensions.',
      'Pourriez-vous nous préciser le diamètre, la longueur du rouleau, le diamètre de l’axe et la quantité par commande ?',
      'Cordialement,',
    ],
    德国: [
      '德语',
      'Stahlrollen für Abrollcontainer',
      'Guten Tag,',
      'beziehen Sie die hinteren Laufrollen für Ihre Abrollcontainer von externen Lieferanten? Wir fertigen in Qingdao Stahlrollen mit 140 und 165 mm Außendurchmesser. Weitere Abmessungen prüfen wir gern anhand Ihrer Zeichnung.',
      'Könnten Sie uns bitte den Außendurchmesser, die Rollenlänge, den Achsdurchmesser und die übliche Bestellmenge nennen?',
      'Mit freundlichen Grüßen',
    ],
    荷兰: [
      '荷兰语',
      'Achterrollen voor afzetcontainers',
      'Goedendag,',
      'Koopt u stalen achterrollen voor afzetcontainers bij externe leveranciers? Wij maken in Qingdao rollen met een buitendiameter van 140 en 165 mm. Andere afmetingen beoordelen wij graag aan de hand van uw tekening.',
      'Kunt u de buitendiameter, de lengte van de rol, de asdiameter en het aantal per bestelling doorgeven?',
      'Met vriendelijke groet,',
    ],
    西班牙: [
      '西班牙语',
      'Rodillos traseros para contenedores de gancho',
      'Buenos días,',
      '¿Compran a proveedores externos los rodillos traseros de acero para contenedores de gancho? En Qingdao fabricamos rodillos de 140 y 165 mm de diámetro exterior. También podemos estudiar otras medidas a partir de un plano.',
      '¿Podrían indicarnos el diámetro exterior, la longitud del rodillo, el diámetro del eje y la cantidad por pedido?',
      'Un saludo,',
    ],
  }
  const data = letters[f.province === '奥地利' ? '德国' : f.province]
  if (!data) return null
  const [label, subject, greet, first, second, close] = data
  return { label, text: [subject, greet, first, second, close + '\n' + company].join('\n\n') }
}

function drafts(f, p) {
  const opening = firstAsk(f)
  const name = f.demo ? 'Hello,' : 'Hello ' + f.name + ' team,'
  const part = ['美国', '加拿大'].includes(f.province) ? 'roll-off containers' : 'hooklift containers'
  const signature = '\n\nBest regards,\nQingdao Sealtech Packaging Materials Co., Ltd.'
  return [
    'Ground rollers for your ' +
      part +
      '\n\n' +
      name +
      '\n\n' +
      opening +
      '\n\nWe manufacture steel ground rollers in Qingdao, including 140 mm and 165 mm outside diameters. We can also review a drawing for a custom size. Would you be the right person to discuss sourcing these parts?' +
      signature,
    'Hello, I’m calling from Qingdao Sealtech about steel ground rollers for ' +
      part +
      '. Could you put me through to the person who buys these parts?\n\n' +
      opening,
    'Drawing request for rear ground rollers\n\n' +
      name +
      '\n\nCould you share a drawing or a photo with the outside diameter, tube length, axle diameter and inside bracket width marked? Please let me know whether you need the roller alone or the complete assembly, the quantity per order and the destination. We’ll check the dimensions before quoting.' +
      signature,
    'Following up on ground rollers\n\n' +
      name +
      '\n\nWould a drawing of our roller assembly help you check the fit? If you have an upcoming build or repair, we can review a part number or drawing for that job. If this is not relevant, please let me know and I’ll close the enquiry.' +
      signature,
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
  if (format === 4 && !localLetter(f)) format = 0
  return (
    switchers(localLetter(f) ? [...msg, localLetter(f).label + '邮件'] : msg, format, 'format') +
    (f.phone || f.email
      ? '<div class="row contactsInDraft">' +
        (f.email ? btn('copyEmail', esc(f.email), 'copy', 'chip', 'title="复制邮箱"') : '') +
        (f.phone ? btn('copyPhone', esc(f.phone), 'copy', 'chip', 'title="复制电话"') : '') +
        link(f.contactUrl, '核对收件人') +
        '</div>'
      : '') +
    '<textarea id="draft" aria-label="编辑沟通话术" maxlength="8000">' +
    esc(f.drafts?.[format] ?? (format === 4 ? localLetter(f)?.text : drafts(f, p)[format])) +
    '</textarea>' +
    '<p class="hint">' +
    [
      '第一行是主题。发出前核对收件人、图纸和署名。',
      '先问采购归谁负责。对方明确拒绝时，登记停止联系。',
      '请对方在图上标明外径、筒长、轴径和支架内距。',
      '仅在对方愿意继续沟通时使用。',
      '第一行是主题。发出前核对称呼、采购部门和署名。',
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
      'Can you send two samples before we place an order?',
      'Could you send the current drawing and delivery postcode? We’ll check the axle and bracket dimensions, then confirm the sample cost, freight and lead time.',
    ],
    [
      '已有供应商',
      'We already have a source for these rollers.',
      'Thank you for letting me know. Would it be useful to keep a drawing on file in case you need a second source for repairs?',
    ],
    [
      '拒绝联系',
      'Please remove us from your contact list.',
      '停止推介，在跟进记录中选「停止联系」。系统会取消提醒并关闭话术和报价。',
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
    auto(
      '产品及规格',
      'detail',
      q.detail || '',
      'placeholder="' + p.en + ', drawing no." maxlength="240" required',
    ).replace('id="detail"', 'id="quoteDetail"') +
    '<label>币种<select id="currency" name="currency">' +
    opts(
      [
        ['USD', 'USD 美元'],
        ['EUR', 'EUR 欧元'],
        ['GBP', 'GBP 英镑'],
        ['CAD', 'CAD 加元'],
      ],
      q.currency ||
        { 美国: 'USD', 加拿大: 'CAD', 英国: 'GBP' }[f.province] ||
        (europe.includes(f.province) ? 'EUR' : 'USD'),
    ) +
    '</select></label>' +
    number('滚轮数量（件）', 'qty', '1', 1000000) +
    number('单价（每件）', 'price', '0.0001', 100000) +
    number('另收运费', 'freight', '0.01', 10000000, '0') +
    number('优惠金额', 'discount', '0.01', 10000000, '0') +
    '<label>贸易术语<select id="tax" name="tax" required>' +
    opts([['', '请选择'], ...['EXW', 'FCA', 'FOB', 'CFR', 'CIF', 'DAP', 'DDP'].map((x) => [x, x])], q.tax) +
    '</select></label>' +
    auto('指定地点或港口', 'ship', q.ship, 'placeholder="例如 Qingdao Port" maxlength="120" required') +
    auto(
      '交期与报价有效期（英文）',
      'days',
      q.days,
      'placeholder="请按实际情况填写" maxlength="180" required',
    ) +
    '</div>' +
    '<div class="total between"><span>货款 ＋ 运费 － 优惠</span><strong id="amount"></strong></div>' +
    '<p class="hint">币种只改变标记，不换算汇率。单价已含运费时，另收运费填 0。按双方确认的图号、交货地点及贸易术语填写。</p><div class="actions">' +
    btn('copyQuote', '复制英文报价', 'copy') +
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
      ? q.currency +
        ' ' +
        Number(amount).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : valid
        ? '优惠超出合计'
        : '请核对数量和金额'
  return { q, amount }
}
function follow(f, p) {
  const items = ['确认由谁采购，是否接受新供应商', ...p.check, '每批数量、交货地点、贸易术语、交期和寄样安排']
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
    '<form id="follow">' +
    demandForm(f) +
    '<div class="grid"><label>当前状态<select id="stage" name="stage">' +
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
    '<div class="between headingRow"><h2>钢制地滚轮与支架</h2>' +
    link(shop, '查看世科包装店铺') +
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
    '</div><div class="card section converter"><h2>英寸换算</h2><p class="hint">按外径和筒长的顺序填写。6½ 英寸可输入 6.5。</p><div class="grid">' +
    auto('轮体外径（英寸）', 'odIn', '6.5', 'type="number" step="any" min="0.001" max="200"') +
    auto('滚筒长度（英寸）', 'lenIn', '8', 'type="number" step="any" min="0.001" max="200"') +
    '</div><output id="mm" aria-live="polite">' +
    metricDims(6.5, 8) +
    '</output><p class="hint">1 英寸等于 25.4 毫米。对照店铺参数表后，还要核对轴径、衬套和支架。标称 8 × 10 英寸的产品请先让工厂核图。</p></div>'
  )
}
function metricDims(od, len) {
  if (![od, len].every((v) => Number.isFinite(v) && v >= 0.001 && v <= 200)) return '请填写有效的外径和筒长。'
  const a = od * 25.4,
    b = len * 25.4
  const mm = (n) => Number(n.toFixed(3))
  const near = Math.abs(a - 140) <= Math.abs(a - 165) ? ['GLZ01', 140, 190] : ['GLZ02', 165, 200]
  const diff = (v) => (v > 0 ? '+' + mm(v) : String(mm(v)))
  return (
    '外径 ' +
    mm(a) +
    ' mm × 筒长 ' +
    mm(b) +
    ' mm。与 ' +
    near[0] +
    ' 相比，外径差 ' +
    diff(a - near[1]) +
    ' mm，筒长差 ' +
    diff(b - near[2]) +
    ' mm。'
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
let target = 'roller',
  area = '美国',
  sector = ''
function discover() {
  return (
    '<div class="card section"><div class="between"><h2>查找海外滚轮客户</h2>' +
    btn('new', '添加客户', 'plus', 'primary') +
    '</div><div class="grid three"><label>核对产品<select id="target">' +
    pOpts(target) +
    '</select></label><label>目标国家<select id="area">' +
    opts(
      Object.keys(markets).map((x) => [x, x]),
      area,
    ) +
    '</select></label><label>企业类型<select id="sector">' +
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
  const [place, box, wheel, parts, repair] = markets[area]
  const part = target === 'roller140' ? '140 mm' : target === 'roller165' ? '165 mm' : ''
  const purpose = [box, parts, repair][Math.max(0, products[target].groups.indexOf(sector))]
  const base = [...new Set([place, box, wheel, purpose])].join(' ')
  const tags = [
    ['查滚轮规格', base + ' ' + part, '优先看规格表或零件图。确认接地滚轮的位置、轮宽和轴径。'],
    [
      '找采购部门',
      [
        place,
        box,
        purpose === box ? '' : purpose,
        '("purchasing" OR "procurement" OR "supplier registration")',
      ].join(' '),
      '在公司官网找采购邮箱、采购分机或新供应商登记页。',
    ],
    [
      '找备件和维修业务',
      [place, box, wheel, parts, repair].join(' '),
      '查询是否单独提供后滚轮、更换支架或承接箱体维修。',
    ],
  ]
  return (
    '<div class="sources">' +
    tags
      .map(([title, query, t]) => {
        const q = query.trim() + ' -site:cn -site:alibaba.com -site:made-in-china.com -site:1688.com'
        return (
          '<div><h3>' +
          title +
          '</h3><p>' +
          t +
          '</p><small>' +
          esc(query) +
          '</small><div class="row">' +
          link('https://www.google.com/search?q=' + encodeURIComponent(q), 'Google') +
          link('https://www.bing.com/search?q=' + encodeURIComponent(q), 'Bing') +
          btn('copyKey', '复制关键词', 'copy', 'text', 'data-val="' + esc(q) + '"') +
          '</div></div>'
        )
      })
      .join('') +
    '</div><div class="channel"><b>公开采购公告</b>' +
    link('https://sam.gov/content/opportunities', '美国联邦采购') +
    link('https://ted.europa.eu/en/', '欧盟招标公告') +
    link('https://www.find-tender.service.gov.uk/Search', '英国招标公告') +
    '</div><p class="hint">搜索只使用上面的产品和地区关键词。核实企业所在地与官网联系方式后，再添加客户。公告请核对采购范围、报名条件和截止日期。</p>'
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
      '<label>国家或地区<select id="region" name="region" required>' +
      opts(
        [['', '请选择'], ...countries.map((x) => [x, x])],
        m.province || (tab === 1 ? area : countries.includes(province) ? province : ''),
      ) +
      '</select></label>' +
      auto('城市', 'city', m.city, 'maxlength="100"') +
      auto('州或地区', 'state', m.state, 'maxlength="80"') +
      auto(
        '行业',
        'industry',
        m.industry ?? (tab === 1 ? sector || products[target].groups[0] : ''),
        'maxlength="60"',
      ) +
      '<label>先核对规格<select name="product">' +
      pOpts(m.product || (tab === 1 ? target : prod || 'roller')) +
      '</select></label></div>' +
      auto('建议联系的部门', 'role', m.role, 'maxlength="80"') +
      '<label>渠道类别<select name="contactKind">' +
      opts(
        [['', '尚未分类'], ...['公司联络', '采购渠道', '销售咨询', '维修咨询'].map((x) => [x, x])],
        m.contactKind,
      ) +
      '</select></label>' +
      auto('联系途径', 'channel', m.channel, 'maxlength="260" placeholder="采购渠道或公司电话"') +
      '<div class="grid">' +
      auto('公司电话', 'phone', m.phone, 'maxlength="70"') +
      auto('公司邮箱', 'email', m.email, 'maxlength="150" type="email"') +
      '</div>' +
      auto('业务资料网址', 'source', m.source, 'type="url" maxlength="1500"') +
      auto('联系或采购网址', 'contactUrl', m.contactUrl, 'type="url" maxlength="1500"') +
      '<label>业务分组<select name="kind">' +
      opts(
        [
          ['', '尚未分类'],
          ['明确滚轮', '官网列出滚轮'],
          ['箱体制造', '箱体制造'],
          ['箱体维修', '箱体维修'],
          ['项目资料', '项目资料'],
          ['进口记录', '进口记录'],
        ],
        m.kind,
      ) +
      '</select></label>' +
      '<label>企业业务<textarea name="fact" maxlength="2000">' +
      esc(m.fact) +
      '</textarea></label><label>第一句怎么问<textarea name="ask" placeholder="填写中文问题" maxlength="1000">' +
      esc(m.ask) +
      '</textarea></label><label>英文开场问题<textarea name="askEn" placeholder="留空时使用通用问题" maxlength="1500">' +
      esc(m.askEn) +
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
        : '当前为匿名演练。选择「导入名单」打开海外滚轮的本机客户文件，或直接添加客户。') +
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
    '<ol><li>当前为本机演练。请返回登录页，输入密码后查看团队名单。</li><li>点客户名称查看业务和联系途径。两星优先联系，一星业务相关。书签表示手动收藏。</li><li>在「沟通话术」改好文字后手动复制。演练内容不计入客户记录，网页不会发消息。</li><li>「报价测算」可选美元、欧元、英镑和加元，单价最多四位小数。手动发出报价后，到「跟进记录」更新状态和日期。</li><li>在「跟进计划」查看到期任务。对方要求停止联系时，请把状态设为「停止联系」。</li></ol><p>名单中的企业是待核实的潜在客户。建议联系的部门要通过官网或总机确认。</p><div class="actions">' +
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
      '国家或地区',
      '州或地区',
      '城市',
      '行业',
      '产品',
      '联系星级',
      '星级理由',
      '滚轮采购需求',
      '供货地区判断',
      '提单号',
      '发货说明',
      '供货来源',
      '项目或进口记录',
      '原文日期',
      '原文短摘',
      '查找位置',
      '原文链接',
      '相关合同',
      '补充资料',
      '尚需确认',
      '答复日期',
      '客户答复',
      '报价截止',
      '客户分组',
      '收藏',
      '业务',
      '开场问题',
      '英文问题',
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
      f.state,
      f.city,
      f.industry,
      products[f.product].full,
      '★'.repeat(rating(f)),
      ratingWhy(f),
      demandNames[demand(f)],
      Object.hasOwn(tradeLabels, f.tradeKind) ? tradeLabels[f.tradeKind] : '',
      f.tradeBills,
      f.tradeNote,
      f.tradeUrl,
      f.needFact,
      f.needDate,
      f.needExcerpt,
      f.needPosition,
      f.needSource,
      f.orderUrl,
      f.additionalUrl,
      f.needCaveat,
      f.replyDate,
      f.replyText,
      f.response === 'yes' ? f.replyEnd : f.needUntil,
      f.demo ? '匿名示例' : f.kind,
      f.star ? '是' : '否',
      f.fact,
      f.ask,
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
    '海外滚轮客户-' + today() + '.csv',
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
      (x) =>
        (!editing || current !== x) &&
        x.name.replace(/\s/g, '').toLowerCase() === vals.name.replace(/\s/g, '').toLowerCase(),
    )
  )
    return toast('这家企业已在名单中。')
  for (const k of ['source', 'contactUrl'])
    if (vals[k] && !url(vals[k])) return toast('请填写以 https:// 或 http:// 开头的网址。')
  if (!isOverseas(vals.region) || !countries.includes(vals.region))
    return toast('请从名单中选择海外国家或地区。')
  vals.province = vals.region
  delete vals.region
  if (editing && current.name !== vals.name && (current.needSource || current.response))
    return toast('这条记录已关联采购原文或答复。新公司请单独添加。')
  if (!editing) {
    if (real().length >= 2000) return toast('本名单已达 2000 家，请先分批备份。')
    if (!real().length) {
      if (dirty && !confirm('添加第一家真实企业后，将退出示例名单。已修改的示例可先导出备份。继续添加吗？'))
        return
      list = []
    }
    activate({ id: 'c' + recordId(), rank: String(9999999999999 - Date.now()) })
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
        q.qty && '数量 ' + q.qty + ' 件',
        q.price && '单价 ' + q.price + ' ' + (q.currency || '') + ' ' + (q.tax || ''),
        q.freight && '运费 ' + q.freight + ' ' + (q.currency || ''),
        q.discount && '优惠 ' + q.discount + ' ' + (q.currency || ''),
        q.ship,
        q.days,
        current.next,
        current.note,
      ]
        .filter(Boolean)
        .join('\n')
      ;(current.history || (current.history = [])).unshift({ when: today(), text })
      if (vals.ask === current.ask) vals.ask = ''
      if (!stopped(current) && stage(current) !== '暂停跟进' && stage(current) !== '待联系')
        current.stage = '已联系'
      Object.assign(current, { checks: [], drafts: [], quote: {}, next: '', note: '', why: '' })
      delete current.color
      delete current.icon
    }
    if (current.province !== vals.province && current.drafts) current.drafts[4] = null
    if (current.source !== vals.source) {
      current.sourceLabel = ''
    }
  }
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
  if (v.response && (!v.replyText.trim() || !v.replyDate || v.replyDate > today()))
    return toast('请填写答复日期和客户原话，再保存。')
  if (v.response === 'yes' && (!v.replyEnd || v.replyEnd < v.replyDate))
    return toast('请核对报价截止日期。没有明确期限时，请选“确认有计划，期限待定”。')
  if (v.response !== 'yes') v.replyEnd = ''
  if (!v.response) {
    v.replyDate = ''
    v.replyText = ''
  }
  const text = [
    v.stage,
    v.note.trim(),
    v.response
      ? [
          v.response === 'yes' ? '询购滚轮' : v.response === 'plan' ? '确认有采购计划' : '暂无需求',
          v.replyDate,
          v.replyText,
          v.replyEnd && '报价截止 ' + v.replyEnd,
        ]
          .filter(Boolean)
          .join(' · ')
      : '',
    v.date ? '下次跟进 ' + v.date : '',
    v.next,
  ]
    .filter(Boolean)
    .join('\n')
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
  if (['odIn', 'lenIn'].includes(el.id)) {
    $('mm').textContent = metricDims(+$('odIn').value, +$('lenIn').value)
    return
  }
  if (el.id === 'query') {
    query = el.value.trim()
    if (!scope().includes(current) && scope().length) activate(scope()[0])
    results()
    detail()
  } else if (el.id === 'draft') {
    ;(current.drafts || (current.drafts = []))[format] = el.value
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
      toast('文件读取失败，请选择海外滚轮 JSON 备份。')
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
    ;(current.checks || (current.checks = []))[+el.dataset.index] = el.checked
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
      download(JSON.stringify(pack(), null, 2), '海外滚轮备份-' + today() + '.json', 'application/json')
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
    case 'demand': {
      const was = filter === d.value
      resetFilters()
      filter = was ? '' : d.value
      step = 0
      refresh()
      return
    }
    case 'buyers': {
      const was = filter === 'buy'
      resetFilters()
      if (!was) filter = 'buy'
      step = 0
      refresh()
      return
    }
    case 'region':
      if (!d.value) resetFilters()
      else if (filter === 'buy') filter = ''
      province = d.value
      step = 0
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
      ;(f.drafts || (f.drafts = []))[format] = null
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
        return toast('请补全规格、金额、贸易术语、交货地点、交期与有效期。')
      return copy(
        [
          'Quotation for ' + f.name,
          q.detail,
          q.qty + ' pcs × ' + q.currency + ' ' + q.price + ' per piece',
          'Additional freight ' + q.currency + ' ' + q.freight,
          'Discount ' + q.currency + ' ' + q.discount,
          'Total ' + q.currency + ' ' + amount,
          q.tax + ' ' + q.ship + ' (Incoterms 2020)',
          q.days,
          'Qingdao Sealtech Packaging Materials Co., Ltd.',
        ].join('\n'),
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
