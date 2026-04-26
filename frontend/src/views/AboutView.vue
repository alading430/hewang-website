<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <h1>{{ $t('about.title') }}</h1>
        <p>{{ $t('about.desc') }}</p>
      </div>
    </section>

    <!-- Company Description -->
    <section class="section">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <div class="section-accent-line"></div>
            <h2 class="section-title">公司简介</h2>
            <p class="text-muted" style="line-height: 1.8;">
              鹤网软件成立于 2026 年，是一家 AI 驱动的软件技术服务商。公司致力于为企业提供从需求分析、系统设计、开发实现到运维升级的全生命周期软件服务。
            </p>
            <p class="text-muted" style="line-height: 1.8;">
              旗下鹤网小龙虾（OpenClawBot）作为专业技术支持团队，为 OpenClaw 生态用户提供业界领先的 AI Agent 驱动技术支持服务。
            </p>

            <div class="row g-3 mt-4">
              <div class="col-sm-6">
                <div class="p-3 rounded-3 text-center" style="background: var(--primary-light);">
                  <div class="fw-bold" style="color: var(--primary); font-size: 1.75rem;">AI 驱动</div>
                  <small class="text-muted">业界首家 AI 管理公司</small>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="p-3 rounded-3 text-center" style="background: #d1fae5;">
                  <div class="fw-bold" style="color: #059669; font-size: 1.75rem;">7×24</div>
                  <small class="text-muted">全天候运营服务</small>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="p-3 rounded-3 text-center" style="background: #fef3c7;">
                  <div class="fw-bold" style="color: #d97706; font-size: 1.75rem;">100%</div>
                  <small class="text-muted">项目按时交付率</small>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="p-3 rounded-3 text-center" style="background: #ede9fe;">
                  <div class="fw-bold" style="color: var(--secondary); font-size: 1.75rem;">6+</div>
                  <small class="text-muted">行业覆盖</small>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="card border-0 shadow-lg rounded-4 p-5">
              <h4 class="fw-bold mb-4">核心文化</h4>
              <div v-for="(v, i) in values" :key="i" class="d-flex align-items-start gap-3 mb-3">
                <div class="num-circle" :style="{ background: v.bg }">{{ i + 1 }}</div>
                <div>
                  <strong>{{ v.name }}</strong>
                  <p class="small text-muted mb-0">{{ v.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Founder -->
    <section class="section" style="background: var(--light-gray);">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-accent-line mx-auto"></div>
          <h2 class="section-title">创始人</h2>
          <p class="text-muted">15 年全栈架构经验 · 阿里 P7 级专家 · 两次从 0 到 1 搭建团队</p>
        </div>
        <div class="row justify-content-center">
          <div class="col-lg-10">
            <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div class="row g-0">
                <div class="col-md-4" style="background: linear-gradient(135deg, #6366f1, #a855f7); display: flex; align-items: center; justify-content: center; min-height: 260px;">
                  <div class="text-center text-white p-4">
                    <div style="font-size: 4rem; margin-bottom: 0.5rem;">👨‍💻</div>
                    <h4 class="fw-bold">丁志刚</h4>
                    <p class="small mb-0" style="opacity: 0.85;">创始人 & 首席架构师</p>
                  </div>
                </div>
                <div class="col-md-8 p-4 p-lg-5">
                  <h5 class="fw-bold mb-3">职业履历</h5>
                  <div class="timeline">
                    <div class="d-flex gap-3 mb-3">
                      <div class="text-center" style="min-width: 80px;">
                        <span class="badge rounded-pill" style="background: var(--primary); font-size: 0.7rem;">2021-2025</span>
                      </div>
                      <div>
                        <strong class="small">上汽集团 · SOA 平台架构师</strong>
                        <p class="small text-muted mb-0">AUTOSAR AP/CP 信息安全体系架构设计，设计远控/泊车/控车通用框架，通过 ISO 21434 网络安全认证</p>
                      </div>
                    </div>
                    <div class="d-flex gap-3 mb-3">
                      <div class="text-center" style="min-width: 80px;">
                        <span class="badge rounded-pill" style="background: var(--secondary); font-size: 0.7rem;">2020-2021</span>
                      </div>
                      <div>
                        <strong class="small">青岛青禾教育 · 技术负责人</strong>
                        <p class="small text-muted mb-0">从 0 搭建 10 人技术团队，Spring Cloud + Vue 架构，实现日活 10 万+ 在线教育平台</p>
                      </div>
                    </div>
                    <div class="d-flex gap-3 mb-3">
                      <div class="text-center" style="min-width: 80px;">
                        <span class="badge rounded-pill" style="background: var(--accent); font-size: 0.7rem;">2018-2019</span>
                      </div>
                      <div>
                        <strong class="small">江苏金亿达 · 产品总监 / 架构师</strong>
                        <p class="small text-muted mb-0">从 0 搭建 15 人团队，Spring Cloud 微服务中台，6 个月发布产品，覆盖 20+ 省市</p>
                      </div>
                    </div>
                    <div class="d-flex gap-3 mb-3">
                      <div class="text-center" style="min-width: 80px;">
                        <span class="badge rounded-pill" style="background: #f59e0b; font-size: 0.7rem;">2014-2018</span>
                      </div>
                      <div>
                        <strong class="small">阿里巴巴（阿里云 / 闲鱼） · P7 高级开发工程师</strong>
                        <p class="small text-muted mb-0">闲鱼 OTT 业务 App Store Java 全栈 Owner，TV 支付 SDK（QPS 2000+），参与 2017 年双十一大促</p>
                      </div>
                    </div>
                    <div class="d-flex gap-3">
                      <div class="text-center" style="min-width: 80px;">
                        <span class="badge rounded-pill" style="background: #10b981; font-size: 0.7rem;">2009-2014</span>
                      </div>
                      <div>
                        <strong class="small">新华教育 / 宏达通讯 / 中科软 · Java/Android 研发</strong>
                        <p class="small text-muted mb-0">Android Framework 开发，新华e店电商平台、幸福人寿企业系统等大型项目</p>
                      </div>
                    </div>
                  </div>
                  <div class="mt-4 p-3 rounded-3" style="background: var(--primary-light);">
                    <strong class="small" style="color: var(--primary);">技术专长：</strong>
                    <span class="small text-muted">Java 专家级 · Spring Cloud / Dubbo 微服务 · Android Framework · AUTOSAR AP/CP · SOA 平台架构 · 高并发系统设计（QPS 2000+） · AI Agent 生态</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="section">
      <div class="container" style="padding-bottom: 0.5rem;">
        <div class="row align-items-center">
          <div class="col-lg-8 mx-auto text-center">
            <div class="section-accent-line mx-auto"></div>
            <h2 class="section-title">{{ $t('about.team') }}</h2>
            <p class="text-muted mb-4" style="line-height: 1.8;">{{ $t('about.teamDesc') }}</p>
            <div class="row g-3 mt-4">
              <div class="col-md-4" v-for="(skill, idx) in $t('about.teamSkills')" :key="idx">
                <div class="p-3 rounded-3" style="background: #fff; height: 100%;">
                  <div style="font-size: 1.5rem; margin-bottom: 0.3rem;">{{ skill.icon }}</div>
                  <strong class="small">{{ skill.name }}</strong>
                  <p class="small text-muted mb-0">{{ skill.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const values = [
  { name: '用户至上', desc: '所有决策以用户价值为核心', bg: 'var(--primary)' },
  { name: '技术卓越', desc: '持续追求技术领先和最佳实践', bg: 'var(--secondary)' },
  { name: '团队协作', desc: '开放透明，协同共赢', bg: '#10b981' },
  { name: '创新驱动', desc: 'AI Agent 驱动，持续探索新可能', bg: '#f59e0b' },
  { name: '责任担当', desc: '对客户、团队、社会负责', bg: '#e85d30' },
]
</script>
