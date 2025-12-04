// English (US) language pack
export default {
  // Brand
  brand: {
    title: 'BNMT Job Executor'
  },

  // Icon related text
  icon: {
    themeConfig: 'Theme Configuration',
    lang: 'Switch Language',
    themeSchema: 'Switch Theme',
    fullscreen: 'Fullscreen',
    fullscreenExit: 'Exit Fullscreen',
    collapse: 'Collapse Menu',
    expand: 'Expand Menu',
    reload: 'Reload'
  },

  // Common
  common: {
    create: 'Create',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    submit: 'Submit',
    search: 'Search',
    reset: 'Reset',
    refresh: 'Refresh',
    loading: 'Loading...',
    noData: 'No data',
    operation: 'Operation',
    name: 'Name',
    description: 'Description',
    createdDate: 'Created Date',
    lastModifiedDate: 'Last Modified Date',
    status: 'Status',
    type: 'Type',
    version: 'Version',
    actions: 'Actions',
    parameters: 'Parameters',
    config: 'Configuration',
    details: 'Details',
    tags: 'Tags',
    language: 'Language',
    content: 'Content',
    required: 'Required',
    optional: 'Optional',
    yes: 'Yes',
    no: 'No',
    success: 'Success',
    error: 'Error',
    warning: 'Warning',
    info: 'Info',
    previous: 'Previous',
    next: 'Next',
    complete: 'Complete',
    close: 'Close',
    notSet: 'Not Set',
    invalidDate: 'Invalid Date',
    notSpecified: 'Not Specified',
    duration: 'Duration',
    lines: 'Lines',
    characters: 'Characters',
    chinese: '中文',
    english: 'English'
  },

  // Page titles
  page: {
    home: 'Home',
    description: 'This is a powerful task execution management system that supports various task types and execution methods.',
    tip: 'Tip',
    tipDescription: 'You can start exploring the system\'s features from the left navigation menu.',
    welcome: 'Welcome to BNMT Job Executor'
  },

  // Navigation
  nav: {
    dashboard: 'Home',
    taskManager: 'Task Manager',
    taskList: 'Task List',
    templateManager: 'Task Template Management',
    actionTemplateManager: 'Action Template Management',
    scriptManager: 'Script Manager',
    scriptList: 'Script List',
    commandManager: 'Command Manager',
    systemMonitoring: 'System Monitoring',
    executionLogs: 'Execution Logs',
    tagManager: 'Tag Manager',
    tagList: 'Tag List',
    // New navigation items
    tagCategoryManager: 'Tag Category Management',
    scriptVersionManager: 'Script Version Management',
    templateStepManager: 'Template Step Management',
    testBlankLayout: 'Blank Layout Test',
    testIcon: 'Icon Test',
    testUserAvatar: 'UserAvatar Test',
    testUserAvatarComparison: 'UserAvatar Comparison Test',
    testTheme: 'Theme Test',
    testCssVars: 'CSS Variables Test',
    testThemeVars: 'Theme Variables Test',
    testSimpleTheme: 'Simple Theme Test',
    testCssVariables: 'CSS Variables Detailed Test',
    testLayoutBackground: 'Layout Background Color Test',
    testThemeAll: 'Full Area Theme Test',
    testThemeSimple: 'Simplified Theme Test',
    testMenuTheme: 'Menu Theme Test',
    logout: 'Logout',
    loginOrRegister: 'Login/Register'
  },

  // Dropdown menu
  dropdown: {
    closeCurrent: 'Close Current',
    closeOther: 'Close Others',
    closeLeft: 'Close Left',
    closeRight: 'Close Right',
    closeAll: 'Close All'
  },

  // Theme
  theme: {
    themeDrawerTitle: 'Theme Configuration',
    darkMode: 'Dark Mode',
    layoutMode: {
      title: 'Layout Mode',
      vertical: 'Vertical Mode',
      horizontal: 'Horizontal Mode',
      reverseHorizontalMix: 'Reverse Horizontal Mix'
    },
    themeColor: {
      title: 'Theme Color',
      primary: 'Primary Color',
      info: 'Info Color',
      success: 'Success Color',
      warning: 'Warning Color',
      error: 'Error Color',
      followPrimary: 'Follow Primary Color',
    },
    recommendColor: 'Recommended Colors',
    recommendColorDesc: 'Recommended colors from',
    pageFunTitle: 'Page Function',
    resetCacheStrategy: {
      title: 'Reset Cache Strategy',
      close: 'Close Page',
      refresh: 'Refresh Page'
    },
    scrollMode: {
      title: 'Scroll Mode',
      content: 'Content Scroll',
      wrapper: 'Wrapper Scroll'
    },
    page: {
      animate: 'Page Animation',
      mode: {
        title: 'Animation Mode',
        fade: 'Fade',
        slide: 'Slide'
      }
    },
    fixedHeaderAndTab: 'Fixed Header and Tab',
    header: {
      height: 'Header Height',
      breadcrumb: {
        visible: 'Breadcrumb Visible',
        showIcon: 'Show Breadcrumb Icon'
      },
      multilingual: {
        visible: 'Multilingual Visible'
      },
      globalSearch: {
        visible: 'Global Search Visible'
      }
    },
    tab: {
      visible: 'Tab Visible',
      cache: 'Tab Cache',
      height: 'Tab Height',
      mode: {
        title: 'Tab Mode',
        chrome: 'Chrome Style',
        button: 'Button Style'
      }
    },
    sider: {
      inverted: 'Sider Inverted',
      width: 'Sider Width',
      collapsedWidth: 'Collapsed Width',
      mixWidth: 'Mix Width',
      mixCollapsedWidth: 'Mix Collapsed Width',
      mixChildMenuWidth: 'Mix Child Menu Width'
    },
    footer: {
      visible: 'Footer Visible',
      fixed: 'Fixed Footer',
      height: 'Footer Height',
      right: 'Footer Right'
    },
    watermark: {
      visible: 'Watermark Visible',
      enableUserName: 'Enable Username',
      text: 'Watermark Text',
      textPlaceholder: 'BnmtJob'
    },
    themeSchema: {
      title: 'Theme Scheme',
      light: 'Light',
      dark: 'Dark',
      auto: 'Auto'
    },
    grayscale: 'Grayscale Mode',
    colourWeakness: 'Colour Weakness Mode',
    configOperation: {
      resetConfig: 'Reset Configuration',
      copyConfig: 'Copy Configuration',
      resetSuccessMsg: 'Reset configuration successfully',
      copySuccessMsg: 'Copy configuration successfully'
    }
  },

  // Task Management
  task: {
    title: 'Task Manager',
    create: 'Create Task',
    edit: 'Edit Task',
    execute: 'Execute',
    taskName: 'Task Name',
    taskDescription: 'Task Description',
    taskType: 'Task Type',
    cronExpression: 'CRON Expression',
    repeatCount: 'Repeat Count',
    repeatInterval: 'Repeat Interval (seconds)',
    allStatus: 'All Status',
    allTypes: 'All Types',
    searchPlaceholder: 'Search task name or description',
    totalTasks: 'Total {count} tasks',
    currentPage: 'Page {current}',
    totalPages: 'Total {total} pages',
    types: {
      CRON: 'CRON Task',
      REPEAT: 'Repeat Task',
      SCHEDULED: 'Scheduled Task',
      REALTIME: 'Real-time Task'
    },
    status: {
      PENDING: 'Pending',
      RUNNING: 'Running',
      COMPLETED: 'Completed',
      FAILED: 'Failed'
    },
    messages: {
      createSuccess: 'Task created successfully',
      createFailed: 'Failed to create task',
      deleteConfirm: 'Are you sure you want to delete this task?',
      deleteSuccess: 'Task deleted',
      deleteFailed: 'Failed to delete task',
      executeSuccess: 'Task executed successfully',
      executeFailed: 'Failed to execute task'
    }
  },

  // Task Execution Monitoring
  taskExecution: {
    title: 'Task Execution Monitoring',
    searchPlaceholder: 'Search task ID or template ID',
    taskIdPlaceholder: 'Task ID',
    jobTemplateIdPlaceholder: 'Job Template ID',
    allStatus: 'All Status',
    batchOperation: 'Batch Operation',
    totalExecutions: 'Total {count} execution records',
    currentPage: 'Page {current}',
    totalPages: 'Total {total} pages',
    executionId: 'Execution ID',
    taskId: 'Task ID',
    jobTemplateId: 'Job Template ID',
    jobTemplate: 'Job Template',
    progress: 'Progress',
    totalObjects: 'Total Objects',
    finishedObjects: 'Finished Objects',
    triggeredTime: 'Triggered Time',
    startTime: 'Start Time',
    endTime: 'End Time',
    retry: 'Retry',
    cancel: 'Cancel',
    logs: 'Logs',
    executionDetails: 'Execution Details',
    errorMessage: 'Error Message',
    errorCode: 'Error Code',
    executionLogs: 'Execution Logs',
    noLogs: 'No logs',
    status: {
      PENDING: 'Pending',
      RUNNING: 'Running',
      SUCCESS: 'Success',
      FAILED: 'Failed',
      CANCELLED: 'Cancelled'
    },
    messages: {
      loadFailed: 'Failed to load execution records',
      loadLogsFailed: 'Failed to load execution logs',
      retrySuccess: 'Retry request submitted',
      retryFailed: 'Failed to submit retry request',
      cancelSuccess: 'Cancel request submitted',
      cancelFailed: 'Failed to submit cancel request',
      selectItems: 'Please select records to operate on first',
      batchOperationNotImplemented: 'Batch operation function not implemented yet'
    }
  },

  // Action Execution Details
  actionExecution: {
    title: 'Action Execution Details',
    searchPlaceholder: 'Search action ID or execution object ID',
    taskExecutionIdPlaceholder: 'Task Execution ID',
    allStatus: 'All Status',
    allActionTypes: 'All Action Types',
    totalExecutions: 'Total {count} action execution records',
    currentPage: 'Page {current}',
    totalPages: 'Total {total} pages',
    executionId: 'Execution ID',
    actionId: 'Action ID',
    taskExecutionId: 'Task Execution ID',
    executionObject: 'Execution Object',
    executionObjectId: 'Execution Object ID',
    executionObjectType: 'Execution Object Type',
    actionType: 'Action Type',
    startTime: 'Start Time',
    endTime: 'End Time',
    retry: 'Retry',
    skip: 'Skip',
    executionDetails: 'Action Execution Details',
    retryCount: 'Retry Count',
    resultCode: 'Result Code',
    resultMessage: 'Result Message',
    resultData: 'Result Data',
    tabs: {
      basic: 'Basic Information',
      params: 'Parameter Information',
      result: 'Execution Result'
    },
    status: {
      PENDING: 'Pending',
      RUNNING: 'Running',
      SUCCESS: 'Success',
      FAILED: 'Failed',
      CANCELLED: 'Cancelled',
      SKIPPED: 'Skipped'
    },
    types: {
      COMMAND: 'Command',
      SCRIPT: 'Script',
      HTTP: 'HTTP Request',
      SQL: 'SQL Query',
      FILE: 'File Operation'
    },
    messages: {
      loadFailed: 'Failed to load action execution records',
      retrySuccess: 'Retry request submitted',
      retryFailed: 'Failed to submit retry request',
      skipSuccess: 'Skip request submitted',
      skipFailed: 'Failed to submit skip request'
    }
  },

  // Template Management
  template: {
    title: 'Task Template Management',
    create: 'Create Template',
    edit: 'Edit Template',
    templateName: 'Template Name',
    templateDescription: 'Template Description',
    templateType: 'Template Type',
    targetType: 'Target Type',
    globalParams: 'Global Parameter Configuration',
    actionConfig: 'Action Configuration',
    atomicTemplates: 'Atomic Templates',
    configParams: 'Configuration Parameters',
    allTypes: 'All Types',
    allTags: 'All Tags',
    searchPlaceholder: 'Search template name or description',
    totalTemplates: 'Total {count} templates',
    actionCount: 'Action Count',
    paramName: 'Parameter Name',
    paramValue: 'Parameter Value',
    addParam: 'Add Parameter',
    step: 'Step',
    moveUp: 'Move Up',
    moveDown: 'Move Down',
    paramConfig: 'Parameter Configuration',
    paramValuePlaceholder: 'Please enter parameter value',
    selectActionTemplate: 'Select Action Template',
    addStep: 'Add Step',
    selectAtomicTemplates: 'Select Atomic Templates',
    configPlaceholder: 'JSON format configuration parameters',
    basicInfo: 'Basic Information',
    types: {
      ATOMIC: 'Atomic Template',
      COMPOSITE: 'Composite Template'
    },
    targetTypes: {
      DEVICE: 'Device',
      NETWORK_ELEMENT: 'Network Element',
      CLUSTER: 'Cluster',
      GROUP: 'Device Group'
    },
    messages: {
      createSuccess: 'Template created successfully',
      createFailed: 'Failed to create template',
      updateSuccess: 'Template updated successfully',
      updateFailed: 'Failed to update template',
      deleteConfirm: 'Are you sure you want to delete this template?',
      deleteSuccess: 'Template deleted',
      deleteFailed: 'Failed to delete template',
      loadFailed: 'Failed to load templates',
      loadTagsFailed: 'Failed to load tags',
      loadAtomicTemplatesFailed: 'Failed to load atomic templates'
    }
  },

  // Action Template Management
  actionTemplate: {
    title: 'Action Template Management',
    create: 'Create Template',
    edit: 'Edit Template',
    templateDetails: 'Template Details',
    code: 'Template Code',
    actionType: 'Action Type',
    category: 'Category',
    isBuiltin: 'Is Built-in',
    allTypes: 'All Types',
    allCategories: 'All Categories',
    builtin: 'System Built-in',
    custom: 'User Custom',
    selectType: 'Please select action type',
    selectCategory: 'Please select category',
    searchPlaceholder: 'Search template name or code',
    totalTemplates: 'Total {count} templates',
    currentPage: 'Page {current}',
    totalPages: 'Total {total} pages',
    configPlaceholder: 'Please enter configuration content',
    types: {
      COMMAND: 'Command',
      SCRIPT: 'Script',
      HTTP: 'HTTP Request',
      SQL: 'SQL Query',
      FILE: 'File Operation'
    },
    categories: {
      NETWORK: 'Network',
      SYSTEM: 'System',
      DATABASE: 'Database',
      FILE: 'File',
      MONITOR: 'Monitor',
      SECURITY: 'Security',
      SNMP: 'SNMP',
      KAFKA: 'Kafka'
    },
    messages: {
      createSuccess: 'Action template created successfully',
      updateSuccess: 'Action template updated successfully',
      deleteSuccess: 'Action template deleted',
      loadFailed: 'Failed to load action templates',
      deleteFailed: 'Failed to delete action template',
      saveFailed: 'Failed to save action template',
      deleteConfirm: 'Are you sure you want to delete this action template?'
    }
  },

  // Script Management
  script: {
    title: 'Script Management',
    create: 'Upload Script',
    edit: 'Edit Script',
    scriptName: 'Script Name',
    scriptDescription: 'Script Description',
    scriptLanguage: 'Script Language',
    scriptContent: 'Script Content',
    scriptVersion: 'Script Version',
    allLanguages: 'All Languages',
    searchPlaceholder: 'Search script name or description',
    totalScripts: 'Total {count} scripts',
    contentPlaceholder: 'Enter script content',
    syntaxCheckPassed: 'Syntax check passed',
    indentationMixed: 'Mixed tab and space indentation',
    bracesMismatch: 'Braces mismatch',
    sqlSuggestion: 'Suggestion: SQL script should contain basic SQL statements',
    basicInfo: 'Basic Information',
    namePlaceholder: 'Please enter script name',
    descriptionPlaceholder: 'Please enter script description',
    languagePlaceholder: 'Please select script language',
    insertTemplate: 'Insert Template',
    syntaxCheck: 'Syntax Check',
    importFile: 'Import File',
    exportFile: 'Export File',
    contentRequired: 'Script content cannot be empty',
    syntaxCheckFailed: 'Syntax check failed, please check script content',
    editMode: 'Edit Mode',
    createMode: 'Create Mode',
    lines: 'Lines',
    characters: 'Characters',
    languages: {
      PYTHON: 'Python',
      JAVASCRIPT: 'JavaScript',
      GROOVY: 'Groovy',
      SHELL: 'Shell',
      BASH: 'Bash',
      SQL: 'SQL'
    },
    messages: {
      uploadSuccess: 'Script uploaded successfully',
      uploadFailed: 'Failed to upload script',
      updateSuccess: 'Script updated successfully',
      updateFailed: 'Failed to update script',
      deleteConfirm: 'Are you sure you want to delete this script?',
      deleteSuccess: 'Script deleted',
      deleteFailed: 'Failed to delete script',
      saveFailed: 'Failed to save script',
      loadFailed: 'Failed to load script'
    }
  },

  // Command Management
  command: {
    title: 'Command Management',
    description: 'Manage all command templates in the system, supporting creation, editing, deletion and viewing command details',
    create: 'Create Command',
    edit: 'Edit Command',
    viewDetails: 'Command Details',
    searchTitle: 'Filter Conditions',
    commandName: 'Command Name',
    commandCode: 'Command Code',
    commandContent: 'Command Content',
    commandCategory: 'Command Category',
    vendor: 'Vendor',
    elementType: 'Element Type',
    deviceType: 'Device Type',
    osType: 'OS Type',
    namePlaceholder: 'Please enter command name',
    codePlaceholder: 'Please enter command code',
    vendorPlaceholder: 'Please select vendor',
    deleteConfirm: 'Are you sure to delete this command?',
    messages: {
      createSuccess: 'Command created successfully',
      updateSuccess: 'Command updated successfully',
      deleteSuccess: 'Command deleted',
      loadFailed: 'Failed to load command list',
      deleteFailed: 'Failed to delete command',
      saveFailed: 'Failed to save command'
    }
  },

  // Tag Management
  tag: {
    title: 'Tag Management',
    create: 'Create Tag',
    edit: 'Edit Tag',
    tagList: 'Tag List',
    tagName: 'Tag Name',
    tagDescription: 'Tag Description',
    tagCategory: 'Tag Category',
    newCategory: '+ Create New Category',
    categoryPlaceholder: 'Enter new category name',
    noTags: 'No tags',
    selectCategory: 'Please select category',
    scriptCount: 'Script Count',
    jobTemplateCount: 'Job Template Count',
    messages: {
      createSuccess: 'Tag created successfully',
      updateSuccess: 'Tag updated successfully',
      deleteSuccess: 'Tag deleted',
      loadFailed: 'Failed to load tags',
      loadCategoryFailed: 'Failed to load categories',
      deleteFailed: 'Failed to delete tag',
      saveFailed: 'Failed to save tag',
      deleteConfirm: 'Are you sure you want to delete this tag?',
      selectCategoryFirst: 'Please select a category first',
      nameRequired: 'Tag name is required'
    }
  },

  // Tag Category Management
  tagCategory: {
    title: 'Tag Category Management',
    create: 'Create Category',
    edit: 'Edit Category',
    code: 'Category Code',
    name: 'Category Name',
    searchPlaceholder: 'Search category name or code',
    codeRequired: 'Category code is required',
    nameRequired: 'Category name is required',
    loadFailed: 'Failed to load tag categories',
    createSuccess: 'Tag category created successfully',
    updateSuccess: 'Tag category updated successfully',
    deleteSuccess: 'Tag category deleted',
    createFailed: 'Failed to create tag category',
    updateFailed: 'Failed to update tag category',
    deleteFailed: 'Failed to delete tag category'
  },

  // Script Version Management
  scriptVersion: {
    title: 'Script Version Management',
    create: 'Create Version',
    edit: 'Edit Version',
    code: 'Version Code',
    name: 'Version Name',
    scriptId: 'Script ID',
    version: 'Version Number',
    content: 'Script Content',
    searchPlaceholder: 'Search version name or code',
    selectStatus: 'Please select status',
    codeRequired: 'Version code is required',
    nameRequired: 'Version name is required',
    scriptIdRequired: 'Script ID is required',
    versionRequired: 'Version number is required',
    loadFailed: 'Failed to load script versions',
    createSuccess: 'Script version created successfully',
    updateSuccess: 'Script version updated successfully',
    deleteSuccess: 'Script version deleted',
    createFailed: 'Failed to create script version',
    updateFailed: 'Failed to update script version',
    deleteFailed: 'Failed to delete script version',
    status: {
      active: 'Active',
      inactive: 'Inactive',
      draft: 'Draft'
    }
  },

  // Template Step Management
  jobTemplateStep: {
    title: 'Template Step Management',
    create: 'Create Step',
    edit: 'Edit Step',
    jobTemplateId: 'Job Template ID',
    actionId: 'Action ID',
    subJobTemplateId: 'Sub Job Template ID',
    stepOrder: 'Step Order',
    actionParameters: 'Action Parameters',
    jobTemplateIdPlaceholder: 'Please enter job template ID',
    jobTemplateIdRequired: 'Job template ID is required',
    stepOrderRequired: 'Step order is required',
    loadFailed: 'Failed to load template steps',
    createSuccess: 'Template step created successfully',
    updateSuccess: 'Template step updated successfully',
    deleteSuccess: 'Template step deleted',
    createFailed: 'Failed to create template step',
    updateFailed: 'Failed to update template step',
    deleteFailed: 'Failed to delete template step'
  },

  // System Monitoring
  monitoring: {
    title: 'System Monitoring',
    overview: 'Monitoring Overview',
    runningTasks: 'Running Tasks',
    pendingTasks: 'Pending Tasks',
    cpuUsage: 'CPU Usage',
    memoryUsage: 'Memory Usage',
    systemStatus: 'System Status',
    taskTrend: 'Task Execution Trend',
    resourceUsage: 'System Resource Usage',
    chartPlaceholder: 'Chart will be displayed here',
    actionExecutionStats: 'Action Execution Statistics',
    deviceExecutionStats: 'Device Execution Statistics',
    networkElementExecutionStats: 'Network Element Execution Statistics',
    clusterExecutionStats: 'Cluster Execution Statistics',
    groupExecutionStats: 'Device Group Execution Statistics',
    deviceExecutionDescription: 'Device type action execution count',
    networkElementExecutionDescription: 'Network element type action execution count',
    clusterExecutionDescription: 'Cluster type action execution count',
    groupExecutionDescription: 'Device group type action execution count',
    services: {
      taskExecution: 'Task Execution Service',
      database: 'Database Service',
      messageQueue: 'Message Queue Service',
      fileStorage: 'File Storage Service',
      monitoring: 'Monitoring Service',
      authentication: 'Authentication Service'
    },
    serviceDescriptions: {
      taskExecution: 'Responsible for executing various tasks',
      database: 'Stores task and log data',
      messageQueue: 'Handles task distribution',
      fileStorage: 'Stores scripts and configuration files',
      monitoring: 'Collects system performance metrics',
      authentication: 'User authentication and permission management'
    }
  },

  // Execution Logs
  log: {
    title: 'Execution Logs',
    taskId: 'Task ID',
    taskIdPlaceholder: 'Enter task ID',
    allStatus: 'All',
    clearFilter: 'Clear Filter',
    noLogs: 'No logs',
    executionTime: 'Execution Time',
    duration: 'Duration',
    status: {
      SUCCESS: 'Success',
      FAILED: 'Failed',
      RUNNING: 'Running'
    }
  },

  // Pagination
  pagination: {
    previous: 'Previous',
    next: 'Next',
    page: 'Page {current}',
    total: 'Total {total} pages',
    pageOf: 'Page {current} / Total {total} pages',
    totalItems: 'Total {total} records'
  },

  // Form Validation
  validation: {
    required: 'This field is required',
    nameRequired: 'Name cannot be empty',
    descriptionRequired: 'Description cannot be empty',
    typeRequired: 'Type cannot be empty',
    contentRequired: 'Content cannot be empty',
    invalidFormat: 'Invalid format',
    invalidJson: 'Please enter valid JSON format'
  },

  // System Update
  system: {
    updateTitle: 'System Update',
    updateContent: 'A new version is available. Update now?',
    updateCancel: 'Later',
    updateConfirm: 'Update Now'
  },

  // Error Messages
  error: {
    loadFailed: 'Load failed',
    networkError: 'Network error, please check network connection',
    serverError: 'Server error, please try again later',
    unauthorized: 'Unauthorized access',
    forbidden: 'Access forbidden',
    notFound: 'Resource not found',
    timeout: 'Request timeout',
    unknown: 'Unknown error'
  }
} as const