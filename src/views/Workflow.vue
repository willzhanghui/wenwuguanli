<script setup lang="ts">
import { ref } from 'vue';

const activeTab = ref('todo');
const tasks = ref([
  {
    id: 'W-001',
    name: '某古建筑修缮工程 - 设计方案审批',
    node: '省级文物局审批',
    sender: '武汉市文物局',
    time: '2024-03-20 09:00',
    priority: 'high'
  },
  {
    id: 'W-002',
    name: '某遗址保护项目 - 资金拨付申请',
    node: '财务处核对',
    sender: '荆州市文物局',
    time: '2024-03-19 14:30',
    priority: 'medium'
  }
]);
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back">🔄</span>
        <h2>流程待办</h2>
      </div>
    </div>

    <div class="tab-container">
      <div 
        v-for="t in [{id:'todo', label:'待办任务'}, {id:'done', label:'已办任务'}, {id:'mine', label:'我发起的'}]" 
        :key="t.id"
        class="tab-item"
        :class="{ active: activeTab === t.id }"
        @click="activeTab = t.id"
      >
        {{ t.label }}
        <span v-if="t.id === 'todo'" class="badge">2</span>
      </div>
    </div>

    <div class="toolbar">
      <el-input placeholder="搜索任务/项目名称" size="small" style="width: 240px" />
      <el-select placeholder="任务类型" size="small" style="width: 120px">
        <el-option label="审批类" value="audit" />
        <el-option label="资金类" value="fund" />
      </el-select>
    </div>

    <div class="table-wrap">
      <el-table :data="tasks" style="width: 100%">
        <el-table-column label="任务编号" prop="id" width="100" />
        <el-table-column label="任务名称" prop="name" min-width="240" />
        <el-table-column label="当前环节" prop="node" width="150" />
        <el-table-column label="发起人/单位" prop="sender" width="150" />
        <el-table-column label="到达时间" prop="time" width="160" />
        <el-table-column label="优先级" width="100">
          <template #default="{ row }">
            <span class="priority-tag" :class="row.priority">
              {{ row.priority === 'high' ? '紧急' : row.priority === 'medium' ? '普通' : '低' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right">
          <template #default>
            <el-button type="primary" size="small">处理</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; }
.page-header { padding: 14px 20px; border-bottom: 1px solid var(--brown-border); background: #fff; flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }

.tab-container { display: flex; background: #fff; padding: 0 20px; border-bottom: 1px solid var(--brown-border); gap: 24px; flex-shrink: 0; }
.tab-item { padding: 12px 0; font-size: 13px; color: var(--text-secondary); cursor: pointer; position: relative; display: flex; align-items: center; gap: 6px; }
.tab-item.active { color: var(--brown-dark); font-weight: 600; }
.tab-item.active::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--brown-dark); }

.badge { background: #DC2626; color: #fff; font-size: 10px; padding: 1px 6px; border-radius: 10px; font-weight: 700; }

.toolbar { padding: 12px 20px; display: flex; align-items: center; gap: 12px; background: #fff; border-bottom: 1px solid var(--brown-border); flex-shrink: 0; }
.table-wrap { flex: 1; overflow: auto; background: #fff; }

.priority-tag { font-size: 11px; padding: 2px 6px; border-radius: 4px; font-weight: 600; }
.priority-tag.high { background: #fee2e2; color: #dc2626; }
.priority-tag.medium { background: #fef3c7; color: #92400E; }
</style>
