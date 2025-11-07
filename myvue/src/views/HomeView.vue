<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero-inner">
        <h1>找工作 · 找人才</h1>
        <p class="tagline">连接优秀人才与优秀公司 — 简洁、快速、免费</p>
        <form class="search" @submit.prevent="onSearch">
          <input v-model="q" type="text" placeholder="输入职位、公司或地点，例如：前端、北京" />
          <button type="submit">搜索职位</button>
        </form>
        <div class="actions">
          <router-link to="/jobs" class="btn">查看全部职位</router-link>
          <router-link to="/post" class="btn btn-secondary">发布职位</router-link>
        </div>
      </div>
    </section>

    <section class="featured">
      <h2>热门职位</h2>
      <div v-if="featured.length === 0" class="empty">当前没有职位，去发布一个吧。</div>
      <ul class="jobs-list">
        <li v-for="job in featured" :key="job.id" class="job-item">
          <router-link :to="`/jobs/${job.id}`">
            <div class="title">{{ job.title }}</div>
            <div class="meta">{{ job.company }} · {{ job.location }} · {{ job.salary }}</div>
          </router-link>
        </li>
      </ul>
    </section>

    <section class="about">
      <h3>如何使用</h3>
      <ol>
        <li>在“职位”页查看或筛选职位。</li>
        <li>点击职位查看详情并与公司联系（示例站使用本地存储模拟数据）。</li>
        <li>用“发布职位”快速添加职位信息，信息会保存在浏览器 localStorage。</li>
      </ol>
    </section>
  </div>
</template>

<script>
// Simple local data access to keep HomeView independent of external services
const KEY = 'mock_jobs_v1'
function getJobs() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch (e) {
    return []
  }
}

export default {
  name: 'HomeView',
  data() {
    return {
      q: '',
      featured: []
    }
  },
  created() {
    // show the latest 5 jobs as featured
    const jobs = getJobs()
    this.featured = jobs.slice(0, 5)
  },
  methods: {
    onSearch() {
      const query = this.q && this.q.trim()
      if (!query) {
        this.$router.push('/jobs')
        return
      }
      // navigate to jobs page and carry query as a simple param
      this.$router.push({ path: '/jobs', query: { q: query } })
    }
  }
}
</script>

<style scoped>
.home-page{max-width:980px;margin:0 auto;padding:20px}
.hero{background:linear-gradient(135deg,#42b983 0%,#35495e 100%);color:#fff;border-radius:8px;padding:40px;margin-bottom:24px}
.hero-inner{max-width:760px;margin:0 auto;text-align:center}
.hero h1{font-size:36px;margin:0 0 8px}
.tagline{margin:0 0 18px;opacity:0.95}
.search{display:flex;gap:8px;justify-content:center;margin-bottom:12px}
.search input{flex:1;min-width:200px;padding:10px;border-radius:6px;border:0}
.search button{background:#fff;color:#35495e;padding:10px 16px;border-radius:6px;border:0;cursor:pointer}
.actions{margin-top:8px}
.btn{display:inline-block;padding:8px 14px;background:rgba(255,255,255,0.15);color:#fff;border-radius:6px;margin:6px;text-decoration:none}
.btn-secondary{background:transparent;border:1px solid rgba(255,255,255,0.2)}

.featured{margin:18px 0}
.jobs-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:10px}
.job-item{border:1px solid #e6e6e6;padding:12px;border-radius:6px}
.job-item a{display:block;color:inherit;text-decoration:none}
.job-item .title{font-weight:600;color:#35495e}
.job-item .meta{color:#666;font-size:13px;margin-top:6px}
.empty{color:#999}

.about{margin-top:20px;text-align:left}
.about ol{padding-left:20px}
</style>
