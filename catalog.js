'use strict'
const shop = 'https://sealtechpacking.en.made-in-china.com/'
const baseRoller = {
  icon: 'roller',
  color: 'blue',
  check: [
    '轮体外径、筒长、允许偏差和负载要求',
    '轴径、衬套、注油孔以及轴的固定方式',
    '是否带支架、支架内距、底板尺寸和安装图',
  ],
  groups: ['滚装箱制造', '备件经销', '箱体维修'],
  example: 'Can you quote 100 rear ground rollers, 6½ by 8 inches, with brackets?',
  answer:
    'Could you confirm whether 8 inches is the tube length or the overall width? Please also send the axle diameter, a bracket drawing and your delivery location so we can check the fit and quote 100 assemblies.',
}
const products = {
  roller: {
    ...baseRoller,
    title: '按图核对',
    full: '滚装箱钢制地滚轮',
    en: 'Roll-off container ground roller',
    path: 'product/uatUfCzGsvpF/China-Industrial-Dumpster-Roll-off-Container-Handling-Wheel-Ground-Roller-Ground-Rollers-for-Dumpster-Container-8heavy-Duty-Roll-off-Dumpster-Container-Ground-Roller.html',
    use: '滚装箱在装卸时靠箱底滚轮接触地面。先确定客户要裸轮、带轴滚轮，还是带焊接支架的整套组件。',
    tip: '前导向轮与后接地滚轮的安装位置不同。客户给出英寸规格时，请同时索取图纸并核对尺寸顺序。',
  },
  roller140: {
    ...baseRoller,
    title: '外径 140 mm',
    full: 'GLZ01 · 外径 140 mm',
    en: 'GLZ01 ground roller, 140 mm OD',
    color: 'cyan',
    path: 'product/UYCRONmVHQro/China-200X140mm-2-Ton-Heavy-Duty-Steel-Dumpster-Roller-for-Roll-off-Waste-Containers.html',
    use: '店铺参数表列出筒长 190 毫米，重量 10.5 千克。客户提到 140 毫米时，先确认指的是外径。',
    tip: '商品标题标有 200 × 140 毫米，参数表的筒长为 190 毫米。请工厂按图确认长度和测量位置再报价。',
  },
  roller165: {
    ...baseRoller,
    title: '外径 165 mm',
    full: 'GLZ02 · 外径 165 mm',
    en: 'GLZ02 ground roller, 165 mm OD',
    color: 'green',
    path: 'product/LUNpfbRPRJrz/China-200X165mm-4-Ton-Heavy-Duty-Steel-Roll-off-Container-Wheel-for-Garbage-Dumpsters.html',
    use: '店铺参数表列出筒长 200 毫米，重量 10 千克。美国常见的 6½ × 8 英寸折合 165.1 × 203.2 毫米。',
    tip: '8 英寸比 200 毫米长 3.2 毫米。请核对轮面宽、两侧间隙和轴径，确认客户允许的偏差。',
  },
}
const demos = [
  {
    id: 'sample1',
    demo: true,
    product: 'roller',
    name: '美国滚装箱制造商（示例）',
    province: '美国',
    industry: '滚装箱制造',
    fact: '箱体后部安装带注油嘴的钢制滚轮。先确认采购部门是否外购整套组件。',
    role: '采购部',
    ask: '贵司的滚装箱后轮是自制还是外购？',
    askEn: 'Do you make your rear ground rollers in-house or buy them as complete assemblies?',
  },
  {
    id: 'sample2',
    demo: true,
    product: 'roller165',
    name: '英国零件经销商（示例）',
    province: '英国',
    industry: '箱体零件销售',
    fact: '销售箱体配件，正在核对替换件的尺寸。',
    role: '配件部',
    ask: '方便提供现用滚轮的外径、筒长和轴径吗？',
    askEn: 'Could you share the outside diameter, tube length and axle diameter of the roller you stock?',
  },
  {
    id: 'sample3',
    demo: true,
    product: 'roller140',
    name: '法国箱体维修厂（示例）',
    province: '法国',
    industry: '箱体维修',
    fact: '维修钩臂箱，需要先核对支架。',
    role: '维修部',
    ask: '维修时一般只换滚轮还是连支架一起换？',
    askEn: 'When you replace a rear roller, do you normally reuse the bracket?',
  },
]
const europe =
  '英国 爱尔兰 荷兰 比利时 德国 法国 瑞士 意大利 西班牙 葡萄牙 挪威 瑞典 丹麦 芬兰 冰岛 奥地利 波兰 罗马尼亚 立陶宛 拉脱维亚 爱沙尼亚 匈牙利 捷克 斯洛伐克 希腊 卢森堡 斯洛文尼亚 克罗地亚 塞尔维亚 乌克兰 保加利亚 俄罗斯 马耳他 安道尔 阿尔巴尼亚 白俄罗斯 黑山 北马其顿 波黑 摩尔多瓦 摩纳哥 列支敦士登 梵蒂冈 圣马力诺 塞浦路斯'.split(
    ' ',
  )
