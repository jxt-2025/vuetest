<template>
  <div class="jobs-page">
    <h2>职位列表</h2>
    <div class="controls">
      <input v-model="q" @keyup.enter="onSearch" placeholder="搜索职位/公司/地点" />
      <button @click="onSearch">搜索</button>
      <router-link to="/post" class="post-btn">发布职位</router-link>
    </div>

    <div v-if="filtered.length === 0" class="empty">没有找到职位。</div>
    <JobCard v-for="j in filtered" :key="j.id" :job="j" />
  </div>
</template>

<script>
import { getJobs } from '@/services/api'
import JobCard from '@/components/JobCard.vue'

export default {
  name: 'JobsView',
  components: { JobCard },
  data() {
    return { jobs: [], q: '', filtered: [] }
  },
  created() {
    this.jobs = getJobs()
    // if there's a query param, use it
    const q = (this.$route.query.q || '').trim()
    this.q = q
    this.filter()
  },
  watch: {
    // if route query changes, update
    '$route.query.q'(val) {
      this.q = (val || '').trim()
      this.filter()
    }
  },
  methods: {
    filter() {
      const s = (this.q || '').toLowerCase().trim()
      if (!s) { this.filtered = this.jobs; return }
      this.filtered = this.jobs.filter(j =>
        (j.title + ' ' + j.company + ' ' + j.location).toLowerCase().includes(s)
      )
    },
    onSearch() {
      this.$router.replace({ path: '/jobs', query: { q: this.q } })
    }
  }
}
</script>

<style scoped>
.jobs-page{max-width:900px;margin:0 auto;text-align:left;padding:20px}
.controls{display:flex;gap:8px;align-items:center;margin-bottom:12px}
.controls input{flex:1;padding:8px;border:1px solid #ddd;border-radius:4px}
.controls button{padding:8px 12px;border-radius:4px;border:0;background:#42b983;color:#fff}
.post-btn{margin-left:8px;text-decoration:none;color:#42b983}
.empty{color:#999}
</style>
