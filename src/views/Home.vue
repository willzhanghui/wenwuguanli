<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAppStore } from '../store/app';

const router = useRouter();
const appStore = useAppStore();

const roleTitle = computed(() => {
  switch (appStore.userRole) {
    case 'province': return '省级管理仪表盘';
    case 'city': return '市级管理仪表盘';
    case 'county': return '县级管理仪表盘';
    default: return '管理仪表盘';
  }
});

const stats = computed(() => {
  const baseStats = [
    { label: '项目总数', value: '1,284', path: '/projectManagement' },
    { label: '资金总额', value: '45.8亿', path: '/fundManagement' },
    { label: '待办流程', value: '12', path: '/workflow', color: 'var(--accent-orange)' },
    { label: '预警项目', value: '5', path: '/projectManagement', color: 'var(--accent-red)' },
    { label: '完工验收', value: '32', path: '/projectManagement', color: 'var(--accent-green)' },
  ];
  
  if (appStore.userRole === 'province') {
    return [
      { label: '全省项目数', value: '1,284', path: '/projectManagement' },
      { label: '年度总预算', value: '45.8亿', path: '/fundManagement' },
      { label: '待审批方案', value: '24', path: '/workflow', color: 'var(--accent-orange)' },
      { label: '市州上报数', value: '156', path: '/projectManagement' },
      { label: '省级直管项', value: '42', path: '/projectManagement', color: 'var(--accent-green)' },
    ];
  }
  return baseStats;
});

const quickNav = [
  { label: '项目立项', icon: '📋', bg: '#FEF3C7', path: '/projectManagement' },
  { label: '方案审批', icon: '⭐', bg: '#FEE2E2', path: '/workflow' },
  { label: '资金申请', icon: '💰', bg: '#DBEAFE', path: '/fundManagement' },
  { label: '统计报表', icon: '📊', bg: '#DCFCE7', path: '/statistics' },
  { label: '地图总览', icon: '🗺️', bg: '#EDE9FE', path: '/map' },
];

const navigate = (path: string) => {
  router.push(path);
};
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back">🏠</span>
        <h2>{{ roleTitle }}</h2>
        <span class="page-title more">···</span>
      </div>
      <div class="page-actions">
        <span class="icon-btn">↻</span>
        <span class="icon-btn">⤴</span>
        <span class="icon-btn">↓</span>
        <span class="icon-btn">⛶</span>
      </div>
    </div>
    
    <div class="dashboard-content">
      <!-- Stats bar -->
      <div class="stats-bar">
        <div 
          v-for="stat in stats" 
          :key="stat.label"
          class="stats-bar-item" 
          @click="navigate(stat.path)"
        >
          <div class="stats-bar-num" :style="{ color: stat.color }">{{ stat.value }}</div>
          <div class="stats-bar-label">{{ stat.label }}</div>
        </div>
      </div>

      <!-- Quick nav -->
      <div class="quick-nav-section">
        <div class="quick-nav-title">常用导航</div>
        <div class="quick-nav-grid">
          <div 
            v-for="item in quickNav" 
            :key="item.label"
            class="quick-nav-item" 
            @click="navigate(item.path)"
          >
            <div class="quick-nav-icon" :style="{ background: item.bg }">{{ item.icon }}</div>
            <div class="quick-nav-label">{{ item.label }}</div>
          </div>
        </div>
      </div>

      <div class="dashboard-row">
        <div class="left-col">
          <div class="process-section">
            <div class="section-header">
              <div class="section-title">项目审批流程总览（国保不可移动文物）</div>
            </div>
            <div class="flow-overview">
              <!-- Flow implementation simplified for brevity -->
              <div class="flow-placeholder">
                <div class="flow-node active">
                  <div class="node-icon">✅</div>
                  <div class="node-label">核准及备案</div>
                </div>
                <div class="flow-info">
                  当前阶段：<strong>核准及备案</strong>（待办3项）— 下一步：提交项目经费申请
                </div>
              </div>
            </div>
          </div>

          <div class="process-section mt-4">
            <div class="section-header">
              <div class="section-title">流程处理记录</div>
              <el-input placeholder="搜索项目..." size="small" style="width: 200px" />
            </div>
            <el-table :data="[]" empty-text="暂无数据">
              <el-table-column type="selection" width="55" />
              <el-table-column label="项目名称" prop="name" />
              <el-table-column label="操作人" prop="user" />
              <el-table-column label="所属处室" prop="dept" />
              <el-table-column label="当前状态" prop="status" />
            </el-table>
          </div>
        </div>

        <div class="right-col">
          <div class="side-section">
            <div class="section-header">
              <div class="section-title">处室工作台</div>
            </div>
            <div class="dept-list">
              <div class="dept-item" @click="navigate('/jingfei')">
                <div class="dept-icon" style="background: #FEF3C7">💰</div>
                <div class="dept-info">
                  <div class="dept-name">经典处</div>
                  <div class="dept-count">85项经费待处理</div>
                </div>
              </div>
              <div class="dept-item" @click="navigate('/sheJi')">
                <div class="dept-icon" style="background: #EDE9FE">🏛️</div>
                <div class="dept-info">
                  <div class="dept-name">文物古迹处</div>
                  <div class="dept-count">3项待审批</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; }
