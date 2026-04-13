import { defineStore } from 'pinia';

export interface SidebarItem {
  label: string;
  id: string;
  active?: boolean;
  badge?: boolean;
}

export const useAppStore = defineStore('app', {
  state: () => ({
    currentPage: 'home',
    sidebarConfig: {
      home: [
        { label: '区县仪表盘', id: 'quXian' },
        { label: '市级仪表盘', id: 'shiJi', active: true },
        { label: '省级仪表盘', id: 'shengJi' },
        { label: '生成编码', id: 'biaoMa' },
        { label: '流程处理记录', id: 'liuCheng', badge: true },
      ],
      liXiang: [
        { label: '国保文物计划书', id: 'guoBao', active: true },
        { label: '省保不可移动立项', id: 'shengBao' },
        { label: '可移动文物计划书', id: 'kYiDong' },
      ],
      sheJi: [
        { label: '国保文物设计方案', id: 'gjSheji', active: true },
        { label: '省保文物设计方案', id: 'sbSheji' },
        { label: '可移动文物设计方案', id: 'kydSheji' },
        { label: '涉建设计方案', id: 'sjSheji' },
      ],
      pifu: [
        { label: '国保文物方案批复', id: 'gjPifu', active: true },
        { label: '省保所有方案批复', id: 'sbPifu' },
        { label: '可移动文物方案批复', id: 'kydPifu' },
        { label: '涉建方案批复', id: 'sjPifu' },
      ],
      hezhun: [{ label: '方案核准', id: 'hezhunMain', active: true }],
      kaigong: [
        { label: '不可移动文物项目实施', id: 'bykd', active: true },
        { label: '可移动文物项目实施', id: 'kydKaigong' },
      ],
      zhongqi: [
        { label: '不可移动文物中期检查', id: 'bykdZq', active: true },
        { label: '地方中期检查-附表', id: 'dfZq', badge: true },
        { label: '省级中期检查-附表', id: 'sjZq', badge: true },
      ],
      junshou: [
        { label: '国保不可移动文物竣工验收', id: 'gjJs', active: true },
        { label: '省保所有竣工验收', id: 'sbJs' },
        { label: '可移动文物验收', id: 'kydJs' },
        { label: '验收表', id: 'jsb', badge: true },
      ],
      jieXiang: [{ label: '结项', id: 'jiexiangMain', active: true }],
      jingfei: [
        { label: '不可移动文物项目经费', id: 'bykdJf', active: true },
        { label: '可移动文物项目经费', id: 'kydJf' },
        { label: '文物安全巡护', id: 'anquan' },
        { label: '文物密集区补偿', id: 'mijique' },
        { label: '陈列展览提升', id: 'chenlieee' },
        { label: '博物馆运行提升', id: 'bowuguan' },
      ],
      zonghe: [
        { label: '统计分析', id: 'tongji', active: true },
        { label: '年度报表', id: 'niandu' },
        { label: '资金执行报表', id: 'zijin' },
      ],
    } as Record<string, SidebarItem[]>,
  }),
  getters: {
    currentSidebarItems: (state) => state.sidebarConfig[state.currentPage] || [],
  },
  actions: {
    setCurrentPage(page: string) {
      this.currentPage = page;
    },
  },
});
