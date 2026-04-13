<script setup lang="ts">
import { ref } from 'vue';

const tableData = [
  {
    id: 1,
    name: '关于尖山民族中学早期建筑文物修',
    status: '',
    result: '',
    type: '古建筑',
    level: '',
    code: '',
    time: '2026-01-21'
  },
  {
    id: 3,
    name: '钱亦石消防工程施工方案',
    status: '通过',
    result: '同意',
    type: '古建筑',
    level: '国保',
    code: '2026-09',
    time: '2026-01-09'
  }
];
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back" @click="$router.push('/')">←</span>
        <h2>方案核准</h2>
      </div>
      <div class="page-actions">
        <el-button type="primary" size="small">＋ 记录</el-button>
      </div>
    </div>
    
    <div class="toolbar">
      <div class="tab active-tab">全部 <span class="count">44</span></div>
      <div class="toolbar-right">共44行，1/1页</div>
    </div>

    <div class="table-wrap">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column label="序号" prop="id" width="60" />
        <el-table-column label="核准方案名称" prop="name" min-width="200" />
        <el-table-column label="结论" width="100">
          <template #default="{ row }">
            <span v-if="row.result" style="color:var(--accent-green);font-size:12px;">✓ {{ row.result }}</span>
          </template>
        </el-table-column>
        <el-table-column label="文物类别" prop="type" width="100" />
        <el-table-column label="文物级别" width="80">
          <template #default="{ row }">
            <span v-if="row.level" class="level-tag level-guo">{{ row.level }}</span>
          </template>
        </el-table-column>
        <el-table-column label="核准文号" prop="code" width="100" />
        <el-table-column label="创建时间" prop="time" width="120" />
      </el-table>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; }
.page-header { padding: 14px 20px 10px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; background: #fff; flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }
.page-back { color: var(--text-muted); cursor: pointer; font-size: 16px; }

.toolbar { padding: 8px 20px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--brown-border); background: #fff; flex-shrink: 0; }
.active-tab { background: var(--brown-ghost); color: var(--brown-dark); font-weight: 500; padding: 5px 12px; border-radius: 4px; font-size: 12px; }
.count { background: var(--brown-pale); color: #fff; border-radius: 10px; padding: 1px 5px; font-size: 10px; }
.toolbar-right { margin-left: auto; font-size: 12px; color: var(--text-muted); }

.table-wrap { flex: 1; overflow: auto; padding: 0; }
.level-tag { border-radius: 3px; padding: 2px 6px; font-size: 11px; font-weight: 600; }
.level-guo { background: #FEF3C7; color: #92400E; }
</style>