.page-header { padding: 14px 20px 10px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; background: #fff; flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }
.page-actions { display: flex; align-items: center; gap: 8px; }
.icon-btn { width: 30px; height: 30px; border-radius: 4px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--text-muted); transition: all 0.15s; }
.icon-btn:hover { background: var(--brown-ghost); color: var(--text-primary); }

.dashboard-content { padding: 20px; display: flex; flex-direction: column; gap: 20px; overflow-y: auto; flex: 1; }
.stats-bar { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1px; background: var(--brown-border); border: 1px solid var(--brown-border); border-radius: 8px; overflow: hidden; margin-bottom: 16px; flex-shrink: 0; }
.stats-bar-item { background: #fff; padding: 14px 16px; text-align: center; cursor: pointer; transition: background 0.2s; }
.stats-bar-item:hover { background: var(--brown-ghost); }
.stats-bar-num { font-size: 22px; font-weight: 700; color: var(--brown-dark); font-family: 'Noto Serif SC', serif; }
.stats-bar-label { font-size: 11px; color: var(--text-muted); margin-top: 2px; }

.quick-nav-section { background: var(--bg-card); border-radius: 8px; border: 1px solid var(--brown-border); padding: 20px; }
.quick-nav-title { font-size: 12px; color: var(--text-muted); margin-bottom: 16px; text-align: center; }
.quick-nav-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; }
.quick-nav-item { display: flex; flex-direction: column; align-items: center; gap: 8px; cursor: pointer; padding: 12px 8px; border-radius: 8px; transition: all 0.15s; }
.quick-nav-item:hover { background: var(--brown-ghost); }
.quick-nav-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px; }
.quick-nav-label { font-size: 12px; color: var(--text-secondary); text-align: center; line-height: 1.3; }

.dashboard-row { display: grid; grid-template-columns: 1fr 320px; gap: 16px; }
.process-section { background: var(--bg-card); border-radius: 8px; border: 1px solid var(--brown-border); overflow: hidden; }
.section-header { padding: 12px 16px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; }
.section-title { font-size: 13px; font-weight: 600; color: var(--text-primary); }

.flow-placeholder { padding: 20px; display: flex; flex-direction: column; align-items: center; gap: 16px; }
.flow-node { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.node-icon { width: 44px; height: 44px; border-radius: 50%; border: 2px solid var(--brown-dark); display: flex; align-items: center; justify-content: center; font-size: 18px; background: var(--brown-ghost); }
.flow-info { padding: 8px 12px; background: var(--brown-ghost); border-radius: 4px; font-size: 12px; color: var(--text-secondary); }

.side-section { background: var(--bg-card); border-radius: 8px; border: 1px solid var(--brown-border); overflow: hidden; }
.dept-list { padding: 8px 0; }
.dept-item { padding: 10px 16px; display: flex; align-items: center; gap: 10px; cursor: pointer; transition: background 0.15s; }
.dept-item:hover { background: var(--brown-ghost); }
.dept-icon { width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
.dept-name { font-size: 12px; font-weight: 500; color: var(--text-primary); }
.dept-count { font-size: 11px; color: var(--text-muted); }

.mt-4 { margin-top: 16px; }
</style>
