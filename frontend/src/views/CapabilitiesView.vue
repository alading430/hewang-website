<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <h1>{{ $t('tech.title') }}</h1>
        <p>{{ $t('tech.subtitle') }}</p>
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="section">
      <div class="container">
        <div class="row g-4 mb-5">
          <div class="col-md-6 col-lg-3" v-for="(st, idx) in stacks" :key="idx">
            <div class="tech-card fade-in-up" :class="'delay-' + (idx+1)">
              <div class="tech-icon" :style="{ background: st.bg }">
                <i :class="st.icon"></i>
              </div>
              <h5>{{ st.title }}</h5>
              <div v-for="item in st.items" :key="item" class="stack-item">
                <i class="bi bi-circle-fill"></i> {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Detail -->
    <section class="section" style="background: var(--light-gray);">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-accent-line mx-auto"></div>
          <h2 class="section-title">服务能力详解</h2>
        </div>
        <div class="row g-4">
          <div class="col-lg-4 col-md-6" v-for="(srv, idx) in services" :key="idx">
            <div class="feature-card fade-in-up" :class="'delay-' + (idx+1)">
              <div class="icon-wrap" :style="{ background: srv.bg }">
                <i :class="srv.icon" style="color: #fff;"></i>
              </div>
              <h5>{{ srv.title }}</h5>
              <p>{{ srv.desc }}</p>
              <div v-if="srv.details" class="mt-3">
                <div v-for="d in srv.details" :key="d" class="small text-muted mb-1">
                  <i class="bi bi-arrow-right-circle me-1" style="color: var(--primary);"></i>{{ d }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Industry Coverage -->
    <section class="section">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-accent-line mx-auto"></div>
          <h2 class="section-title">行业覆盖</h2>
          <p class="section-subtitle">已覆盖出行、建筑、金融、教育、新能源、AI Agent 生态六大领域</p>
        </div>
        <div class="row g-3">
          <div class="col-md-4 col-lg-2" v-for="(ind, idx) in industries" :key="idx">
            <div class="text-center p-3 rounded-3 fade-in-up" :class="'delay-' + (idx+1)" style="background: var(--light-gray); height: 100%; transition: all 0.3s;">
              <div style="font-size: 2rem; margin-bottom: 0.5rem;">{{ ind.icon }}</div>
              <strong class="small d-block">{{ ind.name }}</strong>
              <small class="text-muted d-block">{{ ind.case }}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const stacks = [
  { title: '后端主力', icon: 'bi bi-server', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)', items: ['Spring Boot / Spring Cloud', 'Nacos 注册配置中心', 'Dubbo RPC 框架', 'MyBatis 持久层', 'XXL-Job 分布式调度'] },
  { title: '前端框架', icon: 'bi bi-window-stack', bg: 'linear-gradient(135deg, #3b82f6, #06b6d4)', items: ['Vue 2 / Vue 3', 'Element UI / Bootstrap 5', 'ECharts 数据可视化', '微信小程序原生', '高德/腾讯地图 SDK'] },
  { title: '数据层', icon: 'bi bi-database', bg: 'linear-gradient(135deg, #10b981, #06b6d4)', items: ['MySQL 8.0', 'Redis 5.0 缓存', 'InfluxDB 时序数据库', 'RabbitMQ 消息队列', '阿里云 OSS 文件存储'] },
  { title: '基础设施', icon: 'bi bi-box', bg: 'linear-gradient(135deg, #1e293b, #475569)', items: ['Docker 容器化部署', 'Nginx 反向代理', 'Jenkins CI/CD', 'Netty 高性能通信', 'MQTT 物联网协议'] },
]

const services = [
  { title: '企业级开发', icon: 'bi bi-layers', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)', desc: 'Spring Cloud 微服务架构，高并发系统设计', details: ['服务治理与熔断降级', '分布式事务处理', 'API 网关与统一认证'] },
  { title: '物联网 IoT', icon: 'bi bi-wifi', bg: 'linear-gradient(135deg, #3b82f6, #06b6d4)', desc: '设备接入与实时数据采集', details: ['Netty 长连接管理', 'MQTT 消息推送', '设备固件 OTA 升级'] },
  { title: 'AI 智能分析', icon: 'bi bi-cpu', bg: 'linear-gradient(135deg, #10b981, #06b6d4)', desc: '视频 AI 视觉分析，实时告警', details: ['安全帽/区域入侵检测', '烟火识别', '异常行为分析'] },
  { title: '多端覆盖', icon: 'bi bi-phone', bg: 'linear-gradient(135deg, #f59e0b, #ef4444)', desc: 'PC + 移动端全覆盖', details: ['Vue 管理后台', '微信小程序/公众号', 'Android/iOS APP'] },
  { title: '系统集成', icon: 'bi bi-link-45deg', bg: 'linear-gradient(135deg, #ec4899, #a855f7)', desc: '第三方平台无缝对接', details: ['支付/地图/短信集成', '开放平台 API', '数据同步与 ETL'] },
  { title: 'AI Agent 生态', icon: 'bi bi-robot', bg: 'linear-gradient(135deg, #e85d30, #f97316)', desc: 'OpenClaw 生态技术支持', details: ['智能知识库', 'Agent 技能包', '自动化诊断与运维'] },
  { title: '运维与重构', icon: 'bi bi-gear', bg: 'linear-gradient(135deg, #1e293b, #475569)', desc: '系统维护与优化', details: ['数据库迁移重构', '性能瓶颈分析', '长期维保服务'] },
]

const industries = [
  { icon: '🚕', name: '出行与交通', case: '白城95128' },
  { icon: '🏗️', name: '建筑与工程', case: '安辰智慧工地' },
  { icon: '🏦', name: '金融与风控', case: '泰州金控' },
  { icon: '🔬', name: '教育信息化', case: '科小侠' },
  { icon: '⚡', name: '新能源', case: 'Deye Copilot' },
  { icon: '🦞', name: 'AI Agent 生态', case: '鹤网小龙虾' },
]
</script>
