<script setup lang="ts">
import { ref } from 'vue';

const activeTab = ref('profile');

const settingsGroups = [
  {
    title: '个人设置',
    items: [
      { id: 'profile', label: '个人资料', icon: '👤' },
      { id: 'security', label: '账号安全', icon: '🔒' },
      { id: 'notify', label: '通知偏好', icon: '🔔' },
    ]
  },
  {
    title: '系统管理',
    items: [
      { id: 'users', label: '用户管理', icon: '👥' },
      { id: 'roles', label: '权限配置', icon: '🛡️' },
      { id: 'logs', label: '操作日志', icon: '📋' },
      { id: 'dict', label: '数据字典', icon: '📖' },
    ]
  }
];
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back">⚙️</span>
        <h2>系统设置</h2>
      </div>
    </div>

    <div class="settings-container">
      <div class="settings-sidebar">
        <div v-for="group in settingsGroups" :key="group.title" class="settings-group">
          <div class="group-title">{{ group.title }}</div>
          <div 
            v-for="item in group.items" 
            :key="item.id"
            class="settings-item"
            :class="{ active: activeTab === item.id }"
            @click="activeTab = item.id"
          >
            <span class="item-icon">{{ item.icon }}</span>
            <span class="item-label">{{ item.label }}</span>
          </div>
        </div>
      </div>

      <div class="settings-content">
        <div v-if="activeTab === 'profile'" class="profile-form">
          <h3>个人资料</h3>
          <el-form label-position="top">
            <el-form-item label="头像">
              <el-avatar :size="64" src="https://picsum.photos/seed/user/100/100" />
              <el-button size="small" style="margin-left: 20px">更换头像</el-button>
            </el-form-item>
            <div class="form-row">
              <el-form-item label="姓名" style="flex: 1">
                <el-input value="管理员" />
              </el-form-item>
              <el-form-item label="工号" style="flex: 1">
                <el-input value="ADMIN-001" disabled />
              </el-form-item>
            </div>
            <el-form-item label="所属部门">
              <el-input value="省文物局 - 规划处" disabled />
            </el-form-item>
            <el-form-item label="电子邮箱">
              <el-input value="admin@hubei.gov.cn" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary">保存修改</el-button>
            </el-form-item>
          </el-form>
        </div>
        <div v-else class="placeholder-content">
          <el-empty :description="`正在开发 ${activeTab} 功能...`" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; background: #fff; }
.page-header { padding: 14px 20px; border-bottom: 1px solid var(--brown-border); flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }

.settings-container { display: flex; flex: 1; overflow: hidden; }
.settings-sidebar { width: 240px; border-right: 1px solid var(--brown-border); padding: 20px 0; background: #fcfaf7; }
.settings-group { margin-bottom: 24px; }
.group-title { padding: 0 24px; font-size: 12px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px; }
.settings-item { padding: 10px 24px; display: flex; align-items: center; gap: 12px; cursor: pointer; transition: all 0.2s; border-right: 2px solid transparent; }
.settings-item:hover { background: #f5f2ed; color: var(--brown-dark); }
.settings-item.active { background: #f0ede8; color: var(--brown-dark); font-weight: 600; border-right-color: var(--brown-dark); }
.item-icon { font-size: 16px; }
.item-label { font-size: 13px; }

.settings-content { flex: 1; padding: 40px; overflow: auto; }
.profile-form { max-width: 600px; }
.profile-form h3 { font-size: 18px; font-weight: 600; margin-bottom: 24px; color: var(--text-primary); }
.form-row { display: flex; gap: 20px; }

.placeholder-content { height: 100%; display: flex; align-items: center; justify-content: center; }
</style>
