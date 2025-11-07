<template>
  <div class="job-detail" v-if="job">
    <h2>{{ job.title }}</h2>
    <div class="meta">{{ job.company }} · {{ job.location }} · {{ job.salary }}</div>
    <p class="desc">{{ job.description }}</p>
    <div class="actions">
      <router-link to="/jobs">返回职位列表</router-link>
      <router-link to="/post" class="post-link">发布职位</router-link>
    </div>
  </div>
  <div v-else class="not-found">职位未找到。</div>
</template>

<script>
import { getJob } from '@/services/api'

export default {
  name: 'JobDetail',
  data() {
    return { job: null }
  },
  created() {
    const id = this.$route.params.id
    this.job = getJob(id)
  }
}
</script>

<style scoped>
.job-detail{max-width:800px;margin:20px auto;padding:16px;border:1px solid #eee;border-radius:6px}
.meta{color:#666;margin-top:6px}
.desc{margin-top:12px}
.actions{margin-top:16px}
.post-link{margin-left:12px;color:#42b983}
.not-found{color:#999;text-align:center;margin-top:40px}
</style>
