<script setup lang="ts">
defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close']);

const notifications = [
  {
    id: 1,
    title: '【待审批】钱亦石消防工程施工方案 核准申请',
    dept: '文物古迹处',
    time: '10分钟前',
    type: 'pending'
  },
  {
    id: 2,
    title: '【超时预警】仙佛寺石窟设计方案超期未审批',
    dept: '设计方案模块',
    time: '2小时前',
    type: 'warning'
  },
  {
    id: 3,
    title: '【证书到期】责任设计师陈某资质证书30天内到期',
    dept: '资质证书管理',
    time: '1天前',
    type: 'warning'
  }
];
</script>

<template>
  <div class="announce-panel" :class="{ open: isOpen }">
    <div class="announce-header">
      <div class="announce-title">待办通知</div>
      <div class="announce-close" @click="emit('close')">✕</div>
    </div>
    <div class="announce-body">
      <div 
        v-for="item in notifications" 
        :key="item.id"
        class="notify-item"
      >
        <div class="notify-content">
          <div class="notify-dot" :class="item.type"></div>
          <div>
            <div class="notify-item-title">{{ item.title }}</div>
            <div class="notify-item-meta">
              <span>{{ item.dept }}</span>
              <span>{{ item.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.announce-panel { 
  position: fixed; 
  right: 0; 
  top: var(--nav-h); 
  width: 340px; 
  height: calc(100vh - var(--nav-h)); 
  background: #fff; 
  border-left: 1px solid var(--brown-border); 
  z-index: 150; 
  transform: translateX(100%); 
  transition: transform 0.25s ease; 
  display: flex; 
  flex-direction: column; 
}
.announce-panel.open { transform: none; }
.announce-header { padding: 16px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; }
.announce-title { font-size: 14px; font-weight: 600; }
.announce-close { cursor: pointer; color: var(--text-muted); font-size: 18px; }
.announce-body { overflow-y: auto; flex: 1; }
.notify-item { padding: 12px 16px; border-bottom: 1px solid #F3EDE6; cursor: pointer; transition: background 0.15s; }
.notify-item:hover { background: var(--brown-ghost); }
.notify-content { display: flex; gap: 8px; align-items: flex-start; }
.notify-item-title { font-size: 13px; color: var(--text-primary); margin-bottom: 4px; }
.notify-item-meta { font-size: 11px; color: var(--text-muted); display: flex; gap: 8px; }
.notify-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; margin-top: 4px; }
.notify-dot.pending { background: var(--accent-red); }
.notify-dot.warning { background: var(--accent-orange); }
</style>
