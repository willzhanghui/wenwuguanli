<script setup lang="ts">
import { ref } from 'vue';

const tableData = [
  {
    id: 1,
    region: '曾都区',
    name: '新四军第五师司令部旧址防雷工程',
    status: '市级审批',
    type: '保护',
    owner: '曾',
    level: '国保',
    time: '2026-03-24'
  },
  {
    id: 2,
    region: '曾都区',
    name: '新四军第五师司令部旧址安防工程',
    status: '市级审批',
    type: '保护',
    owner: '曾',
    level: '国保',
    time: '2026-03-24'
  },
  {
    id: 3,
    region: '浠水县',
    name: '黄冈市/浠水县-项目计划-[区▸]',
    status: '',
    type: '',
    owner: '浠',
    level: '国保',
    time: '2026-03-18'
  }
];

const isModalOpen = ref(false);
const form = ref({
  name: '',
  code: '',
  type: '',
  level: '国保',
  relicType: '古建筑'
});

const openModal = () => {
  isModalOpen.value = true;
};
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back" @click="$router.push('/')">←</span>
        <h2>国保文物计划书</h2>
      </div>
      <div class="page-actions">
        <div class="icon-btn">🔍</div>
        <div class="icon-btn">▽</div>
        <div class="icon-btn">📊</div>
        <el-button type="primary" size="small" @click="openModal">＋ 记录</el-button>
      </div>
    </div>
    
    <div class="toolbar">
      <div class="tab-bar">
        <div class="tab active"><span>≡</span></div>
        <div class="tab"><span>＋</span></div>
        <div class="tab active-tab">全部 <span class="count">37</span></div>
      </div>
      <div class="toolbar-right">↻ 共37行，1/1页 ‹ ›</div>
    </div>

    <div class="table-wrap">
      <el-table :data="tableData" style="width: 100%" @row-click="openModal">
        <el-table-column type="selection" width="55" />
        <el-table-column label="序号" prop="id" width="60" />
        <el-table-column label="所在地区" prop="region" width="100" />
        <el-table-column label="项目计划名称" prop="name" min-width="200" />
        <el-table-column label="流程状态" width="100">
          <template #default="{ row }">
            <span v-if="row.status" class="tag tag-blue">{{ row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column label="项目类型" prop="type" width="80" />
        <el-table-column label="拥有者" width="80">
          <template #default="{ row }">
            <span class="avatar-sm">{{ row.owner }}</span>
          </template>
        </el-table-column>
        <el-table-column label="文物级别" width="80">
          <template #default="{ row }">
            <span class="level-tag level-guo">{{ row.level }}</span>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" prop="time" width="120" />
      </el-table>
    </div>

    <!-- Modal -->
    <el-dialog v-model="isModalOpen" title="国保文物计划书" width="680px">
      <el-form :model="form" label-position="top">
        <el-form-item label="项目计划名称" required>
          <el-input v-model="form.name" placeholder="请填写文本内容" />
        </el-form-item>
        <div class="form-row">
          <el-form-item label="关联编码" required>
            <el-select v-model="form.code" placeholder="请选择">
              <el-option label="WJ-2026-0341" value="WJ-2026-0341" />
            </el-select>
          </el-form-item>
          <el-form-item label="项目类型" required>
            <el-select v-model="form.type" placeholder="请选择">
              <el-option label="保护" value="保护" />
              <el-option label="修缮" value="修缮" />
            </el-select>
          </el-form-item>
        </div>
        <el-form-item label="不可移动文物类别">
          <el-radio-group v-model="form.relicType">
            <el-radio-button label="古文化遗址" value="古文化遗址" />
            <el-radio-button label="古墓葬" value="古墓葬" />
            <el-radio-button label="古建筑" value="古建筑" />
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="isModalOpen = false">取消</el-button>
        <el-button type="primary" @click="isModalOpen = false">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; }
.page-header { padding: 14px 20px 10px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; background: #fff; flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }
.page-back { color: var(--text-muted); cursor: pointer; font-size: 16px; }

.toolbar { padding: 8px 20px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--brown-border); background: #fff; flex-shrink: 0; }
.tab-bar { display: flex; gap: 2px; }
.tab { padding: 5px 12px; border-radius: 4px; cursor: pointer; font-size: 12px; color: var(--text-secondary); transition: all 0.15s; display: flex; align-items: center; gap: 4px; }
.tab.active { background: var(--brown-ghost); }
.active-tab { background: var(--brown-ghost); color: var(--brown-dark); font-weight: 500; }
.count { background: var(--brown-pale); color: #fff; border-radius: 10px; padding: 1px 5px; font-size: 10px; }
.toolbar-right { margin-left: auto; font-size: 12px; color: var(--text-muted); }

.table-wrap { flex: 1; overflow: auto; padding: 0; }

.tag { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 500; }
.tag-blue { background: #DBEAFE; color: #1D4ED8; }
.level-tag { border-radius: 3px; padding: 2px 6px; font-size: 11px; font-weight: 600; }
.level-guo { background: #FEF3C7; color: #92400E; }
.avatar-sm { width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 600; color: #fff; background: #059669; }

.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.icon-btn { width: 30px; height: 30px; border-radius: 4px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--text-muted); transition: all 0.15s; }
.icon-btn:hover { background: var(--brown-ghost); color: var(--text-primary); }
</style>
