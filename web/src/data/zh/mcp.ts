import type { McpContent } from '@/data/mcp-types'

export const mcp: McpContent = {
  labels: {
    eyebrow: 'Fleet MCP',
    description:
      'Fleet MCP 将您的站点连接到团队已在使用的 AI 助手。用日常语言提问，Fleet 用实时数据回答。',
    connected: '已连接 Fleet',
    repair: {
      nav: ['设备成本', '站点表现', '本月计划维护'],
      columns: ['设备', '站点', '维修次数', '支出', '建议'],
      replace: '更换',
      repair: '维修',
      phoneRepairs: '最近 12 个月维修费用',
      phoneQuote: '更换报价',
      progressNote: '维修费用已达更换成本的 {percent}%',
      recommendation: '建议：更换',
    },
    due: {
      columns: ['站点', '待办事项', '期限', '如果延误'],
      days: {
        thu: '周四到期',
        fri: '周五到期',
        sat: '周六到期',
      },
    },
  },
  pages: {
    overview: [
      {
        kind: 'kpi',
        title: '看清维护在每个站点的真实成本',
        question: '按当前出租率，计划维护在整个资产组合收入中占多大比例？',
        source: 'Fleet · 租赁、收入和计划维护 · 14 个站点',
        answer: '14 个站点的出租率为 89%，计划维护占月收入的 6.1%。',
        stats: [
          {
            label: '出租率',
            value: '89%',
            note: '688 个单元中已租 612 个',
          },
          {
            label: '月收入',
            value: '$3.9M',
            note: '租金和服务费',
          },
          {
            label: '计划维护',
            value: '$238,000',
            note: '本月计划工作',
          },
          {
            label: '占收入比例',
            value: '6.1%',
            note: '维护 ÷ 收入',
          },
        ],
      },
    ],
    webAndMobile: [
      {
        kind: 'repair',
        title: '在现场就能得到答案，不只在办公桌前',
        question: '本季度我的技术人员被叫去处理最多的是哪些设备？',
        source: 'Fleet · 移动端工单，最近 90 天',
        answer: '本季度三台设备占报修的 58%。Riverside 的增压泵组应当更换：',
        rows: [
          {
            name: '增压泵组 P-1',
            site: 'Riverside Residences',
            count: 7,
            cost: '$12,900',
            replace: true,
          },
          {
            name: '停车场道闸 B-2',
            site: 'Northgate Mall',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: '大堂门机 D-4',
            site: 'Tower B',
            count: 4,
            cost: '$3,100',
            replace: false,
          },
        ],
        phone: {
          question: 'Riverside 的增压泵应该维修还是更换？',
          source: 'Fleet · 设备历史 P-1',
          repairs: '$21,700',
          quote: '$34,000',
          progress: 64,
          reason: '技术人员 90 天内因同一密封故障报修 7 次。更换的费用低于再修一年。',
        },
      },
    ],
    integrations: [
      {
        kind: 'kpi',
        title: '一个问题，覆盖所有已连接的系统',
        question: '根据我们的 ERP 和租赁数据，上个月 Harbour Point 的维护占收入的多少？',
        source: 'Fleet · ERP 发票、租赁系统和工单 · Harbour Point',
        answer: '结合您的 ERP 发票和租赁数据，上个月维护占 Harbour Point 收入的 7.0%。',
        stats: [
          {
            label: '出租率',
            value: '92%',
            note: '来自您的租赁系统',
          },
          {
            label: '月收入',
            value: '$412,000',
            note: '来自您的 ERP',
          },
          {
            label: '维护支出',
            value: '$28,800',
            note: '已与工单匹配的发票',
          },
          {
            label: '占收入比例',
            value: '7.0%',
            note: '维护 ÷ 收入',
          },
        ],
      },
    ],
    runnerAi: [
      {
        kind: 'repair',
        title: '该换的设备，别再花钱修',
        question: '哪些设备的维修成本最高？',
        source: 'Fleet · 工单 + 设备成本，最近 90 天',
        answer: '本季度三台设备占维修支出的 61%。Harbour Point 的冷水机组应当更换：',
        rows: [
          {
            name: '冷水机组 CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: '自动扶梯 E-1',
            site: 'Northgate Mall',
            count: 4,
            cost: '$9,750',
            replace: false,
          },
          {
            name: '空气处理机组 AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Harbour Point 的冷水机组应该维修还是更换？',
          source: 'Fleet · 设备历史 CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            '按当前速度，维修费用约 4 个月后将超过更换成本。90 天内报修 6 次，都是同一个压缩机故障。',
        },
      },
    ],
    fleetMail: [
      {
        kind: 'due',
        title: '看清哪些供应商回复在拖慢工作',
        question: '哪些供应商报价仍在等待回复？如果周末前没有回复，哪些工作会延误？',
        source: 'Fleet · Fleet Mail 邮件往来和未完成工单',
        answer: '有 3 份报价尚未回复。如果周六前没有回复，3 项工作将延误：',
        rows: [
          {
            site: 'Tower B',
            item: '屋面防水维修报价',
            due: 'thu',
            impact: '维修错过晴天施工窗口',
          },
          {
            site: 'Northgate Mall',
            item: '自动扶梯扶手报价',
            due: 'fri',
            impact: '自动扶梯整个周末停用',
          },
          {
            site: 'Harbour Point',
            item: '冷却塔清洗报价',
            due: 'fri',
            impact: '军团菌清洗错过到期日',
          },
        ],
      },
    ],
    workflowBuilder: [
      {
        kind: 'due',
        title: '在审批卡住流程之前发现它们',
        question: '我们的工作流中有哪些审批在等待？如果周末前没人签批，什么会停下来？',
        source: 'Fleet · 等待审批的工作流',
        answer: '有 4 项审批在等待。如果周六前未签批，将影响 3 个站点：',
        rows: [
          {
            site: 'Harbour Point',
            item: '机房动火作业许可',
            due: 'thu',
            impact: '冷水机组管道维修无法开工',
          },
          {
            site: 'Northgate Mall',
            item: '2 名保洁外包人员的入场培训',
            due: 'fri',
            impact: '周末深度清洁人手不足',
          },
          {
            site: 'Tower B',
            item: '电梯配件采购订单',
            due: 'fri',
            impact: '电梯 L2 继续停用',
          },
        ],
      },
    ],
    preventiveMaintenance: [
      {
        kind: 'due',
        title: '别让计划维护拖到周末',
        question: '周末前还有哪些计划维护任务未完成？如果延误会怎样？',
        source: 'Fleet · 本周计划维护安排',
        answer: '周六前还有 5 项计划维护任务未完成。如果延误，将影响 3 个站点：',
        rows: [
          {
            site: 'Harbour Point',
            item: '冷水机组季度保养',
            due: 'fri',
            impact: '违反保修条件',
          },
          {
            site: 'Tower B',
            item: '应急照明测试',
            due: 'thu',
            impact: '消防安全记录出现空缺',
          },
          {
            site: 'Northgate Mall',
            item: '喷淋泵每周试运行',
            due: 'fri',
            impact: '提交保险公司的测试记录不完整',
          },
        ],
      },
    ],
    reactiveMaintenance: [
      {
        kind: 'repair',
        title: '找出报修背后的重复故障',
        question: '哪些设备反复出现在报修工单里？',
        source: 'Fleet · 报修工单，最近 90 天',
        answer: '本季度三台设备引发了 17 张报修工单。Tower B 的风机盘管应当更换：',
        rows: [
          {
            name: '风机盘管 FCU-12',
            site: 'Tower B',
            count: 8,
            cost: '$7,900',
            replace: true,
          },
          {
            name: '卷帘门 RS-3',
            site: 'Westport DC',
            count: 5,
            cost: '$4,600',
            replace: false,
          },
          {
            name: '马桶冲洗阀',
            site: 'Northgate Mall',
            count: 4,
            cost: '$1,800',
            replace: false,
          },
        ],
        phone: {
          question: 'Tower B 的 FCU-12 应该维修还是更换？',
          source: 'Fleet · 设备历史 FCU-12',
          repairs: '$11,400',
          quote: '$14,500',
          progress: 79,
          reason: '90 天内因同一电机故障报修 8 次。再修两次就会超过新设备的价格。',
        },
      },
    ],
    analyticsReporting: [
      {
        kind: 'kpi',
        title: '一个问题就能报告各站点成本',
        question: '本季度各站点的报修维护每平方米花费多少？',
        source: 'Fleet · 工单、发票和面积 · 14 个站点',
        answer: '本季度报修维护平均每平方米 $4.20，比上季度低 12%。',
        stats: [
          {
            label: '报修工单',
            value: '1,284',
            note: '覆盖 14 个站点',
          },
          {
            label: '报修支出',
            value: '$486,000',
            note: '已与工单匹配的发票',
          },
          {
            label: '面积',
            value: '115,700 m²',
            note: '可租面积',
          },
          {
            label: '每平方米成本',
            value: '$4.20',
            note: '比上季度低 12%',
          },
        ],
      },
    ],
    assetManagement: [
      {
        kind: 'repair',
        title: '知道何时维持设备比更换更贵',
        question: '哪些设备的维修成本最高？',
        source: 'Fleet · 设备台账 + 维修成本，最近 12 个月',
        answer: '今年三台设备占维修支出的 54%。Tower B 的锅炉应当更换：',
        rows: [
          {
            name: '锅炉 B-1',
            site: 'Tower B',
            count: 9,
            cost: '$22,600',
            replace: true,
          },
          {
            name: '电梯 L2',
            site: 'Harbour Point',
            count: 5,
            cost: '$11,300',
            replace: false,
          },
          {
            name: '发电机 G-1',
            site: 'Westport DC',
            count: 3,
            cost: '$5,400',
            replace: false,
          },
        ],
        phone: {
          question: 'Tower B 的锅炉应该维修还是更换？',
          source: 'Fleet · 设备历史 B-1',
          repairs: '$22,600',
          quote: '$41,000',
          progress: 55,
          reason: '这台锅炉已使用 19 年，今年故障 9 次。8 个月内维修费用将超过更换成本。',
        },
      },
    ],
    documentManagement: [
      {
        kind: 'due',
        title: '不再错过任何证书续期',
        question: '哪些证书和许可会在周末前到期？如果失效会怎样？',
        source: 'Fleet · 文件台账和到期日',
        answer: '周六前有 3 份文件到期。如果失效，将影响 3 个站点：',
        rows: [
          {
            site: 'Tower B',
            item: '电梯检验证书',
            due: 'fri',
            impact: '电梯 L2 必须停用',
          },
          {
            site: 'Northgate Mall',
            item: '火灾报警系统维保证书',
            due: 'thu',
            impact: '保险保障面临风险',
          },
          {
            site: 'Harbour Point',
            item: '压力容器检验',
            due: 'fri',
            impact: '锅炉房不能合法运行',
          },
        ],
      },
    ],
    auditTracking: [
      {
        kind: 'kpi',
        title: '一个问题就能回答审计',
        question: '上季度我们按时完成了多少法定检查？缺口在哪里？',
        source: 'Fleet · 审计日志、检查和签批 · 14 个站点',
        answer: '上季度 97.8% 的法定检查按时签批。9 项延误，都集中在两个站点。',
        stats: [
          {
            label: '应检查数',
            value: '412',
            note: '覆盖 14 个站点',
          },
          {
            label: '按时签批',
            value: '403',
            note: '附照片并签批',
          },
          {
            label: '延误',
            value: '9',
            note: 'Tower B 和 Westport DC',
          },
          {
            label: '按时率',
            value: '97.8%',
            note: '按时签批的检查',
          },
        ],
      },
    ],
    cafm: [
      {
        kind: 'repair',
        title: '该换的设备，别再花钱修',
        question: '哪些楼宇系统的维修成本最高？',
        source: 'Fleet · CAFM 工单 + 设备成本，最近 90 天',
        answer: '本季度三台设备占维修支出的 57%。Harbour Point 的冷水机组应当更换：',
        rows: [
          {
            name: '冷水机组 CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: '电梯 L2',
            site: 'Tower B',
            count: 4,
            cost: '$8,900',
            replace: false,
          },
          {
            name: '空气处理机组 AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Harbour Point 的冷水机组应该维修还是更换？',
          source: 'Fleet · 设备历史 CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            '按当前速度，维修费用约 4 个月后将超过更换成本。90 天内报修 6 次，都是同一个压缩机故障。',
        },
      },
      {
        kind: 'due',
        title: '让每栋楼在周末前保持合规',
        question: '哪些法定检查在周末前到期？如果错过会怎样？',
        source: 'Fleet · 本周合规安排',
        answer: '周六前有 4 项法定检查到期。如果错过，将影响 3 个站点：',
        rows: [
          {
            site: 'Tower B',
            item: '防火门检查，4–8 层',
            due: 'fri',
            impact: '火灾风险评估标记为不合规',
          },
          {
            site: 'Harbour Point',
            item: '军团菌水温检查',
            due: 'thu',
            impact: '水安全记录出现空缺',
          },
          {
            site: 'Northgate Mall',
            item: '美食广场燃气安全检查',
            due: 'fri',
            impact: '美食广场厨房无法营业',
          },
        ],
      },
    ],
    pms: [
      {
        kind: 'kpi',
        title: '按租金比例管理支出',
        question: '按当前出租率，维护在我们住宅楼的租金中占多大比例？',
        source: 'Fleet · 租约、租金清单和维护 · 6 栋住宅楼',
        answer: '出租率为 94% 时，本月维护占 6 栋住宅楼租金的 8.2%。',
        stats: [
          {
            label: '出租率',
            value: '94%',
            note: '480 个单元中已租 451 个',
          },
          {
            label: '月租金',
            value: '$1.08M',
            note: '本月租金清单',
          },
          {
            label: '维护',
            value: '$88,600',
            note: '计划和报修',
          },
          {
            label: '占租金比例',
            value: '8.2%',
            note: '维护 ÷ 租金',
          },
        ],
      },
    ],
    workOrders: [
      {
        kind: 'due',
        title: '看清哪些工单会超出 SLA',
        question: '哪些未完成工单会在周末前超出 SLA？',
        source: 'Fleet · 未完成工单和 SLA 计时',
        answer: '如果今天没人接手，周六前将有 3 张工单超出 SLA：',
        rows: [
          {
            site: 'Tower B',
            item: '6 层防火门无法关闭',
            due: 'thu',
            impact: '紧急 SLA 超时，火灾风险仍未解除',
          },
          {
            site: 'Harbour Point',
            item: '冷水机组低压报警',
            due: 'fri',
            impact: '高优先级 SLA 超时',
          },
          {
            site: 'Northgate Mall',
            item: '卫生间水压低',
            due: 'fri',
            impact: '租户投诉持续增加',
          },
        ],
      },
    ],
    fieldService: [
      {
        kind: 'due',
        title: '按到期事项安排本周外勤',
        question: '哪些外勤工作在周末前到期？如果技术人员去不了，哪些站点会受影响？',
        source: 'Fleet · 技术人员排班和未完成工作',
        answer: '周六前有 6 项外勤工作到期。如果错过，将影响 3 个站点：',
        rows: [
          {
            site: 'Westport DC',
            item: '装卸平台液压保养',
            due: 'thu',
            impact: '两个装卸口关闭',
          },
          {
            site: 'Northgate Mall',
            item: '自动扶梯安全检查',
            due: 'fri',
            impact: '自动扶梯 E-1 必须停运',
          },
          {
            site: 'Bayview Hotel',
            item: '厨房排烟清洗',
            due: 'fri',
            impact: '厨房未通过消防安全检查',
          },
        ],
      },
    ],
    tenants: [
      {
        kind: 'kpi',
        title: '看清租户请求如何影响收入',
        question: '上个月我们按目标时限关闭了多少租户请求？它们占服务费的多少？',
        source: 'Fleet · 租户请求、服务费和工单 · 6 个站点',
        answer: '上个月 92% 的租户请求按目标时限关闭，成本占服务费收入的 3.4%。',
        stats: [
          {
            label: '租户请求',
            value: '846',
            note: '覆盖 6 个站点',
          },
          {
            label: '按时限关闭',
            value: '778',
            note: '在约定响应时间内',
          },
          {
            label: '请求成本',
            value: '$41,300',
            note: '人工和配件',
          },
          {
            label: '占服务费比例',
            value: '3.4%',
            note: '成本 ÷ 服务费收入',
          },
        ],
      },
    ],
    facilityManagement: [
      {
        kind: 'repair',
        title: '该换的设备，别再花钱修',
        question: '我们客户站点中哪些设备的维修成本最高？',
        source: 'Fleet · 工单 + 设备成本，最近 90 天',
        answer: '本季度三台设备占您合同维修支出的 60%。Tower B 的冷水机组应当更换：',
        rows: [
          {
            name: '冷水机组 CH-1',
            site: 'Tower B',
            count: 7,
            cost: '$19,800',
            replace: true,
          },
          {
            name: '电梯 L1',
            site: 'Harbour Point',
            count: 4,
            cost: '$8,400',
            replace: false,
          },
          {
            name: '消防泵 FP-2',
            site: 'Westport DC',
            count: 3,
            cost: '$4,900',
            replace: false,
          },
        ],
        phone: {
          question: '我们是否应建议客户更换 Tower B 的冷水机组？',
          source: 'Fleet · 设备历史 CH-1',
          repairs: '$38,200',
          quote: '$64,000',
          progress: 60,
          reason: '约 5 个月后维修费用将超过更换成本。提出更换建议可以保住您在这份合同上的 SLA。',
        },
      },
      {
        kind: 'due',
        title: '让每份合同在周末前都不掉队',
        question: '哪些合同任务在周末前到期？如果延误，哪些客户会受影响？',
        source: 'Fleet · 合同计划和 SLA',
        answer: '周六前有 5 项合同任务到期。如果延误，将影响 3 个客户：',
        rows: [
          {
            site: 'Tower B',
            item: '发电机月度负载测试',
            due: 'fri',
            impact: '本月合同 KPI 未达标',
          },
          {
            site: 'Harbour Point',
            item: '电梯季度保养',
            due: 'thu',
            impact: '客户报告显示有逾期任务',
          },
          {
            site: 'Westport DC',
            item: '火灾报警系统每周测试',
            due: 'fri',
            impact: '提交保险公司的测试记录不完整',
          },
        ],
      },
    ],
    retail: [
      {
        kind: 'due',
        title: '让每个商场为周末客流做好准备',
        question: '周末前需要完成哪些任务？如果延误，哪些商场会受影响？',
        source: 'Fleet · 商场维护计划和机器人设备',
        answer: '周六前有 4 项任务到期。如果延误，将影响 3 个商场：',
        rows: [
          {
            site: 'Northgate Mall',
            item: '保养 2 台洗地机器人',
            due: 'fri',
            impact: '夜间地面清洁停止',
          },
          {
            site: 'Eastfield Centre',
            item: '自动扶梯 E-3 安全检查',
            due: 'thu',
            impact: '主自动扶梯周六停运',
          },
          {
            site: 'Harbour Walk',
            item: '美食广场隔油池清理',
            due: 'fri',
            impact: '美食广场厨房无法营业',
          },
        ],
      },
      {
        kind: 'repair',
        title: '该换的设备，别再花钱修',
        question: '我们商场里哪些设备的维修成本最高？',
        source: 'Fleet · 工单 + 设备成本，最近 90 天',
        answer: '本季度三台设备占维修支出的 63%。Northgate 的自动扶梯 E-1 应当更换：',
        rows: [
          {
            name: '自动扶梯 E-1',
            site: 'Northgate Mall',
            count: 7,
            cost: '$21,600',
            replace: true,
          },
          {
            name: '停车场道闸 B-2',
            site: 'Eastfield Centre',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: '美食广场空气处理机组 AHU-2',
            site: 'Harbour Walk',
            count: 3,
            cost: '$5,800',
            replace: false,
          },
        ],
        phone: {
          question: 'Northgate 的自动扶梯 E-1 应该维修还是更换？',
          source: 'Fleet · 设备历史 E-1',
          repairs: '$41,500',
          quote: '$96,000',
          progress: 43,
          reason: '本季度 E-1 在周末停运 7 次，而周末是客流最大的时候。每次停运都让顾客远离上层。',
        },
      },
    ],
    hospitality: [
      {
        kind: 'kpi',
        title: '看清每间入住客房的维护成本',
        question: '按本月入住率，Bayview Hotel 每间入住客房的维护成本是多少？',
        source: 'Fleet · 入住率、收入和维护 · Bayview Hotel',
        answer: '入住率为 81% 时，每间夜维护成本为 $9.40，占客房收入的 4.6%。',
        stats: [
          {
            label: '出租率',
            value: '81%',
            note: '已售 7,290 间夜',
          },
          {
            label: '客房收入',
            value: '$1.49M',
            note: '本月',
          },
          {
            label: '维护',
            value: '$68,500',
            note: '计划和报修',
          },
          {
            label: '每间入住客房',
            value: '$9.40',
            note: '占客房收入的 4.6%',
          },
        ],
      },
      {
        kind: 'due',
        title: '让每间客房为周末入住做好准备',
        question: '周末前哪些客房和设施需要修复？如果没准备好会怎样？',
        source: 'Fleet · 客房状态、工单和机器人设备',
        answer: '周六前有 4 个问题需要修复。否则将影响 3 家酒店：',
        rows: [
          {
            site: 'Bayview Hotel',
            item: '12 间客房空调故障',
            due: 'fri',
            impact: '客房无法在周末出售',
          },
          {
            site: 'Harbour Point Suites',
            item: '配送机器人保养',
            due: 'thu',
            impact: '客房送餐改由员工完成',
          },
          {
            site: 'Marina Resort',
            item: '泳池水泵维修',
            due: 'fri',
            impact: '泳池周末关闭',
          },
        ],
      },
    ],
    healthcareEducation: [
      {
        kind: 'due',
        title: '让关键区域在周末前保持合规',
        question: '我们的医院和校园里，哪些关键检查在周末前到期？',
        source: 'Fleet · 合规安排和工单',
        answer: '周六前有 4 项关键检查到期。如果错过，将影响 3 个站点：',
        rows: [
          {
            site: 'St. Mary’s Hospital',
            item: '手术室通风检查',
            due: 'fri',
            impact: '两间手术室关闭',
          },
          {
            site: 'Westlake Campus',
            item: '火灾报警系统每周测试',
            due: 'thu',
            impact: '学生宿舍未通过消防安全检查',
          },
          {
            site: 'Riverside Clinic',
            item: '医用气体压力检查',
            due: 'fri',
            impact: '门诊手术推迟',
          },
        ],
      },
      {
        kind: 'repair',
        title: '该换的设备，别再花钱修',
        question: '我们的医院和校园里哪些设备的维修成本最高？',
        source: 'Fleet · 工单 + 设备成本，最近 90 天',
        answer: '本季度三台设备占维修支出的 59%。St. Mary’s 的蒸汽锅炉应当更换：',
        rows: [
          {
            name: '蒸汽锅炉 SB-1',
            site: 'St. Mary’s Hospital',
            count: 6,
            cost: '$24,300',
            replace: true,
          },
          {
            name: '电梯 L3',
            site: 'Westlake Campus',
            count: 4,
            cost: '$7,600',
            replace: false,
          },
          {
            name: '冷水机组 CH-1',
            site: 'Riverside Clinic',
            count: 3,
            cost: '$6,900',
            replace: false,
          },
        ],
        phone: {
          question: 'St. Mary’s 的蒸汽锅炉应该维修还是更换？',
          source: 'Fleet · 设备历史 SB-1',
          repairs: '$48,900',
          quote: '$85,000',
          progress: 58,
          reason: '这台锅炉为消毒和供暖供汽。90 天内故障 6 次，每次都会推迟手术排程。',
        },
      },
    ],
    logistics: [
      {
        kind: 'due',
        title: '让每个装卸口在周末前保持运转',
        question: '哪些设备需要在周末前保养？如果没做，哪些仓库会受影响？',
        source: 'Fleet · 仓库设备和保养计划',
        answer: '周六前有 5 台设备需要保养。如果没做，将影响 3 个站点：',
        rows: [
          {
            site: 'Westport DC',
            item: '3 台装卸平台',
            due: 'fri',
            impact: '三个装卸口关闭',
          },
          {
            site: 'Eastgate Hub',
            item: '快速卷帘门，4 号口',
            due: 'thu',
            impact: '冷库温度上升',
          },
          {
            site: 'Northside Warehouse',
            item: '喷淋流量测试',
            due: 'fri',
            impact: '提交保险公司的测试记录不完整',
          },
        ],
      },
    ],
    hvacLifts: [
      {
        kind: 'repair',
        title: '该换的设备，别再花钱修',
        question: '哪些电梯和暖通设备的维修成本最高？',
        source: 'Fleet · 电梯和暖通工单，最近 90 天',
        answer: '本季度三台设备占维修支出的 64%。Tower B 的电梯 L2 应当改造：',
        rows: [
          {
            name: '电梯 L2',
            site: 'Tower B',
            count: 8,
            cost: '$26,400',
            replace: true,
          },
          {
            name: '冷水机组 CH-2',
            site: 'Harbour Point',
            count: 4,
            cost: '$9,100',
            replace: false,
          },
          {
            name: '自动扶梯 E-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$5,700',
            replace: false,
          },
        ],
        phone: {
          question: 'Tower B 的电梯 L2 应该维修还是改造？',
          source: 'Fleet · 设备历史 L2',
          repairs: '$52,800',
          quote: '$140,000',
          progress: 38,
          reason: '90 天内故障 8 次，配件交货期也越来越长。每次停运都让租户的访客困在低层。',
        },
      },
    ],
    dataCenters: [
      {
        kind: 'repair',
        title: '在关键设备出故障前更换',
        question: '哪些制冷和供电设备的维修成本最高？',
        source: 'Fleet · 关键设备工单，最近 90 天',
        answer: '本季度三台设备占维修支出的 62%。精密空调 4 号机应当更换：',
        rows: [
          {
            name: '精密空调 4 号机',
            site: 'DC-1 Data Hall B',
            count: 6,
            cost: '$15,800',
            replace: true,
          },
          {
            name: 'UPS 模块 U-2',
            site: 'DC-1 Data Hall A',
            count: 3,
            cost: '$7,400',
            replace: false,
          },
          {
            name: '发电机 G-3',
            site: 'DC-2',
            count: 2,
            cost: '$4,100',
            replace: false,
          },
        ],
        phone: {
          question: 'Data Hall B 的精密空调 4 号机应该维修还是更换？',
          source: 'Fleet · 设备历史 CRAC-4',
          repairs: '$31,600',
          quote: '$48,000',
          progress: 66,
          reason: '90 天内故障 6 次。每次维修完成前，Hall B 的制冷都从 N+1 降为 N。',
        },
      },
    ],
    mep: [
      {
        kind: 'repair',
        title: '该换的设备，别再花钱修',
        question: '哪些机电和给排水设备的维修成本最高？',
        source: 'Fleet · 机电工单 + 设备成本，最近 90 天',
        answer: '本季度三台设备占机电维修支出的 56%。Harbour Point 的增压泵组应当更换：',
        rows: [
          {
            name: '增压泵组 P-2',
            site: 'Harbour Point',
            count: 7,
            cost: '$13,200',
            replace: true,
          },
          {
            name: '总配电柜 MSB-1',
            site: 'Tower B',
            count: 3,
            cost: '$6,800',
            replace: false,
          },
          {
            name: '热水器 C-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$4,400',
            replace: false,
          },
        ],
        phone: {
          question: 'Harbour Point 的增压泵应该维修还是更换？',
          source: 'Fleet · 设备历史 P-2',
          repairs: '$24,900',
          quote: '$38,000',
          progress: 66,
          reason: '90 天内因同样的密封和控制故障报修 7 次。每次高层都会失去水压。',
        },
      },
    ],
    offices: [
      {
        kind: 'kpi',
        title: '看清维护成本与写字楼租金的关系',
        question: '按当前出租率，维护在我们每栋写字楼的租金中占多大比例？',
        source: 'Fleet · 租赁、租金和维护 · 4 栋写字楼',
        answer: '出租率为 91% 时，维护占写字楼租金的 6.4%。Tower B 最高，为 7.9%。',
        stats: [
          {
            label: '出租率',
            value: '91%',
            note: '42 层中已租 38 层',
          },
          {
            label: '月租金',
            value: '$2.3M',
            note: '租金和服务费',
          },
          {
            label: '维护',
            value: '$147,000',
            note: '计划和报修',
          },
          {
            label: '占租金比例',
            value: '6.4%',
            note: '维护 ÷ 租金',
          },
        ],
      },
      {
        kind: 'due',
        title: '让每栋楼平稳运转到周末',
        question: '周末前哪些机器人和系统需要保养？如果没有保养，哪些楼会受影响？',
        source: 'Fleet · 楼宇系统和机器人设备',
        answer: '周六前有 4 项需要保养。如果没做，将影响 3 栋楼：',
        rows: [
          {
            site: 'Tower B',
            item: '安保巡逻机器人',
            due: 'thu',
            impact: '周末巡逻路线无人覆盖',
          },
          {
            site: 'Harbour Point',
            item: '大堂闸机控制器',
            due: 'fri',
            impact: '周末出入改为人工核验',
          },
          {
            site: 'Riverside Plaza',
            item: '屋顶空调机组换滤网',
            due: 'fri',
            impact: '空气质量低于租约标准',
          },
        ],
      },
    ],
    industrial: [
      {
        kind: 'repair',
        title: '该换的设备，别再花钱修',
        question: '哪些生产设备的维修成本最高？',
        source: 'Fleet · 工厂工单 + 设备成本，最近 90 天',
        answer: '本季度三台设备占维修支出的 65%。空压机 AC-2 应当更换：',
        rows: [
          {
            name: '空压机 AC-2',
            site: 'Plant 1',
            count: 8,
            cost: '$17,300',
            replace: true,
          },
          {
            name: '桥式起重机 OC-1',
            site: 'Plant 2',
            count: 4,
            cost: '$8,800',
            replace: false,
          },
          {
            name: '冷却塔 CT-1',
            site: 'Plant 1',
            count: 3,
            cost: '$5,200',
            replace: false,
          },
        ],
        phone: {
          question: '空压机 AC-2 应该维修还是更换？',
          source: 'Fleet · 设备历史 AC-2',
          repairs: '$33,900',
          quote: '$52,000',
          progress: 65,
          reason:
            '90 天内故障 8 次，每次让 3 号线停产约 5 小时。更换的成本可由减少的停产损失收回。',
        },
      },
      {
        kind: 'due',
        title: '让每条产线顺利运转到周末班次',
        question: '周末班次前哪些设备需要保养？如果没做，哪些产线会停？',
        source: 'Fleet · 生产设备和保养计划',
        answer: '周六前有 4 项保养到期。如果延误，将影响 3 条产线：',
        rows: [
          {
            site: 'Plant 1',
            item: '3 号线输送机驱动检查',
            due: 'thu',
            impact: '3 号线周末班次停产',
          },
          {
            site: 'Plant 2',
            item: '桥式起重机负载测试',
            due: 'fri',
            impact: '暂停重型吊装',
          },
          {
            site: 'Plant 1',
            item: '除尘系统换滤芯',
            due: 'fri',
            impact: '切割单元超出空气质量限值',
          },
        ],
      },
    ],
  },
}
