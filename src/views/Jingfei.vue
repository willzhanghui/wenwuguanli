<script setup lang="ts">
import { ref } from 'vue';

const tableData = [
  {
    id: 1,
    name: '咸丰县严家祠堂修缮工程',
    source: '省级补助',
    apply: '120万',
    approve: '98万',
    received: '98万',
    paid: '62万',
    rate: 63
  },
  {
    id: 2,
    name: '袁宗道、袁中道合葬墓安防工程',
    source: '国家资金',
    apply: '85万',
    approve: '80万',
    received: '80万',
    paid: '45万',
    rate: 56
  }
];
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back" @click="$router.push('/')">←</span>
        <h2>不可移动文物项目经费</h2>
      </div>
      <div class="page-actions">
        <el-button type="primary" size="small">＋ 记录</el-button>
      </div>
    </div>
    
    <div class="toolbar">
      <div class="tab active-tab">全部 <span class="count">85</span></div>
      <div class="toolbar-right">共85行，1/2页 ‹ ›</div>
    </div>

    <div class="table-wrap">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column label="序号" prop="id" width="60" />
        <el-table-column label="项目名称" prop="name" min-width="200" />
        <el-table-column label="资金来源" width="120">
          <template #default="{ row }">
            <span class="tag" :class="row.source === '国家资金' ? 'tag-blue' : 'tag-amber'">{{ row.source }}</span>
          </template>
        </el-table-column>
        <el-table-column label="申请金额" prop="apply" width="100" />
        <el-table-column label="批复金额" prop="approve" width="100" />
        <el-table-column label="到位金额" prop="received" width="100" />
        <el-table-column label="已支付" prop="paid" width="100" />
        <el-table-column label="资金执行率" width="150">
          <template #default="{ row }">
            <div class="progress-wrap">
              <el-progress :percentage="row.rate" :stroke-width="4" :show-text="false" />
              <span class="rate-text">{{ row.rate }}%</span>
            </div>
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
.page-back { color: var(--text-muted); cursor: pointer; font-size: 16px; }

.toolbar { padding: 8px 20px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--brown-border); background: #fff; flex-shrink: 0; }
.active-tab { background: var(--brown-ghost); color: var(--brown-dark); font-weight: 500; padding: 5px 12px; border-radius: 4px; font-size: 12px; }
.count { background: var(--brown-pale); color: #fff; border-radius: 10px; padding: 1px 5px; font-size: 10px; }
.toolbar-right { margin-left: auto; font-size: 12px; color: var(--text-muted); }

.table-wrap { flex: 1; overflow: auto; padding: 0; }

.tag { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 500; }
.tag-blue { background: #DBEAFE; color: #1D4ED8; }
.tag-amber { background: #FEF3C7; color: #D97706; }

.progress-wrap { display: flex; align-items: center; gap: 8px; }
.rate-text { font-size: 11px; color: var(--text-muted); min-width: 30px; }
</style>
