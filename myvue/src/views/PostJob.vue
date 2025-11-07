<template>
  <div class="post-job">
    <h2>发布职位</h2>
    <form @submit.prevent="submit">
      <div><input v-model="title" placeholder="职位名称 (必填)" required /></div>
      <div><input v-model="company" placeholder="公司 (必填)" required /></div>
      <div><input v-model="location" placeholder="地点" /></div>
      <div><input v-model="salary" placeholder="薪资" /></div>
      <div><textarea v-model="description" placeholder="职位描述"></textarea></div>
      <div class="actions">
        <button type="submit">发布</button>
        <router-link to="/jobs" class="cancel">取消</router-link>
      </div>
    </form>
  </div>
</template>

<script>
import { createJob } from '@/services/api'

export default {
  name: 'PostJob',
  data() {
    return { title: '', company: '', location: '', salary: '', description: '' }
  },
  methods: {
    submit() {
      if (!this.title || !this.company) return
      createJob({ title: this.title, company: this.company, location: this.location, salary: this.salary, description: this.description })
      this.$router.push('/jobs')
    }
  }
}
</script>

<style scoped>
.post-job{max-width:720px;margin:20px auto;text-align:left}
.post-job input, .post-job textarea{width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;margin-bottom:8px}
.post-job button{padding:8px 12px;background:#42b983;color:#fff;border:0;border-radius:4px}
.post-job .cancel{margin-left:12px;color:#999}
</style>
