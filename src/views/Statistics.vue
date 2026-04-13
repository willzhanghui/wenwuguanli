<script setup lang="ts">
import { ref } from 'vue';

const activeTab = ref('overview');

const stats = [
  { label: '项目总数', value: '1,284', unit: '个', trend: '+5.2%', color: '#92400E' },
  { label: '资金总额', value: '45.8', unit: '亿元', trend: '+12.4%', color: '#059669' },
  { label: '完工率', value: '86.5', unit: '%', trend: '+2.1%', color: '#1D4ED8' },
  { label: '预警项目', value: '12', unit: '个', trend: '-3', color: '#DC2626' },
];

const regions = [
  { name: '武汉市', count: 342, progress: 85 },
  { name: '黄石市', count: 156, progress: 78 },
  { name: '襄阳市', count: 210, progress: 92 },
  { name: '荆州市', count: 188, progress: 81 },
  { name: '宜昌市', count: 145, progress: 88 },
];
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back">📊</span>
        <h2>统计分析</h2>
      </div>
      <div class="page-actions">
        <el-button size="small">导出报表</el-button>
        <el-button type="primary" size="small">生成周报</el-button>
      </div>
    </div>

    <div class="content">
      <div class="stats-row">
        <div v-for="s in stats" :key="s.label" class="stat-box">
          <div class="stat-box-label">{{ s.label }}</div>
          <div class="stat-box-main">
            <span class="stat-box-value" :style="{ color: s.color }">{{ s.value }}</span>
            <span class="stat-box-unit">{{ s.unit }}</span>
          </div>
          <div class="stat-box-trend" :class="{ up: s.trend.startsWith('+'), down: s.trend.startsWith('-') }">
            {{ s.trend }} 较上月
          </div>
        </div>
      </div>

      <div class="charts-grid">
        <div class="chart-card">
          <div class="chart-header">
            <h3>项目地区分布</h3>
            <el-radio-group v-model="activeTab" size="small">
              <el-radio-button label="overview">总览</el-radio-button>
              <el-radio-button label="detail">明细</el-radio-button>
            </el-radio-group>
          </div>
          <div class="chart-body">
            <div v-for="r in regions" :key="r.name" class="region-item">
              <div class="region-info">
                <span>{{ r.name }}</span>
                <span>{{ r.count }} 个</span>
              </div>
              <el-progress :percentage="r.progress" :stroke-width="12" color="#92400E" />
            </div>
          </div>
        </div>

        <div class="chart-card">
          <div class="chart-header">
            <h3>资金支出趋势</h3>
          </div>
          <div class="chart-body flex-center">
            <div class="mock-chart">
              <!-- Simple SVG Chart Mockup -->
              <svg viewBox="0 0 400 200" class="w-full h-full">
                <path d="M0,180 L50,150 L100,160 L150,120 L200,130 L250,80 L300,90 L350,40 L400,50" 
                      fill="none" stroke="#92400E" stroke-width="3" />
                <path d="M0,180 L50,150 L100,160 L150,120 L200,130 L250,80 L300,90 L350,40 L400,50 V200 H0 Z" 
                      fill="url(#grad)" opacity="0.1" />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#92400E;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#92400E;stop-opacity:0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; background: #f8f6f2; }
.page-header { padding: 14px 20px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; background: #fff; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }

.content { padding: 20px; overflow: auto; }

.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 20px; }
.stat-box { background: #fff; padding: 20px; border-radius: 8px; border: 1px solid var(--brown-border); box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
.stat-box-label { font-size: 13px; color: var(--text-muted); margin-bottom: 12px; }
.stat-box-main { display: flex; align-items: baseline; gap: 4px; margin-bottom: 8px; }
.stat-box-value { font-size: 28px; font-weight: 700; }
.stat-box-unit { font-size: 12px; color: var(--text-muted); }
.stat-box-trend { font-size: 12px; }
.stat-box-trend.up { color: #059669; }
.stat-box-trend.down { color: #DC2626; }

.charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.chart-card { background: #fff; border-radius: 8px; border: 1px solid var(--brown-border); padding: 20px; display: flex; flex-direction: column; }
.chart-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.chart-header h3 { font-size: 14px; font-weight: 600; color: var(--text-primary); }
.chart-body { flex: 1; }
.flex-center { display: flex; align-items: center; justify-content: center; }

.region-item { margin-bottom: 16px; }
.region-info { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 6px; color: var(--text-secondary); }

.mock-chart { width: 100%; height: 240px; }
</style>
