<script setup lang="ts">
import { ref, computed } from 'vue';
import { useAppStore } from '../store/app';

const appStore = useAppStore();

const activeTab = ref('plan');
const tabs = [
  { label: '项目计划/立项', id: 'plan' },
  { label: '设计方案', id: 'design' },
  { label: '方案批复', id: 'pifu' },
  { label: '方案核准', id: 'hezhun' },
  { label: '项目实施', id: 'implement' },
  { label: '中期检查', id: 'mid_check' },
  { label: '竣工验收', id: 'accept' },
  { label: '结项', id: 'finish' },
];

const tableData = ref([
  {
    id: 'GB-2024-001',
    name: '某古建筑修缮工程',
    region: '武汉市',
    status: '设计方案审批中',
    type: '古建筑',
    level: '国保',
    time: '2024-03-15',
    owner: '张三'
  },
  {
    id: 'GB-2024-002',
    name: '某遗址保护项目',
    region: '荆州市',
    status: '已立项',
    type: '古遗址',
    level: '国保',
    time: '2024-03-10',
    owner: '李四'
  }
]);

const currentCategory = computed(() => {
  const activeItem = appStore.currentSidebarItems.find(i => i.active || i.children?.some(c => c.active));
  if (activeItem?.children) {
    return activeItem.children.find(c => c.active)?.label || activeItem.label;
  }
  return activeItem?.label || '项目管理';
});
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back">📂</span>
        <h2>{{ currentCategory }}</h2>
      </div>
      <div class="page-actions">
        <el-button type="primary" size="small">＋ 新建项目</el-button>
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

    <div class="toolbar">
      <el-input placeholder="搜索项目名称/编号" size="small" style="width: 240px">
        <template #prefix>🔍</template>
      </el-input>
      <el-select placeholder="所在地区" size="small" style="width: 120px">
        <el-option label="武汉市" value="wh" />
        <el-option label="黄石市" value="hs" />
      </el-select>
      <div class="toolbar-right">
        <span>共 24 条记录</span>
        <el-button-group size="small">
          <el-button>‹</el-button>
          <el-button>›</el-button>
        </el-button-group>
      </div>
    </div>

    <div class="table-wrap">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column label="项目编号" prop="id" width="120" />
        <el-table-column label="项目名称" prop="name" min-width="200" />
        <el-table-column label="所在地区" prop="region" width="100" />
        <el-table-column label="当前状态" width="120">
          <template #default="{ row }">
            <span class="tag tag-blue">{{ row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column label="文物级别" width="100">
          <template #default="{ row }">
            <span class="level-tag level-guo">{{ row.level }}</span>
          </template>
        </el-table-column>
        <el-table-column label="负责人" prop="owner" width="100" />
        <el-table-column label="创建时间" prop="time" width="120" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default>
            <el-button link type="primary" size="small">详情</el-button>
            <el-button link type="primary" size="small">办理</el-button>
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
.tab-item:hover { color: var(--brown-dark); }
.tab-item.active { color: var(--brown-dark); font-weight: 600; }
.tab-item.active::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--brown-dark); }

.toolbar { padding: 12px 20px; display: flex; align-items: center; gap: 12px; background: #fff; border-bottom: 1px solid var(--brown-border); flex-shrink: 0; }
.toolbar-right { margin-left: auto; display: flex; align-items: center; gap: 12px; font-size: 12px; color: var(--text-muted); }

.table-wrap { flex: 1; overflow: auto; background: #fff; }

.tag { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 500; }
.tag-blue { background: #DBEAFE; color: #1D4ED8; }
.level-tag { border-radius: 3px; padding: 2px 6px; font-size: 11px; font-weight: 600; }
.level-guo { background: #FEF3C7; color: #92400E; }
</style>
