// 中文（简体）语言包
export default {
  // 品牌
  brand: {
    title: 'BNMT 任务执行器'
  },

  // 图标相关文本
  icon: {
    themeConfig: '主题配置',
    lang: '切换语言',
    themeSchema: '切换主题',
    fullscreen: '全屏',
    fullscreenExit: '退出全屏',
    collapse: '折叠菜单',
    expand: '展开菜单',
    reload: '重新加载'
  },

  // 通用
  common: {
    create: '创建',
    edit: '编辑',
    delete: '删除',
    cancel: '取消',
    confirm: '确认',
    save: '保存',
    submit: '提交',
    search: '搜索',
    reset: '重置',
    refresh: '刷新',
    loading: '加载中...',
    noData: '暂无数据',
    operation: '操作',
    name: '名称',
    description: '描述',
    createdDate: '创建时间',
    lastModifiedDate: '更新时间',
    status: '状态',
    type: '类型',
    version: '版本',
    actions: '操作',
    parameters: '参数',
    config: '配置',
    details: '详情',
    tags: '标签',
    language: '语言',
    content: '内容',
    required: '必填',
    optional: '可选',
    yes: '是',
    no: '否',
    success: '成功',
    error: '错误',
    warning: '警告',
    info: '信息',
    previous: '上一页',
    next: '下一页',
    complete: '完成',
    close: '关闭',
    notSet: '未设置',
    invalidDate: '无效日期',
    notSpecified: '未指定',
    duration: '耗时',
    lines: '行',
    characters: '字符',
    chinese: '中文',
    english: 'English'
  },

  // 页面标题
  page: {
    home: '首页',
    description: '这是一个功能强大的任务执行管理系统，支持多种任务类型和执行方式。',
    tip: '提示',
    tipDescription: '您可以从左侧导航菜单开始探索系统的各项功能。',
    welcome: '欢迎使用 BNMT 任务执行器'
  },

  // 导航
  nav: {
    dashboard: '首页',
    taskManager: '任务管理器',
    taskList: '任务列表',
    templateManager: '任务模板管理',
    actionTemplateManager: '动作模板管理',
    scriptManager: '脚本管理器',
    scriptList: '脚本列表',
    commandManager: '指令管理器',
    systemMonitoring: '系统监控',
    executionLogs: '执行日志',
    tagManager: '标签管理器',
    tagList: '标签列表',
    // 新增的导航项
    tagCategoryManager: '标签分类管理',
    scriptVersionManager: '脚本版本管理',
    templateStepManager: '模板步骤管理',
    testBlankLayout: '空白布局测试',
    testIcon: '图标测试',
    testUserAvatar: 'UserAvatar测试',
    testUserAvatarComparison: 'UserAvatar对比测试',
    testTheme: '主题测试',
    testCssVars: 'CSS变量测试',
    testThemeVars: '主题变量测试',
    testSimpleTheme: '简单主题测试',
    testCssVariables: 'CSS变量详细测试',
    testLayoutBackground: '布局背景色测试',  // 添加布局背景色测试导航项
    testThemeAll: '全区域主题测试',  // 添加全区域主题测试导航项
    testThemeSimple: '简化主题测试',  // 添加简化主题测试导航项
    testMenuTheme: '菜单主题测试',  // 添加菜单主题测试导航项
    testMenu: '菜单测试',
    logout: '退出登录',
    loginOrRegister: '登录/注册'
  },

  // 下拉菜单
  dropdown: {
    closeCurrent: '关闭当前',
    closeOther: '关闭其他',
    closeLeft: '关闭左侧',
    closeRight: '关闭右侧',
    closeAll: '关闭全部'
  },

  // 主题
  theme: {
    themeDrawerTitle: '主题配置',
    darkMode: '暗黑模式',
    layoutMode: {
      title: '布局模式',
      vertical: '垂直模式',
      horizontal: '水平模式',
      reverseHorizontalMix: '反向横向混合'
    },
    themeColor: {
      title: '主题颜色',
      primary: '主要颜色',
      info: '信息颜色',
      success: '成功颜色',
      warning: '警告颜色',
      error: '错误颜色',
      followPrimary: '跟随主要颜色',
    },
    recommendColor: '推荐颜色',
    recommendColorDesc: '推荐颜色来自',
    pageFunTitle: '页面功能',
    resetCacheStrategy: {
      title: '重置缓存策略',
      close: '关闭页面',
      refresh: '刷新页面'
    },
    scrollMode: {
      title: '滚动模式',
      content: '内容滚动',
      wrapper: '容器滚动'
    },
    page: {
      animate: '页面动画',
      mode: {
        title: '动画模式',
        fade: '淡入淡出',
        slide: '滑动'
      }
    },
    fixedHeaderAndTab: '固定头部和标签页',
    header: {
      height: '头部高度',
      breadcrumb: {
        visible: '面包屑可见',
        showIcon: '显示面包屑图标'
      },
      multilingual: {
        visible: '多语言可见'
      },
      globalSearch: {
        visible: '全局搜索可见'
      }
    },
    tab: {
      visible: '标签页可见',
      cache: '标签页缓存',
      height: '标签页高度',
      mode: {
        title: '标签页模式',
        chrome: 'Chrome风格',
        button: '按钮风格'
      }
    },
    sider: {
      inverted: '侧边栏反色',
      width: '侧边栏宽度',
      collapsedWidth: '折叠宽度',
      mixWidth: '混合宽度',
      mixCollapsedWidth: '混合折叠宽度',
      mixChildMenuWidth: '混合子菜单宽度'
    },
    footer: {
      visible: '底部可见',
      fixed: '固定底部',
      height: '底部高度',
      right: '底部右侧'
    },
    watermark: {
      visible: '水印可见',
      enableUserName: '启用用户名',
      text: '水印文本',
      textPlaceholder: 'BnmtJob'
    },
    themeSchema: {
      title: '主题方案',
      light: '明亮',
      dark: '暗黑',
      auto: '自动'
    },
    grayscale: '灰度模式',
    colourWeakness: '色弱模式',
    configOperation: {
      resetConfig: '重置配置',
      copyConfig: '复制配置',
      resetSuccessMsg: '重置配置成功',
      copySuccessMsg: '复制配置成功'
    }
  },

  // 任务管理
  task: {
    title: '任务管理器',
    create: '创建任务',
    edit: '编辑任务',
    execute: '执行',
    taskName: '任务名称',
    taskDescription: '任务描述',
    taskType: '任务类型',
    cronExpression: 'CRON表达式',
    repeatCount: '重复次数',
    repeatInterval: '重复间隔(秒)',
    allStatus: '所有状态',
    allTypes: '所有类型',
    searchPlaceholder: '搜索任务名称或描述',
    totalTasks: '共 {count} 个任务',
    currentPage: '当前第 {current} 页',
    totalPages: '共 {total} 页',
    types: {
      CRON: 'CRON任务',
      REPEAT: 'Repeat任务',
      SCHEDULED: '定时任务',
      REALTIME: '实时任务'
    },
    status: {
      PENDING: '待执行',
      RUNNING: '执行中',
      COMPLETED: '已完成',
      FAILED: '失败'
    },
    messages: {
      createSuccess: '任务创建成功',
      createFailed: '创建任务失败',
      deleteConfirm: '确定要删除该任务吗？',
      deleteSuccess: '任务已删除',
      deleteFailed: '删除任务失败',
      executeSuccess: '任务执行成功',
      executeFailed: '任务执行失败'
    }
  },

  // 任务执行监控
  taskExecution: {
    title: '任务执行监控',
    searchPlaceholder: '搜索任务ID或模板ID',
    taskIdPlaceholder: '任务ID',
    jobTemplateIdPlaceholder: '作业模板ID',
    allStatus: '所有状态',
    batchOperation: '批量操作',
    totalExecutions: '共 {count} 个执行记录',
    currentPage: '当前第 {current} 页',
    totalPages: '共 {total} 页',
    executionId: '执行ID',
    taskId: '任务ID',
    jobTemplateId: '作业模板ID',
    jobTemplate: '作业模板',
    progress: '进度',
    totalObjects: '总对象数',
    finishedObjects: '已完成数',
    triggeredTime: '触发时间',
    startTime: '开始时间',
    endTime: '结束时间',
    retry: '重试',
    cancel: '取消',
    logs: '日志',
    executionDetails: '执行详情',
    errorMessage: '错误信息',
    errorCode: '错误代码',
    executionLogs: '执行日志',
    noLogs: '暂无日志',
    status: {
      PENDING: '等待中',
      RUNNING: '执行中',
      SUCCESS: '成功',
      FAILED: '失败',
      CANCELLED: '已取消'
    },
    messages: {
      loadFailed: '加载执行记录失败',
      loadLogsFailed: '加载执行日志失败',
      retrySuccess: '重试请求已提交',
      retryFailed: '重试请求失败',
      cancelSuccess: '取消请求已提交',
      cancelFailed: '取消请求失败',
      selectItems: '请先选择要操作的记录',
      batchOperationNotImplemented: '批量操作功能尚未实现'
    }
  },

  // 动作执行详情
  actionExecution: {
    title: '动作执行详情',
    searchPlaceholder: '搜索动作ID或执行对象ID',
    taskExecutionIdPlaceholder: '任务执行ID',
    allStatus: '所有状态',
    allActionTypes: '所有动作类型',
    totalExecutions: '共 {count} 个动作执行记录',
    currentPage: '当前第 {current} 页',
    totalPages: '共 {total} 页',
    executionId: '执行ID',
    actionId: '动作ID',
    taskExecutionId: '任务执行ID',
    executionObject: '执行对象',
    executionObjectId: '执行对象ID',
    executionObjectType: '执行对象类型',
    actionType: '动作类型',
    startTime: '开始时间',
    endTime: '结束时间',
    retry: '重试',
    skip: '跳过',
    executionDetails: '动作执行详情',
    retryCount: '重试次数',
    resultCode: '结果代码',
    resultMessage: '结果消息',
    resultData: '结果数据',
    tabs: {
      basic: '基本信息',
      params: '参数信息',
      result: '执行结果'
    },
    status: {
      PENDING: '等待中',
      RUNNING: '执行中',
      SUCCESS: '成功',
      FAILED: '失败',
      CANCELLED: '已取消',
      SKIPPED: '跳过'
    },
    types: {
      COMMAND: '命令',
      SCRIPT: '脚本',
      HTTP: 'HTTP请求',
      SQL: 'SQL查询',
      FILE: '文件操作'
    },
    messages: {
      loadFailed: '加载动作执行记录失败',
      retrySuccess: '重试请求已提交',
      retryFailed: '重试请求失败',
      skipSuccess: '跳过请求已提交',
      skipFailed: '跳过请求失败'
    }
  },

  // 模板管理
  template: {
    title: '任务模板管理',
    create: '创建模板',
    edit: '编辑模板',
    templateName: '模板名称',
    templateDescription: '模板描述',
    templateType: '模板类型',
    targetType: '目标类型',
    globalParams: '全局参数配置',
    actionConfig: '动作配置',
    atomicTemplates: '原子模板',
    configParams: '配置参数',
    allTypes: '所有类型',
    allTags: '所有标签',
    searchPlaceholder: '搜索模板名称或描述',
    totalTemplates: '共 {count} 个模板',
    actionCount: '动作数量',
    paramName: '参数名',
    paramValue: '参数值',
    addParam: '添加参数',
    step: '步骤',
    moveUp: '上移',
    moveDown: '下移',
    paramConfig: '参数配置',
    paramValuePlaceholder: '请输入参数值',
    selectActionTemplate: '选择动作模板',
    addStep: '添加步骤',
    selectAtomicTemplates: '选择原子模板',
    configPlaceholder: 'JSON格式的配置参数',
    basicInfo: '基本信息',
    types: {
      ATOMIC: '原子模板',
      COMPOSITE: '复合模板'
    },
    targetTypes: {
      DEVICE: '设备',
      NETWORK_ELEMENT: '网元',
      CLUSTER: '集群',
      GROUP: '设备组'
    },
    messages: {
      createSuccess: '模板创建成功',
      createFailed: '创建模板失败',
      updateSuccess: '模板更新成功',
      updateFailed: '更新模板失败',
      deleteConfirm: '确定要删除该模板吗？',
      deleteSuccess: '模板已删除',
      deleteFailed: '删除模板失败',
      loadFailed: '加载模板失败',
      loadTagsFailed: '加载标签失败',
      loadAtomicTemplatesFailed: '加载原子模板失败'
    }
  },

  // 动作模板管理
  actionTemplate: {
    title: '动作模板管理',
    create: '创建模板',
    edit: '编辑模板',
    templateDetails: '模板详情',
    code: '模板代码',
    actionType: '动作类型',
    category: '分类',
    isBuiltin: '是否内置',
    allTypes: '所有类型',
    allCategories: '所有分类',
    builtin: '系统内置',
    custom: '用户自定义',
    selectType: '请选择动作类型',
    selectCategory: '请选择分类',
    searchPlaceholder: '搜索模板名称或代码',
    totalTemplates: '共 {count} 个模板',
    currentPage: '当前第 {current} 页',
    totalPages: '共 {total} 页',
    configPlaceholder: '请输入配置内容',
    types: {
      COMMAND: '命令',
      SCRIPT: '脚本',
      HTTP: 'HTTP请求',
      SQL: 'SQL查询',
      FILE: '文件操作'
    },
    categories: {
      NETWORK: '网络',
      SYSTEM: '系统',
      DATABASE: '数据库',
      FILE: '文件',
      MONITOR: '监控',
      SECURITY: '安全',
      SNMP: 'SNMP',
      KAFKA: 'Kafka'
    },
    messages: {
      createSuccess: '动作模板创建成功',
      updateSuccess: '动作模板更新成功',
      deleteSuccess: '动作模板已删除',
      loadFailed: '加载动作模板失败',
      deleteFailed: '删除动作模板失败',
      saveFailed: '保存动作模板失败',
      deleteConfirm: '确定要删除该动作模板吗？'
    }
  },

  // 脚本管理
  script: {
    title: '脚本管理',
    create: '上传脚本',
    edit: '编辑脚本',
    scriptName: '脚本名称',
    scriptDescription: '脚本描述',
    scriptLanguage: '脚本语言',
    scriptContent: '脚本内容',
    scriptVersion: '脚本版本',
    allLanguages: '所有语言',
    searchPlaceholder: '搜索脚本名称或描述',
    totalScripts: '共 {count} 个脚本',
    contentPlaceholder: '输入脚本内容',
    syntaxCheckPassed: '语法检查通过',
    indentationMixed: '混用了制表符和空格缩进',
    bracesMismatch: '大括号不匹配',
    sqlSuggestion: '建议：SQL脚本应包含基本的SQL语句',
    basicInfo: '基本信息',
    namePlaceholder: '请输入脚本名称',
    descriptionPlaceholder: '请输入脚本描述',
    languagePlaceholder: '请选择脚本语言',
    insertTemplate: '插入模板',
    syntaxCheck: '语法检查',
    importFile: '导入文件',
    exportFile: '导出文件',
    contentRequired: '脚本内容不能为空',
    syntaxCheckFailed: '语法检查失败，请检查脚本内容',
    editMode: '编辑模式',
    createMode: '创建模式',
    lines: '行',
    characters: '字符',
    languages: {
      PYTHON: 'Python',
      JAVASCRIPT: 'JavaScript',
      GROOVY: 'Groovy',
      SHELL: 'Shell',
      BASH: 'Bash',
      SQL: 'SQL'
    },
    messages: {
      uploadSuccess: '脚本上传成功',
      uploadFailed: '脚本上传失败',
      updateSuccess: '脚本更新成功',
      updateFailed: '脚本更新失败',
      deleteConfirm: '确定要删除该脚本吗？',
      deleteSuccess: '脚本已删除',
      deleteFailed: '删除脚本失败',
      saveFailed: '保存脚本失败',
      loadFailed: '加载脚本失败'
    }
  },

  // 指令管理
  command: {
    title: '指令管理',
    description: '管理系统中的所有指令模板，支持创建、编辑、删除和查看指令详情',
    create: '创建指令',
    edit: '编辑指令',
    viewDetails: '指令详情',
    searchTitle: '筛选条件',
    commandName: '指令名称',
    commandCode: '指令代码',
    commandContent: '指令内容',
    commandCategory: '指令分类',
    vendor: '厂家',
    elementType: '网元类型',
    deviceType: '设备类型',
    osType: '操作系统类型',
    namePlaceholder: '请输入指令名称',
    codePlaceholder: '请输入指令代码',
    vendorPlaceholder: '请选择厂家',
    deleteConfirm: '确定删除这个指令吗？',
    messages: {
      createSuccess: '指令创建成功',
      updateSuccess: '指令更新成功',
      deleteSuccess: '指令已删除',
      loadFailed: '加载指令列表失败',
      deleteFailed: '删除指令失败',
      saveFailed: '保存指令失败'
    }
  },

  // 标签管理
  tag: {
    title: '标签管理',
    create: '创建标签',
    edit: '编辑标签',
    tagList: '标签列表',
    tagName: '标签名称',
    tagDescription: '标签描述',
    tagCategory: '标签分类',
    newCategory: '+ 创建新分类',
    categoryPlaceholder: '输入新分类名称',
    noTags: '暂无标签',
    selectCategory: '请选择分类',
    scriptCount: '脚本数量',
    jobTemplateCount: '任务模板数量',
    messages: {
      createSuccess: '标签创建成功',
      updateSuccess: '标签更新成功',
      deleteSuccess: '标签已删除',
      loadFailed: '加载标签失败',
      loadCategoryFailed: '加载分类失败',
      deleteFailed: '删除标签失败',
      saveFailed: '保存标签失败',
      deleteConfirm: '确定要删除该标签吗？',
      selectCategoryFirst: '请先选择一个分类',
      nameRequired: '标签名称是必填项'
    }
  },

  // 标签分类管理
  tagCategory: {
    title: '标签分类管理',
    create: '创建分类',
    edit: '编辑分类',
    code: '分类代码',
    name: '分类名称',
    searchPlaceholder: '搜索分类名称或代码',
    codeRequired: '分类代码是必填项',
    nameRequired: '分类名称是必填项',
    loadFailed: '加载标签分类失败',
    createSuccess: '标签分类创建成功',
    updateSuccess: '标签分类更新成功',
    deleteSuccess: '标签分类已删除',
    createFailed: '创建标签分类失败',
    updateFailed: '更新标签分类失败',
    deleteFailed: '删除标签分类失败'
  },

  // 脚本版本管理
  scriptVersion: {
    title: '脚本版本管理',
    create: '创建版本',
    edit: '编辑版本',
    code: '版本代码',
    name: '版本名称',
    scriptId: '脚本ID',
    version: '版本号',
    content: '脚本内容',
    searchPlaceholder: '搜索版本名称或代码',
    selectStatus: '请选择状态',
    codeRequired: '版本代码是必填项',
    nameRequired: '版本名称是必填项',
    scriptIdRequired: '脚本ID是必填项',
    versionRequired: '版本号是必填项',
    loadFailed: '加载脚本版本失败',
    createSuccess: '脚本版本创建成功',
    updateSuccess: '脚本版本更新成功',
    deleteSuccess: '脚本版本已删除',
    createFailed: '创建脚本版本失败',
    updateFailed: '更新脚本版本失败',
    deleteFailed: '删除脚本版本失败',
    status: {
      active: '激活',
      inactive: '未激活',
      draft: '草稿'
    }
  },

  // 模板步骤管理
  jobTemplateStep: {
    title: '模板步骤管理',
    create: '创建步骤',
    edit: '编辑步骤',
    jobTemplateId: '作业模板ID',
    actionId: '动作ID',
    subJobTemplateId: '子作业模板ID',
    stepOrder: '步骤顺序',
    actionParameters: '动作参数',
    jobTemplateIdPlaceholder: '请输入作业模板ID',
    jobTemplateIdRequired: '作业模板ID是必填项',
    stepOrderRequired: '步骤顺序是必填项',
    loadFailed: '加载模板步骤失败',
    createSuccess: '模板步骤创建成功',
    updateSuccess: '模板步骤更新成功',
    deleteSuccess: '模板步骤已删除',
    createFailed: '创建模板步骤失败',
    updateFailed: '更新模板步骤失败',
    deleteFailed: '删除模板步骤失败'
  },

  // 系统监控
  monitoring: {
    title: '系统监控',
    overview: '监控概览',
    runningTasks: '运行中任务',
    pendingTasks: '待执行任务',
    cpuUsage: 'CPU使用率',
    memoryUsage: '内存使用率',
    systemStatus: '系统状态',
    taskTrend: '任务执行趋势',
    resourceUsage: '系统资源使用',
    chartPlaceholder: '图表将在此处显示',
    actionExecutionStats: '动作执行统计',
    deviceExecutionStats: '设备执行统计',
    networkElementExecutionStats: '网元执行统计',
    clusterExecutionStats: '集群执行统计',
    groupExecutionStats: '设备组执行统计',
    deviceExecutionDescription: '设备类型动作执行次数',
    networkElementExecutionDescription: '网元类型动作执行次数',
    clusterExecutionDescription: '集群类型动作执行次数',
    groupExecutionDescription: '设备组类型动作执行次数',
    services: {
      taskExecution: '任务执行服务',
      database: '数据库服务',
      messageQueue: '消息队列服务',
      fileStorage: '文件存储服务',
      monitoring: '监控服务',
      authentication: '认证服务'
    },
    serviceDescriptions: {
      taskExecution: '负责执行各种任务',
      database: '存储任务和日志数据',
      messageQueue: '处理任务分发',
      fileStorage: '存储脚本和配置文件',
      monitoring: '收集系统性能指标',
      authentication: '用户认证和权限管理'
    }
  },

  // 执行日志
  log: {
    title: '执行日志',
    taskId: '任务ID',
    taskIdPlaceholder: '输入任务ID',
    allStatus: '全部',
    clearFilter: '清除筛选',
    noLogs: '暂无日志',
    executionTime: '执行时间',
    duration: '耗时',
    status: {
      SUCCESS: '成功',
      FAILED: '失败',
      RUNNING: '执行中'
    }
  },

  // 分页
  pagination: {
    previous: '上一页',
    next: '下一页',
    page: '第 {current} 页',
    total: '共 {total} 页',
    pageOf: '第 {current} 页 / 共 {total} 页',
    totalItems: '共 {total} 条记录'
  },

  // 表单验证
  validation: {
    required: '此字段为必填项',
    nameRequired: '名称不能为空',
    descriptionRequired: '描述不能为空',
    typeRequired: '类型不能为空',
    contentRequired: '内容不能为空',
    invalidFormat: '格式不正确',
    invalidJson: '请输入有效的JSON格式'
  },

  // 系统更新
  system: {
    updateTitle: '系统更新',
    updateContent: '检测到新版本，是否立即更新？',
    updateCancel: '稍后更新',
    updateConfirm: '立即更新'
  },

  // 错误消息
  error: {
    loadFailed: '加载失败',
    networkError: '网络错误，请检查网络连接',
    serverError: '服务器错误，请稍后重试',
    unauthorized: '未授权访问',
    forbidden: '访问被禁止',
    notFound: '资源未找到',
    timeout: '请求超时',
    unknown: '未知错误'
  }
} as const