const markets = {
  美国: ['USA', 'roll-off container', '"ground rollers"', 'parts', 'repair'],
  加拿大: ['Canada', 'roll-off bin', '"ground rollers"', 'parts', 'repair'],
  英国: ['site:.uk', 'hooklift container', '"rear rollers"', 'spares', 'refurbishment'],
  法国: ['site:.fr', 'benne amovible', '"rouleaux arrière"', 'pièces détachées', 'réparation'],
  德国: ['site:.de', 'Abrollcontainer', 'Stahlrollen', 'Ersatzteile', 'Reparatur'],
  荷兰: ['site:.nl', 'haakarmcontainer', 'looprollen', 'onderdelen', 'reparatie'],
  意大利: ['site:.it', 'cassoni scarrabili', 'rulli posteriori', 'ricambi', 'riparazione'],
  西班牙: ['site:.es', 'contenedor multilift', 'rodillos traseros', 'recambios', 'reparación'],
  波兰: ['site:.pl', 'kontener hakowy', 'rolki jezdne', 'części', 'naprawa'],
  瑞典: ['site:.se', 'lastväxlarflak', 'bakrullar', 'reservdelar', 'reparation'],
  爱尔兰: ['site:.ie', 'hooklift container', 'rollers', 'spare parts', 'repair'],
  比利时: ['site:.be', 'conteneur amovible', 'rouleaux', 'pièces', 'réparation'],
  奥地利: ['site:.at', 'Abrollcontainer', 'Rollen', 'Ersatzteile', 'Reparatur'],
  瑞士: ['site:.ch', 'Abrollcontainer', 'Stahlrollen', 'Ersatzteile', 'Reparatur'],
  芬兰: ['site:.fi', 'vaihtolava', 'takarullat', 'varaosat', 'korjaus'],
}
const countries = [
  ...new Set([
    ...Object.keys(markets),
    ...europe,
    ...'澳大利亚 新西兰 墨西哥 巴西 阿根廷 智利 哥伦比亚 秘鲁 乌拉圭 厄瓜多尔 巴拿马 巴拉圭 哥斯达黎加 南非 埃及 肯尼亚 摩洛哥 尼日利亚 突尼斯 阿尔及利亚 加纳 坦桑尼亚 以色列 土耳其 阿联酋 沙特阿拉伯 卡塔尔 阿曼 科威特 印度 印度尼西亚 日本 韩国 马来西亚 越南 新加坡 菲律宾 泰国 巴基斯坦 哈萨克斯坦 乌兹别克斯坦'.split(
      ' ',
    ),
  ]),
]
const isOverseas = (s) =>
  !!s &&
  !/(中国|中國|大陆|大陸|内地|香港|澳门|澳門|台湾|臺灣|china|^cn$|^prc$|hong\s*kong|maca[ou]|taiwan)/i.test(
    s.trim(),
  )
