<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAppStore } from './store/app';
import TopNav from './components/TopNav.vue';
import Sidebar from './components/Sidebar.vue';
import NotificationPanel from './components/NotificationPanel.vue';

const router = useRouter();
const route = useRoute();
const appStore = useAppStore();

const isNotifyOpen = ref(false);

const toggleNotify = () => {
  isNotifyOpen.value = !isNotifyOpen.value;
};

onMounted(() => {
  // Initial navigation logic if needed
});
</script>

<template>
  <div class="app-container">
    <TopNav @toggle-notify="toggleNotify" />
    
    <NotificationPanel :is-open="isNotifyOpen" @close="isNotifyOpen = false" />

    <div class="app-layout">
      <Sidebar />
      
      <main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;600&display=swap');

:root {
  --brown-dark: #5C3317;
  --brown-mid: #7B4A20;
  --brown-light: #A0652A;
  --brown-pale: #C8956A;
  --brown-ghost: #F5EDE5;
  --brown-border: #E8D5C0;
  --accent-gold: #D4A843;
  --accent-teal: #2E8B7A;
  --accent-blue: #2563EB;
  --accent-red: #DC2626;
  --accent-green: #16A34A;
  --accent-orange: #EA580C;
  --bg-main: #FDFAF7;
  --bg-sidebar: #FFFFFF;
  --bg-card: #FFFFFF;
  --text-primary: #1C1410;
  --text-secondary: #6B5240;
  --text-muted: #9B8070;
  --shadow-sm: 0 1px 3px rgba(92,51,23,0.08);
  --shadow-md: 0 4px 16px rgba(92,51,23,0.12);
  --shadow-lg: 0 8px 32px rgba(92,51,23,0.16);
  --radius: 6px;
  --nav-h: 52px;
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { 
  height: 100%; 
  font-family: 'Noto Sans SC', sans-serif; 
  background: var(--bg-main); 
  color: var(--text-primary); 
  font-size: 13px; 
  overflow: hidden; 
}

#root {
  height: 100%;
}

.app-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-layout {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  background: var(--bg-main);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Global Element Plus Overrides */
.el-button--primary {
  background-color: var(--brown-dark) !important;
  border-color: var(--brown-dark) !important;
}
.el-button--primary:hover {
  background-color: var(--brown-mid) !important;
  border-color: var(--brown-mid) !important;
}
</style>
