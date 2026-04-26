<template>
  <div class="home-page">
    <!-- ═══ Hero ═══ -->
    <section class="hero-section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-7">
            <div class="hero-title fade-in-up">
              让技术真正<br />
              <span class="highlight">服务于业务</span>
            </div>
            <p class="hero-subtitle fade-in-up delay-1">
              鹤网软件 — AI 驱动的软件技术服务商，专注企业级软件定制开发。
              覆盖出行、建筑、金融、教育、新能源、AI Agent 生态六大领域。
            </p>
            <div class="d-flex gap-3 flex-wrap fade-in-up delay-2">
              <router-link to="/cases" class="btn btn-gradient btn-lg">
                <i class="bi bi-briefcase me-2"></i>{{ $t('hero.ctaCases') }}
              </router-link>
              <router-link to="/contact" class="btn btn-outline-gradient btn-lg">
                <i class="bi bi-chat-dots me-2"></i>{{ $t('hero.ctaContact') }}
              </router-link>
            </div>

            <div class="hero-stats fade-in-up delay-3">
              <div class="row g-3">
                <div class="col-3 hero-stat-item">
                  <div class="value">4+</div>
                  <div class="label">{{ $t('stats.projects') }}</div>
                </div>
                <div class="col-3 hero-stat-item">
                  <div class="value">13+</div>
                  <div class="label">微服务模块</div>
                </div>
                <div class="col-3 hero-stat-item">
                  <div class="value">6</div>
                  <div class="label">{{ $t('stats.industries') }}</div>
                </div>
                <div class="col-3 hero-stat-item">
                  <div class="value">7×24</div>
                  <div class="label">{{ $t('stats.support') }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-5 d-none d-lg-block fade-in-up delay-2">
            <div class="position-relative">
              <!-- Decorative card stack -->
              <div style="width: 100%; height: 420px; position: relative;">
                <div class="card border-0 shadow-lg position-absolute"
                     style="width: 80%; top: 10px; right: 0; z-index: 3; border-radius: 16px; padding: 1.5rem;">
                  <div class="d-flex align-items-center gap-3 mb-3">
                    <div style="width: 40px; height: 40px; border-radius: 10px; background: var(--gradient); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 1.2rem;">
                      <i class="bi bi-shield-fill-check"></i>
                    </div>
                    <div>
                      <strong>鹤网软件</strong>
                      <small class="d-block text-muted">AI 驱动 · 全生命周期服务</small>
                    </div>
                  </div>
                  <div class="row g-2 text-center">
                    <div class="col-6">
                      <div class="p-2 rounded-3" style="background: var(--primary-light);">
                        <small class="fw-bold d-block" style="color: var(--primary);">Spring Cloud</small>
                        <small class="text-muted">微服务架构</small>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="p-2 rounded-3" style="background: #fef3c7;">
                        <small class="fw-bold d-block" style="color: #d97706;">IoT + AI</small>
                        <small class="text-muted">物联网智能分析</small>
                      </div>
                    </div>
                    <div class="col-6 mt-2">
                      <div class="p-2 rounded-3" style="background: #d1fae5;">
                        <small class="fw-bold d-block" style="color: #059669;">多端覆盖</small>
                        <small class="text-muted">PC/小程序/APP</small>
                      </div>
                    </div>
                    <div class="col-6 mt-2">
                      <div class="p-2 rounded-3" style="background: #ede9fe;">
                        <small class="fw-bold d-block" style="color: var(--secondary);">AI Agent</small>
                        <small class="text-muted">智能技术支持</small>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- Decorative behind -->
                <div class="card border-0 shadow position-absolute"
                     style="width: 75%; top: 50px; right: 10px; z-index: 2; border-radius: 16px; height: 250px; background: var(--gradient); opacity: 0.08;">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ Services ═══ -->
    <section class="section">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-accent-line mx-auto"></div>
          <h2 class="section-title">{{ $t('services.title') }}</h2>
          <p class="section-subtitle">{{ $t('services.subtitle') }}</p>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-4" v-for="(srv, idx) in services" :key="idx">
            <div class="feature-card fade-in-up" :class="'delay-' + (idx+1)">
              <div class="icon-wrap" :style="{ background: srv.bg }">
                <i :class="srv.icon" style="color: #fff;"></i>
              </div>
              <h5>{{ srv.title }}</h5>
              <p>{{ srv.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ Featured Cases ═══ -->
    <section class="section" style="background: var(--light-gray);">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-accent-line mx-auto"></div>
          <h2 class="section-title">{{ $t('cases.title') }}</h2>
          <p class="section-subtitle">{{ $t('cases.subtitle') }}</p>
        </div>
        <div class="row g-4">
          <!-- Lobster -->
          <div class="col-md-6 col-lg-4">
            <div class="case-card fade-in-up delay-1">
              <div class="case-header">
                <div class="case-icon" style="background: #e85d30;">🦞</div>
                <h5 class="case-title">{{ $t('cases.lobster.title') }}</h5>
              </div>
              <div class="case-body">
                <div class="case-tag" style="background: #fef3c7; color: #d97706;">AI Agent 生态</div>
                <p class="case-desc mt-2">{{ $t('cases.lobster.desc') }}</p>
                <router-link to="/cases" class="btn btn-sm btn-outline-gradient">{{ $t('cases.viewDetail') }}</router-link>
              </div>
            </div>
          </div>

          <!-- Travel -->
          <div class="col-md-6 col-lg-4">
            <div class="case-card fade-in-up delay-2">
              <div class="case-header">
                <div class="case-icon" style="background: var(--primary);">🚕</div>
                <h5 class="case-title">{{ $t('cases.travel.title') }}</h5>
              </div>
              <div class="case-body">
                <div class="case-tag" style="background: var(--primary-light); color: var(--primary);">出行</div>
                <p class="case-desc mt-2">{{ $t('cases.travel.desc') }}</p>
                <router-link to="/cases" class="btn btn-sm btn-outline-gradient">{{ $t('cases.viewDetail') }}</router-link>
              </div>
            </div>
          </div>

          <!-- Smart Site -->
          <div class="col-md-6 col-lg-4">
            <div class="case-card fade-in-up delay-3">
              <div class="case-header">
                <div class="case-icon" style="background: var(--secondary);">🏗️</div>
                <h5 class="case-title">{{ $t('cases.smartSite.title') }}</h5>
              </div>
              <div class="case-body">
                <div class="case-tag" style="background: #ede9fe; color: var(--secondary);">建筑 · IoT</div>
                <p class="case-desc mt-2">{{ $t('cases.smartSite.desc') }}</p>
                <router-link to="/cases" class="btn btn-sm btn-outline-gradient">{{ $t('cases.viewDetail') }}</router-link>
              </div>
            </div>
          </div>
        </div>

        <div class="text-center mt-4">
          <router-link to="/cases" class="btn btn-gradient">
            <i class="bi bi-arrow-right me-2"></i>查看全部案例
          </router-link>
        </div>
      </div>
    </section>

    <!-- ═══ CTA ═══ -->
    <section class="cta-section text-center">
      <div class="container">
        <h2 class="mb-3">让技术真正服务于业务</h2>
        <p class="mb-4" style="max-width: 600px; margin-left: auto; margin-right: auto;">
          无论您需要从零搭建新系统，还是维护重构现有平台，鹤网软件都能为您提供专业的解决方案。
        </p>
        <router-link to="/contact" class="btn btn-cta btn-lg">
          <i class="bi bi-chat-dots me-2"></i>{{ $t('common.getStarted') }}
        </router-link>
      </div>
    </section>

    <!-- ═══ Tech Stack Overview ═══ -->
    <section class="section">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-accent-line mx-auto"></div>
          <h2 class="section-title">{{ $t('tech.title') }}</h2>
          <p class="section-subtitle">{{ $t('tech.subtitle') }}</p>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-3" v-for="(st, idx) in techStacks" :key="idx">
            <div class="tech-card fade-in-up" :class="'delay-' + (idx+1)">
              <div class="tech-icon" :style="{ background: st.bg }">
                <i :class="st.icon"></i>
              </div>
              <h5>{{ st.title }}</h5>
              <div v-for="(item, i) in st.items" :key="i" class="stack-item">
                <i class="bi bi-circle-fill"></i> {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const services = [
  { title: '企业级开发', desc: '精通 Spring Cloud 微服务架构，Nacos+Dubbo 服务治理，高并发高可用系统设计', icon: 'bi bi-layers', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
  { title: '物联网 IoT', desc: 'Netty/MQTT 设备接入，实时数据采集与监控，设备固件升级管理', icon: 'bi bi-wifi', bg: 'linear-gradient(135deg, #3b82f6, #06b6d4)' },
  { title: 'AI 智能分析', desc: 'AI 视觉识别（安全帽检测等），智能告警与预测分析，摄像头实时画面分析', icon: 'bi bi-cpu', bg: 'linear-gradient(135deg, #10b981, #06b6d4)' },
  { title: '多端覆盖', desc: 'PC 管理后台 + 微信小程序 + Android/iOS APP + 公众号/企业微信统一管理', icon: 'bi bi-phone', bg: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
  { title: '系统集成', desc: '支付/地图/短信 API 集成，第三方平台对接，开放平台 API 设计', icon: 'bi bi-link-45deg', bg: 'linear-gradient(135deg, #ec4899, #a855f7)' },
  { title: '运维与重构', desc: '系统维护与性能优化，数据库迁移重构，长期维保服务', icon: 'bi bi-gear', bg: 'linear-gradient(135deg, #1e293b, #475569)' },
]

const techStacks = [
  { title: '后端主力', icon: 'bi bi-server', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)', items: ['Spring Boot / Cloud', 'Nacos + Dubbo', 'MyBatis + XXL-Job'] },
  { title: '前端框架', icon: 'bi bi-window-stack', bg: 'linear-gradient(135deg, #3b82f6, #06b6d4)', items: ['Vue 2 / Vue 3', 'Element UI / Bootstrap 5', 'ECharts / 小程序'] },
  { title: '数据层', icon: 'bi bi-database', bg: 'linear-gradient(135deg, #10b981, #06b6d4)', items: ['MySQL + Redis', 'InfluxDB 时序数据库', 'RabbitMQ + OSS'] },
  { title: '基础设施', icon: 'bi bi-box', bg: 'linear-gradient(135deg, #1e293b, #475569)', items: ['Docker + Nginx', 'Jenkins CI/CD', 'Netty + MQTT + Agent'] },
]
</script>
