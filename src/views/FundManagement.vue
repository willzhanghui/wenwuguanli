<script setup lang="ts">
import { ref, computed } from 'vue';
import { useAppStore } from '../store/app';

const appStore = useAppStore();

const activeTab = ref('budget');
const tabs = [
  { label: '预算管理', id: 'budget' },
  { label: '资金拨付', id: 'allocation' },
  { label: '资金监管', id: 'supervision' },
  { label: '绩效评价', id: 'performance' },
];

const tableData = ref([
  {
    id: 'F-2024-001',
    name: '某古建筑修缮工程',
    total: '500.00',
    allocated: '350.00',
    spent: '280.00',
    progress: 70,
    status: '拨付中'
  },
  {
    id: 'F-2024-002',
    name: '某遗址保护项目',
    total: '1200.00',
    allocated: '600.00',
    spent: '450.00',
    progress: 50,
    status: '已立项'
  }
]);

const currentCategory = computed(() => {
  const activeItem = appStore.currentSidebarItems.find(i => i.active || i.children?.some(c => c.active));
  if (activeItem?.children) {
    return activeItem.children.find(c => c.active)?.label || activeItem.label;
  }
  return activeItem?.label || '资金管理';
});
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back">💰</span>
        <h2>{{ currentCategory }}</h2>
      </div>
      <div class="page-actions">
        <el-button type="primary" size="small">申请资金</el-button>
      </div>
    </div>

    <div class="tab-container">
      <div 
        v-for="tab in tabs" 
        :key="tab.id"
        class="tab-item"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">总预算 (万元)</div>
        <div class="stat-value">12,450.00</div>
        <div class="stat-trend up">↑ 12% 同比</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">已拨付 (万元)</div>
        <div class="stat-value">8,230.00</div>
        <div class="stat-trend">执行率 66.1%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">已支出 (万元)</div>
        <div class="stat-value">6,120.00</div>
        <div class="stat-trend">支出率 74.3%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">结余资金 (万元)</div>
        <div class="stat-value">2,110.00</div>
        <div class="stat-trend down">↓ 5% 同比</div>
      </div>
    </div>

    <div class="toolbar">
      <el-input placeholder="搜索项目名称" size="small" style="width: 240px" />
      <el-select placeholder="资金来源" size="small" style="width: 120px">
        <el-option label="中央财政" value="center" />
        <el-option label="省级财政" value="province" />
      </el-select>
    </div>

    <div class="table-wrap">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column label="项目名称" prop="name" min-width="200" />
        <el-table-column label="总预算(万)" prop="total" width="120" />
        <el-table-column label="已拨付(万)" prop="allocated" width="120" />
        <el-table-column label="已支出(万)" prop="spent" width="120" />
        <el-table-column label="执行进度" width="180">
          <template #default="{ row }">
            <el-progress :percentage="row.progress" :stroke-width="8" color="#92400E" />
          </template>
        </el-table-column>
        <el-table-column label="状态" prop="status" width="100" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default>
            <el-button link type="primary" size="small">明细</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; }
.page-header { padding: 14px 20px 10px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; background: #fff; flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }

.tab-container { display: flex; background: #fff; padding: 0 20px; border-bottom: 1px solid var(--brown-border); gap: 24px; flex-shrink: 0; }
.tab-item { padding: 12px 0; font-size: 13px; color: var(--text-secondary); cursor: pointer; position: relative; transition: all 0.2s; }
.tab-item.active { color: var(--brown-dark); font-weight: 600; }
.tab-item.active::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--brown-dark); }

.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; padding: 16px 20px; background: #f8f6f2; flex-shrink: 0; }
.stat-card { background: #fff; padding: 16px; border-radius: 4px; border: 1px solid var(--brown-border); }
.stat-label { font-size: 12px; color: var(--text-muted); margin-bottom: 8px; }
.stat-value { font-size: 20px; font-weight: 700; color: var(--brown-dark); }
.stat-trend { font-size: 11px; margin-top: 4px; color: var(--text-muted); }
.stat-trend.up { color: #059669; }
.stat-trend.down { color: #DC2626; }

.toolbar { padding: 12px 20px; display: flex; align-items: center; gap: 12px; background: #fff; border-bottom: 1px solid var(--brown-border); flex-shrink: 0; }
.table-wrap { flex: 1; overflow: auto; background: #fff; }
</style>
