<script setup lang="ts">
import { ref } from 'vue';

const tableData = [
  {
    id: 1,
    name: '仙佛寺石窟数字化保护方案',
    region: '来凤县',
    status: '审查中',
    plan: '仙佛寺石窟保护计划书',
    isSelf: '否',
    date: '2026-01-15',
    amount: '128,000元'
  }
];
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back" @click="$router.push('/')">←</span>
        <h2>国保文物设计方案</h2>
      </div>
      <div class="page-actions">
        <el-button type="primary" size="small">＋ 项目设计方案</el-button>
      </div>
    </div>
    
    <div class="toolbar">
      <div class="tab active-tab">全部 <span class="count">3</span></div>
      <div class="toolbar-right">共3行，1/1页</div>
    </div>

    <div class="table-wrap">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column label="序号" prop="id" width="60" />
        <el-table-column label="所在地区" prop="region" width="100" />
        <el-table-column label="设计方案名称" prop="name" min-width="200" />
        <el-table-column label="流程状态" width="100">
          <template #default="{ row }">
            <span class="tag tag-amber">{{ row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划书" prop="plan" width="150" />
        <el-table-column label="自筹" prop="isSelf" width="60" />
        <el-table-column label="招标日期" prop="date" width="120" />
        <el-table-column label="中标金额" prop="amount" width="120" />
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

.tag { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 500; }
.tag-amber { background: #FEF3C7; color: #D97706; }
</style>
