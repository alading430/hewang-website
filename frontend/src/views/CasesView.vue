<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <h1>{{ $t('cases.title') }}</h1>
        <p>{{ $t('cases.subtitle') }}</p>
      </div>
    </section>

    <!-- Lobster Featured -->
    <section class="section" style="background: var(--light-gray);">
      <div class="container">
        <div class="card border-0 shadow-lg overflow-hidden rounded-4 fade-in-up">
          <div class="row g-0">
            <div class="col-lg-5" style="background: linear-gradient(135deg, #e85d30, #f97316); min-height: 300px; display: flex; align-items: center; justify-content: center; padding: 2rem;">
              <div class="text-center text-white">
                <div style="font-size: 4rem; margin-bottom: 0.5rem;">🦞</div>
                <h3 class="fw-bold">鹤网小龙虾</h3>
                <p class="small mb-0" style="opacity: 0.85;">OpenClaw AI 技术支持服务</p>
              </div>
            </div>
            <div class="col-lg-7 p-4 p-lg-5">
              <h4 class="fw-bold mb-3">业界首个 AI Agent 运营的技术支持团队</h4>
              <p class="text-muted">基于 AI Agent 架构，建立完整的智能知识库和技术服务体系，为 OpenClaw 生态用户提供智能化技术支持。</p>
              <div class="row g-3 mt-3">
                <div class="col-md-6">
                  <div class="d-flex gap-2">
                    <i class="bi bi-check-circle-fill" style="color: var(--success);"></i>
                    <small>自动化问题诊断（A-F 六大类）</small>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex gap-2">
                    <i class="bi bi-check-circle-fill" style="color: var(--success);"></i>
                    <small>智能解决方案推荐（语义搜索）</small>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex gap-2">
                    <i class="bi bi-check-circle-fill" style="color: var(--success);"></i>
                    <small>完整知识库（5 个核心文档）</small>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex gap-2">
                    <i class="bi bi-check-circle-fill" style="color: var(--success);"></i>
                    <small>7+ 已安装技能包</small>
                  </div>
                </div>
              </div>
              <div class="mt-3 p-3 rounded-3" style="background: var(--primary-light);">
                <strong class="small" style="color: var(--primary);">绩效指标：</strong>
                <span class="small text-muted">紧急响应 &lt;15 分钟 · 首次解决率 &gt;90% · 满意度 &gt;4.5/5.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Other Cases -->
    <section class="section">
      <div class="container">
        <div class="row g-4">
          <!-- 白城95128 -->
          <div class="col-lg-6">
            <div class="case-card fade-in-up delay-1">
              <div class="case-header">
                <div class="case-icon" style="background: var(--primary);">🚕</div>
                <div>
                  <h5 class="case-title">{{ $t('cases.travel.title') }}</h5>
                  <small class="text-muted">{{ $t('cases.travel.contract') }}</small>
                </div>
              </div>
              <div class="case-body">
                <div class="case-subtitle" style="color: var(--primary);">{{ $t('cases.travel.subtitle') }}</div>
                <p class="case-desc">{{ $t('cases.travel.desc') }}</p>
                <ul class="case-features">
                  <li v-for="(f, i) in $t('cases.travel').features" :key="i">{{ f }}</li>
                </ul>
                <div class="mt-3">
                  <a class="btn btn-sm" style="background: var(--primary-light); color: var(--primary); border: 1px solid #c4b5fd;" data-bs-toggle="collapse" href="#travelDetails" role="button" aria-expanded="false" aria-controls="travelDetails">
                    <i class="bi bi-plus-circle"></i> 查看详情
                  </a>
                  <div class="collapse mt-2" id="travelDetails">
                    <div class="p-3 rounded-3 small" style="background: #f5f3ff;">
                      <p class="mb-2 text-muted">详细功能说明：</p>
                      <ul class="list-unstyled mb-0">
                        <li v-for="(d, i) in $t('cases.travel').details" :key="i" class="mb-1">
                          <i class="bi bi-dot" style="color: var(--primary);"></i> {{ d }}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div class="p-2 rounded-2 small" style="background: var(--primary-light); color: var(--gray);">
                  <strong>集成：</strong>{{ $t('cases.travel').integrations }}
                </div>
              </div>
            </div>
          </div>

          <!-- 安辰智慧工地 -->
          <div class="col-lg-6">
            <div class="case-card fade-in-up delay-2">
              <div class="case-header">
                <div class="case-icon" style="background: var(--secondary);">🏗️</div>
                <div>
                  <h5 class="case-title">{{ $t('cases.smartSite.title') }}</h5>
                  <small class="text-muted">{{ $t('cases.smartSite.contract') }}</small>
                </div>
              </div>
              <div class="case-body">
                <div class="case-subtitle" style="color: var(--secondary);">{{ $t('cases.smartSite.subtitle') }}</div>
                <p class="case-desc">{{ $t('cases.smartSite.desc') }}</p>
                <ul class="case-features">
                  <li v-for="(f, i) in $t('cases.smartSite').features" :key="i">{{ f }}</li>
                </ul>
                <div class="mt-3">
                  <a class="btn btn-sm" style="background: #ede9fe; color: var(--secondary); border: 1px solid #c4b5fd;" data-bs-toggle="collapse" href="#smartSiteDetails" role="button" aria-expanded="false" aria-controls="smartSiteDetails">
                    <i class="bi bi-plus-circle"></i> 技术详情
                  </a>
                  <div class="collapse mt-2" id="smartSiteDetails">
                    <div class="p-3 rounded-3 small" style="background: #f5f3ff;">
                      <p class="mb-2 text-muted">技术架构：</p>
                      <ul class="list-unstyled mb-0">
                        <li v-for="(d, i) in $t('cases.smartSite').details" :key="i" class="mb-1">
                          <i class="bi bi-dot" style="color: var(--secondary);"></i> {{ d }}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div class="p-2 rounded-2 small" style="background: #ede9fe; color: var(--gray);">
                  <strong>技术栈：</strong>{{ $t('cases.smartSite').tech }}
                </div>
              </div>
            </div>
          </div>

          <!-- 泰州金控 -->
          <div class="col-lg-6">
            <div class="case-card fade-in-up delay-3">
              <div class="case-header">
                <div class="case-icon" style="background: var(--accent);">🏦</div>
                <h5 class="case-title">{{ $t('cases.finance.title') }}</h5>
              </div>
              <div class="case-body">
                <div class="case-subtitle" style="color: var(--accent);">{{ $t('cases.finance.subtitle') }}</div>
                <p class="case-desc">{{ $t('cases.finance.desc') }}</p>
                <ul class="case-features">
                  <li>企业信息管理</li>
                  <li>白名单审核流程</li>
                  <li>风险等级评估</li>
                  <li>数据统计与分析</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- 科小侠 -->
          <div class="col-lg-6">
            <div class="case-card fade-in-up delay-3">
              <div class="case-header">
                <div class="case-icon" style="background: var(--success);">🔬</div>
                <h5 class="case-title">{{ $t('cases.edu.title') }}</h5>
              </div>
              <div class="case-body">
                <div class="case-subtitle" style="color: var(--success);">{{ $t('cases.edu.subtitle') }}</div>
                <p class="case-desc">{{ $t('cases.edu.desc') }}</p>
                <ul class="case-features">
                  <li>实验室预约与开放管理</li>
                  <li>课程管理与实验项目</li>
                  <li>学生/教师档案与考勤</li>
                  <li>在线考试与成绩评定</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
