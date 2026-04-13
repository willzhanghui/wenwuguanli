<script setup lang="ts">
import { useAppStore } from '../store/app';

const appStore = useAppStore();

const dotColors: Record<string, string> = {
  guoBao: '#F59E0B', shengBao: '#8B5CF6', kYiDong: '#10B981',
  gjSheji: '#F59E0B', sbSheji: '#8B5CF6', kydSheji: '#10B981', sjSheji: '#3B82F6',
};

const sidebarClick = (id: string) => {
  // Simple flat toggle for now, can be expanded for nested
  appStore.currentSidebarItems.forEach(item => {
    if (item.id === id) item.active = true;
    else item.active = false;
    if (item.children) {
      item.children.forEach(child => {
        if (child.id === id) child.active = true;
        else child.active = false;
      });
    }
  });
};
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-group">
      <template v-for="item in appStore.currentSidebarItems" :key="item.id">
        <div 
          class="sidebar-item" 
          :class="{ active: item.active }"
          @click="sidebarClick(item.id)"
        >
          <span 
            v-if="dotColors[item.id]" 
            class="dot" 
            :style="{ background: dotColors[item.id] }"
          ></span>
          <span v-else style="width:8px;flex-shrink:0;"></span>
          <span>{{ item.label }}</span>
          <span v-if="item.badge" class="badge-dot"></span>
          <el-icon v-if="item.children" class="arrow-icon"><ArrowDown /></el-icon>
        </div>
        
        <div v-if="item.children" class="sidebar-children">
          <div 
            v-for="child in item.children" 
            :key="child.id"
            class="sidebar-item child"
            :class="{ active: child.active }"
            @click="sidebarClick(child.id)"
          >
            <span class="dot-small"></span>
            <span>{{ child.label }}</span>
          </div>
        </div>
      </template>
      <div class="sidebar-add">＋ 新建</div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar { 
  width: 200px; 
  background: var(--bg-sidebar); 
  border-right: 1px solid var(--brown-border); 
  display: flex; 
  flex-direction: column; 
  overflow-y: auto; 
  flex-shrink: 0; 
}
.sidebar-group { padding: 12px 0 4px; }
.sidebar-item {
  display: flex; 
  align-items: center; 
  gap: 8px; 
  padding: 7px 16px;
  cursor: pointer; 
  color: var(--text-secondary); 
  transition: all 0.15s;
  border-left: 3px solid transparent; 
  font-size: 13px;
}
.sidebar-item:hover { background: var(--brown-ghost); color: var(--text-primary); }
.sidebar-item.active { background: var(--brown-ghost); color: var(--brown-dark); border-left-color: var(--brown-dark); font-weight: 500; }
.sidebar-item .dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.sidebar-item .arrow-icon { margin-left: auto; font-size: 10px; }
.sidebar-children { background: rgba(0,0,0,0.02); }
.sidebar-item.child { padding-left: 32px; font-size: 12px; }
.dot-small { width: 4px; height: 4px; border-radius: 50%; background: var(--text-muted); flex-shrink: 0; }
.sidebar-item.child.active .dot-small { background: var(--brown-dark); }
.badge-dot { margin-left: auto; width: 6px; height: 6px; border-radius: 50%; background: #EF4444; }
.sidebar-add { display: flex; align-items: center; gap: 6px; padding: 7px 16px; cursor: pointer; color: var(--text-muted); font-size: 12px; }
.sidebar-add:hover { color: var(--accent-blue); }
</style>
