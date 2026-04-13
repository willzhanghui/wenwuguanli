<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue';

const mapContainer = ref<HTMLElement | null>(null);
let map: any = null;

const T = (window as any).T;
const token = 'b5de8c428b2dbb5e9894f02ffdc5cff8';

onMounted(() => {
  if (T) {
    // Initialize Tianditu map
    map = new T.Map(mapContainer.value);
    // Set center to Hubei (approximate)
    map.centerAndZoom(new T.LngLat(114.3055, 30.5928), 7);
    
    // Add controls
    const zoomControl = new T.Control.Zoom();
    map.addControl(zoomControl);
    
    const scaleControl = new T.Control.Scale();
    map.addControl(scaleControl);
    
    // Add some markers for cultural relics
    const points = [
      { lng: 114.3055, lat: 30.5928, name: '黄鹤楼' },
      { lng: 111.0000, lat: 32.4000, name: '武当山古建筑群' },
      { lng: 112.1800, lat: 30.3300, name: '荆州古城' }
    ];
    
    points.forEach(p => {
      const marker = new T.Marker(new T.LngLat(p.lng, p.lat));
      map.addOverLay(marker);
      
      const label = new T.Label({
        text: p.name,
        position: new T.LngLat(p.lng, p.lat),
        offset: new T.Point(10, -20)
      });
      map.addOverLay(label);

      // Add Info Window
      marker.addEventListener('click', () => {
        const infoWin = new T.InfoWindow();
        const content = `
          <div style="padding: 10px; font-family: sans-serif;">
            <h4 style="margin: 0 0 8px; color: #92400E;">${p.name}</h4>
            <p style="margin: 0; font-size: 12px; color: #666;">级别：国保单位</p>
            <p style="margin: 4px 0 0; font-size: 12px; color: #666;">类型：古建筑</p>
            <button style="margin-top: 10px; padding: 4px 8px; background: #92400E; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-size: 11px;">查看详情</button>
          </div>
        `;
        infoWin.setContent(content);
        marker.openInfoWindow(infoWin);
      });
    });
  } else {
    console.error('Tianditu API not loaded');
  }
});

onUnmounted(() => {
  if (map) {
    // Cleanup if necessary
  }
});
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div class="page-title">
        <span class="page-back">🗺️</span>
        <h2>文物地理分布图</h2>
      </div>
      <div class="page-actions">
        <el-button type="primary" size="small">导出地图</el-button>
      </div>
    </div>
    
    <div class="map-wrap">
      <div ref="mapContainer" class="map-container"></div>
      
      <div class="map-overlay">
        <div class="legend">
          <div class="legend-title">图例</div>
          <div class="legend-item"><span class="dot guo"></span>国保单位</div>
          <div class="legend-item"><span class="dot sheng"></span>省保单位</div>
          <div class="legend-item"><span class="dot shi"></span>市保单位</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; height: 100%; }
.page-header { padding: 14px 20px 10px; border-bottom: 1px solid var(--brown-border); display: flex; align-items: center; justify-content: space-between; background: #fff; flex-shrink: 0; }
.page-title { display: flex; align-items: center; gap: 8px; }
.page-title h2 { font-size: 15px; font-weight: 600; color: var(--text-primary); }

.map-wrap { flex: 1; position: relative; overflow: hidden; }
.map-container { width: 100%; height: 100%; }

.map-overlay { position: absolute; top: 20px; right: 20px; z-index: 1000; }
.legend { background: rgba(255, 255, 255, 0.9); padding: 12px; border-radius: 8px; border: 1px solid var(--brown-border); box-shadow: var(--shadow-md); }
.legend-title { font-size: 12px; font-weight: 600; margin-bottom: 8px; color: var(--brown-dark); }
.legend-item { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--text-secondary); margin-bottom: 4px; }
.dot { width: 8px; height: 8px; border-radius: 50%; }
.dot.guo { background: var(--accent-red); }
.dot.sheng { background: var(--accent-blue); }
.dot.shi { background: var(--accent-orange); }
</style>
