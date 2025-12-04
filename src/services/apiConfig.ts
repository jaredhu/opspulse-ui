// API配置文件
export const API_ENDPOINTS = {
  // 标签相关接口
  TAGS: '/tags',
  TAG_BY_ID: (id: string) => `/tags/${id}`,
  TAGS_BY_CATEGORY: (categoryId: string) => `/tags/category/${categoryId}`,

  // 作业模板相关接口
  JOB_TEMPLATES: '/job-templates',
  JOB_TEMPLATE_BY_ID: (id: string) => `/job-templates/${id}`,
  JOB_TEMPLATES_BY_TYPE: (type: string) => `/job-templates/type/${type}`,
  JOB_TEMPLATES_BY_TAG: (tagId: string) => `/job-templates/tag/${tagId}`,

  // 动作模板相关接口
  ACTION_TEMPLATES: '/action-templates',
  ACTION_TEMPLATE_BY_ID: (id: string) => `/action-templates/${id}`,
  ACTION_TEMPLATES_BY_TYPE: (type: string) => `/action-templates/type/${type}`,
  ACTION_TEMPLATES_BY_CATEGORY: (category: string) => `/action-templates/category/${category}`,
  ACTION_TEMPLATE_BY_CODE: (code: string) => `/action-templates/template-code/${code}`,
  ACTION_TEMPLATE_BY_NAME: (name: string) => `/action-templates/name/${name}`,
  ACTION_TEMPLATES_BY_BUILTIN: (builtin: boolean) => `/action-templates/builtin/${builtin}`,

  // 脚本相关接口
  SCRIPTS: '/scripts',
  SCRIPT_BY_ID: (id: string) => `/scripts/${id}`,
  SCRIPTS_SEARCH: (params: { keyword?: string; language?: string; tagId?: string }) => {
    const searchParams = new URLSearchParams();
    if (params.keyword) searchParams.append('keyword', params.keyword);
    if (params.language) searchParams.append('language', params.language);
    if (params.tagId) searchParams.append('tagId', params.tagId);
    return `/scripts/search?${searchParams.toString()}`;
  },

  // 任务相关接口
  TASKS: '/tasks',
  TASK_BY_ID: (id: string) => `/tasks/${id}`,
  TASK_EXECUTE: (id: string) => `/tasks/${id}/execute`,
  TASK_STATUS: (id: string) => `/job-execution/task/${id}/status`,

  // 执行日志相关接口
  EXECUTION_LOGS: '/execution-logs',
  EXECUTION_LOG_BY_ID: (id: string) => `/execution-logs/${id}`,
  EXECUTION_LOGS_BY_TASK_ID: (taskId: string) => `/execution-logs/task-id/${taskId}`,
  EXECUTION_LOGS_BY_STATUS: (status: string) => `/execution-logs/status/${status}`,

  // 分类相关接口
  TAG_CATEGORIES: '/tag-categories',
  TAG_CATEGORY_BY_ID: (id: string) => `/tag-categories/${id}`,
  TAG_CATEGORIES_SEARCH: (keyword: string) => `/tag-categories/search?keyword=${keyword}`,

  // 作业模板步骤相关接口
  JOB_TEMPLATE_STEPS: '/job-template-steps',
  JOB_TEMPLATE_STEPS_BY_JOB_TEMPLATE_ID: (jobTemplateId: string) => `/job-template-steps/job-template/${jobTemplateId}`,
  JOB_TEMPLATE_STEPS_WITH_ACTION_TEMPLATE_BY_JOB_TEMPLATE_ID: (jobTemplateId: string) => `/job-template-steps/job-template/${jobTemplateId}/with-action-template`,
  JOB_TEMPLATE_STEP_BY_ID: (id: string) => `/job-template-steps/${id}`,

  // 动作执行相关接口
  ACTION_EXECUTIONS: '/action-executions',
  
  // 脚本版本相关接口
  SCRIPT_VERSIONS: '/script-versions',
  SCRIPT_VERSION_BY_ID: (id: string) => `/script-versions/${id}`,
  SCRIPT_VERSIONS_BY_SCRIPT_ID: (scriptId: string) => `/script-versions/script/${scriptId}`,
  
  // 命令相关接口
  COMMANDS: '/commands',
  COMMAND_BY_ID: (id: string) => `/commands/${id}`,
  
  // 任务执行相关接口
  TASK_EXECUTIONS: '/task-executions',
  TASK_EXECUTION_BY_ID: (id: string) => `/task-executions/${id}`,
  TASK_EXECUTIONS_BY_TASK_ID: (taskId: string) => `/task-executions/task/${taskId}`,
  RETRY_TASK_EXECUTION: (id: string) => `/task-executions/${id}/retry`,
  CANCEL_TASK_EXECUTION: (id: string) => `/task-executions/${id}/cancel`,
  
  // 系统监控相关接口
  SYSTEM_MONITORING: '/monitoring',
  EXECUTE_SAMPLE_TASK: '/monitoring/execute-sample-task',
};

export default API_ENDPOINTS;