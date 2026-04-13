<script setup lang="ts">
import { ref } from 'vue';

const activeFilter = ref('all');
const notifications = ref([
  {
    id: 1,
    title: '项目审批提醒',
    content: '您有一个新的项目“某古建筑修缮工程”待审批，请及时处理。',
    time: '2024-03-20 10:30',
    type: 'todo',
    unread: true
  },
  {
    id: 2,
    title: '资金拨付通知',
    content: '“某遗址保护项目”的第二期资金已成功拨付，金额：150.00万元。',
    time: '2024-03-19 15:45',
    type: 'info',
    unread: false
  },
  {
    id: 3,
    title: '系统维护公告',
    content: '系统将于本周六凌晨2:00-4:00进行例行维护，届时将无法访问。',
    time: '2024-03-18 09:00',
    type: 'warning',
    unread: false
  }
]);
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back">📢</span>
        <h2>通知公告</h2>
      </div>
      <div class="page-actions">
        <el-button size="small">全部已读</el-button>
        <el-button type="primary" size="small">发布公告</el-button>
      </div>
    </div>

    <div class="filter-bar">
      <div 
        v-for="f in ['all', 'todo', 'info', 'warning']" 
        :key="f"
        class="filter-item"
        :class="{ active: activeFilter === f }"
        @click="activeFilter = f"
      >
        {{ f === 'all' ? '全部' : f === 'todo' ? '待办' : f === 'info' ? '通知' : '警告' }}
      </div>
    </div>

    <div class="notify-list">
      <div 
        v-for="n in notifications" 
        :key="n.id" 
        class="notify-card"
        :class="{ unread: n.unread }"
      >
        <div class="notify-icon" :class="n.type">
          {{ n.type === 'todo' ? '📝' : n.type === 'info' ? 'ℹ️' : '⚠️' }}
        </div>
        <div class="notify-body">
          <div class="notify-header">
            <span class="notify-title">{{ n.title }}</span>
            <span class="notify-time">{{ n.time }}</span>
          </div>
          <div class="notify-content">{{ n.content }}</div>
        </div>
        <div class="notify-actions">
          <el-button link type="primary" size="small">查看</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; background: #f8f6f2; }
.page-header { padding: 14px 20px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; background: #fff; flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }

.filter-bar { padding: 0 20px; background: #fff; border-bottom: 1px solid var(--brown-border); display: flex; gap: 24px; flex-shrink: 0; }
.filter-item { padding: 12px 0; font-size: 13px; color: var(--text-secondary); cursor: pointer; position: relative; }
.filter-item.active { color: var(--brown-dark); font-weight: 600; }
.filter-item.active::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--brown-dark); }

.notify-list { padding: 20px; flex: 1; overflow: auto; display: flex; flex-direction: column; gap: 12px; }
.notify-card { background: #fff; border: 1px solid var(--brown-border); border-radius: 8px; padding: 16px; display: flex; gap: 16px; align-items: flex-start; transition: all 0.2s; }
.notify-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
.notify-card.unread { border-left: 4px solid var(--brown-dark); }

.notify-icon { width: 40px; height: 40px; border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
.notify-icon.todo { background: #fef3c7; }
.notify-icon.info { background: #dbeafe; }
.notify-icon.warning { background: #fee2e2; }

.notify-body { flex: 1; }
.notify-header { display: flex; justify-content: space-between; margin-bottom: 4px; }
.notify-title { font-size: 14px; font-weight: 600; color: var(--text-primary); }
.notify-time { font-size: 12px; color: var(--text-muted); }
.notify-content { font-size: 13px; color: var(--text-secondary); line-height: 1.5; }

.notify-actions { align-self: center; }
</style>
