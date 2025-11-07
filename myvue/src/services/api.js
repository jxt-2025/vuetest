const KEY = 'mock_jobs_v1'

function seed() {
  if (!localStorage.getItem(KEY)) {
    const sample = [
      { id: '1', title: '前端工程师', company: '示例公司A', location: '北京', salary: '15k-25k', description: '负责 Vue 项目开发，熟悉 Vue2/3、Webpack、响应式开发。' },
      { id: '2', title: '后端工程师', company: '示例公司B', location: '上海', salary: '20k-30k', description: '负责 Node.js 服务端开发，熟悉 Express / Koa，了解数据库优化。' },
      { id: '3', title: '产品经理', company: '示例公司C', location: '远程', salary: '18k-28k', description: '负责产品需求整理与迭代，沟通能力强。' }
    ]
    localStorage.setItem(KEY, JSON.stringify(sample))
  }
}

seed()

export function getJobs() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function getJob(id) {
  return getJobs().find(j => j.id === id) || null
}

export function createJob(job) {
  const jobs = getJobs()
  job.id = String(Date.now())
  jobs.unshift(job)
  localStorage.setItem(KEY, JSON.stringify(jobs))
  return job
}

