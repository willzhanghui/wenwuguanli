<script setup lang="ts">
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAppStore } from '../store/app';

const router = useRouter();
const route = useRoute();
const appStore = useAppStore();

const navItems = [
  { label: '首页', id: 'home', path: '/' },
  { label: '计划/立项', id: 'liXiang', path: '/liXiang' },
  { label: '设计方案', id: 'sheJi', path: '/sheJi' },
  { label: '方案批复', id: 'pifu', path: '/pifu' },
  { label: '核准及备案', id: 'hezhun', path: '/hezhun' },
  { label: '开工备案', id: 'kaigong', path: '/kaigong' },
  { label: '中期检查', id: 'zhongqi', path: '/zhongqi' },
  { label: '竣工验收', id: 'junshou', path: '/junshou' },
  { label: '结项', id: 'jieXiang', path: '/jieXiang' },
  { label: '项目经费', id: 'jingfei', path: '/jingfei' },
  { label: '综合', id: 'zonghe', path: '/zonghe' },
  { label: '地图', id: 'map', path: '/map' },
];

const activeId = computed(() => {
  const item = navItems.find(item => route.path === item.path);
  return item ? item.id : 'home';
});

const navigate = (item: typeof navItems[0]) => {
  appStore.setCurrentPage(item.id);
  router.push(item.path);
};

defineEmits(['toggle-notify']);
</script>

<template>
  <nav class="top-nav">
    <div class="nav-logo">
      <div class="nav-logo-icon">🏛️</div>
      <div>
        <div class="nav-logo-text">V2项目管理系统</div>
      </div>
    </div>
    <div class="nav-items">
      <div 
        v-for="item in navItems" 
        :key="item.id"
        class="nav-item" 
        :class="{ active: activeId === item.id }"
        @click="navigate(item)"
      >
        {{ item.label }}
      </div>
    </div>
    <div class="nav-right">
      <div class="nav-btn" style="position:relative;" @click="$emit('toggle-notify')">
        🔔<span class="nav-badge" style="position:absolute;top:-2px;right:-2px;font-size:9px;padding:1px 4px;">3</span>
      </div>
      <div class="nav-btn">⚡</div>
      <div class="nav-role">👥 选择角色 ▾</div>
      <div class="nav-avatar">璟</div>
    </div>
  </nav>
</template>

<style scoped>
.top-nav {
  height: var(--nav-h);
  background: linear-gradient(135deg, var(--brown-dark) 0%, var(--brown-mid) 100%);
  display: flex;
  align-items: center;
  gap: 0;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
  flex-shrink: 0;
}
.nav-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  min-width: 200px;
  border-right: 1px solid rgba(255,255,255,0.15);
}
.nav-logo-icon { width: 28px; height: 28px; background: var(--accent-gold); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 14px; }
.nav-logo-text { color: #fff; font-size: 13px; font-weight: 600; line-height: 1.3; }
.nav-items { display: flex; align-items: center; flex: 1; padding: 0 8px; gap: 2px; overflow-x: auto; }
.nav-item {
  color: rgba(255,255,255,0.75); padding: 6px 12px; border-radius: 4px;
  cursor: pointer; font-size: 13px; transition: all 0.15s; white-space: nowrap;
  position: relative;
}
.nav-item:hover { color: #fff; background: rgba(255,255,255,0.12); }
.nav-item.active { color: #fff; background: rgba(255,255,255,0.18); }
.nav-item.active::after { content:''; position:absolute; bottom:-1px; left:12px; right:12px; height:2px; background:var(--accent-gold); border-radius:2px; }
.nav-right { display: flex; align-items: center; gap: 8px; padding: 0 12px; }
.nav-badge { background: #EF4444; color: #fff; border-radius: 10px; padding: 2px 6px; font-size: 11px; font-weight: 600; }
.nav-btn { color: rgba(255,255,255,0.8); cursor: pointer; padding: 6px; border-radius: 4px; transition: all 0.15s; font-size: 15px; }
.nav-btn:hover { color: #fff; background: rgba(255,255,255,0.12); }
.nav-role { background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.25); border-radius: 4px; padding: 4px 10px; font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 6px; white-space: nowrap; }
.nav-avatar { width: 28px; height: 28px; background: var(--accent-gold); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: var(--brown-dark); cursor: pointer; }
</style>
