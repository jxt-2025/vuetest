<template>
  <div class="job-card">
    <router-link :to="`/jobs/${job.id}`" class="title">{{ job.title }}</router-link>
    <div class="meta">{{ job.company }} · {{ job.location }} · {{ job.salary }}</div>
    <p class="desc">{{ job.description }}</p>
  </div>
</template>

<script>
export default {
  name: 'JobCard',
  props: { job: { type: Object, required: true } }
}
</script>

<style scoped>
.job-card{border:1px solid #eaeaea;padding:12px;margin-bottom:12px;border-radius:4px;text-align:left}
.job-card .title{font-weight:600;color:#42b983;text-decoration:none}
.job-card .meta{color:#666;font-size:13px;margin-top:4px}
.job-card .desc{margin-top:8px;color:#333}
</style>
