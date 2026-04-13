<script setup lang="ts">
const pages = ['Pifu', 'Kaigong', 'Zhongqi', 'Junshou', 'JieXiang', 'Zonghe'];
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back" @click="$router.push('/')">←</span>
        <h2>模块开发中</h2>
      </div>
    </div>
    <div class="empty-state">
      <div class="empty-icon">⚙️</div>
      <div style="font-size:13px;color:var(--text-muted);">该模块正在迁移至Vue3框架...</div>
      <el-button type="primary" size="small" @click="$router.push('/')" style="margin-top:16px;">返回首页</el-button>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; }
.page-header { padding: 14px 20px 10px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; background: #fff; flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }
.page-back { color: var(--text-muted); cursor: pointer; font-size: 16px; }

.empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; gap: 12px; color: var(--text-muted); flex: 1; }
.empty-icon { width: 60px; height: 60px; background: #F3EDE6; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; }
</style>
