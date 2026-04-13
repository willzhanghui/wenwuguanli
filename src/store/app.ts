import { defineStore } from 'pinia';

export interface SidebarItem {
  label: string;
  id: string;
  active?: boolean;
  badge?: boolean;
  children?: SidebarItem[];
}

export type UserRole = 'province' | 'city' | 'county';

export const useAppStore = defineStore('app', {
  state: () => ({
    currentPage: 'home',
    userRole: 'city' as UserRole,
    sidebarConfig: {
      home: [
        { label: '省一级首页', id: 'province_home' },
        { label: '市一级首页', id: 'city_home', active: true },
        { label: '县一级首页', id: 'county_home' },
        { label: '项目审批流程总览', id: 'flow_overview' },
        { label: '流程处理记录', id: 'process_logs' },
        { label: '处室工作台', id: 'dept_workspace' },
      ],
      project: [
        { 
          label: '国保不可移动', id: 'guobao_immovable',
          children: [
            { label: '国保古建筑', id: 'gb_arch' },
            { label: '国保古遗址', id: 'gb_site' },
            { label: '国保三防', id: 'gb_3defense' },
          ]
        },
        { label: '省保所有', id: 'shengbao_all' },
        { 
          label: '可移动文物', id: 'movable',
          children: [
            { label: '可移动一级', id: 'mv_level1' },
            { label: '可移动二三级', id: 'mv_level23' },
            { label: '可移动预防性保护', id: 'mv_preventive' },
          ]
        },
      ],
      fund: [
        { label: '国保古建筑资金', id: 'fund_gb_arch' },
        { label: '国保古遗址资金', id: 'fund_gb_site' },
        { label: '国保三防资金', id: 'fund_gb_3def' },
        { label: '可移动一级资金', id: 'fund_mv_l1' },
        { label: '省保所有资金', id: 'fund_sb_all' },
        { label: '可移动二三级资金', id: 'fund_mv_l23' },
        { label: '可移动预防性保护资金', id: 'fund_mv_prev' },
      ],
      stats: [
        { label: '综合统计看板', id: 'stats_dashboard', active: true },
        { label: '资金执行分析', id: 'stats_fund' },
        { label: '项目进度分析', id: 'stats_project' },
      ],
      settings: [
        { label: '账号设置', id: 'set_account' },
        { label: '单位维护管理', id: 'set_unit' },
        { label: '省市区维护管理', id: 'set_region' },
        { label: '处室账号对应', id: 'set_dept_acc' },
        { label: '项目类型管理', id: 'set_proj_type' },
        { label: '计划批复文号', id: 'set_doc_no' },
        { label: '文物类别管理', id: 'set_relic_cat' },
        { label: '批准文件管理', id: 'set_files' },
      ],
      notice: [
        { label: '通知公告列表', id: 'notice_list', active: true },
        { label: '发布通知', id: 'notice_publish' },
      ],
      workflow: [
        { label: '我的待办', id: 'wf_todo', active: true },
        { label: '我的已办', id: 'wf_done' },
        { label: '我发起的', id: 'wf_mine' },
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
    setUserRole(role: UserRole) {
      this.userRole = role;
    }
  },
});
