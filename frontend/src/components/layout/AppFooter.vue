<template>
  <footer class="footer-hewang">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <div class="d-flex align-items-center gap-2 mb-2">
            <img src="/images/hewang-logo.png" alt="鹤网软件" height="24" style="border-radius: 4px;">
            <div class="footer-brand mb-0">{{ $t('footer.brand') }}</div>
          </div>
          <p class="small mb-3" style="max-width: 300px;">{{ $t('footer.tagline') }}</p>
          <p class="small mb-0">
            <i class="bi bi-envelope me-1"></i> alading430@163.com
          </p>
          <p class="small">
            <i class="bi bi-telephone me-1"></i> 13039360430
          </p>
        </div>

        <div class="col-lg-2 col-md-4">
          <h6>{{ $t('footer.nav') }}</h6>
          <ul class="list-unstyled small">
            <li class="mb-2"><router-link to="/">{{ $t('nav.home') }}</router-link></li>
            <li class="mb-2"><router-link to="/cases">{{ $t('nav.cases') }}</router-link></li>
            <li class="mb-2"><router-link to="/capabilities">{{ $t('nav.capabilities') }}</router-link></li>
            <li class="mb-2"><router-link to="/about">{{ $t('nav.about') }}</router-link></li>
          </ul>
        </div>

        <div class="col-lg-2 col-md-4">
          <h6>{{ $t('footer.legal') }}</h6>
          <ul class="list-unstyled small">
            <li class="mb-2"><router-link to="/privacy">{{ $t('footer.privacy') }}</router-link></li>
            <li class="mb-2"><router-link to="/agreement">{{ $t('footer.agreement') }}</router-link></li>
          </ul>
        </div>

        <div class="col-lg-4 col-md-4">
          <h6>{{ $t('footer.contact') }}</h6>
          <p class="small mb-1">
            <i class="bi bi-envelope me-1"></i> alading430@163.com
          </p>
          <p class="small mb-1">
            <i class="bi bi-telephone me-1"></i> 13039360430
          </p>
          <p class="small mb-0">
            <i class="bi bi-clock me-1"></i> {{ $t('contact.workHoursText') }}
          </p>
        </div>
      </div>

      <hr class="footer-divider" />
      <div class="d-flex flex-wrap justify-content-between align-items-center">
        <p class="small mb-0">{{ $t('footer.copyright') }}</p>
        <p class="small mb-0">{{ $t('footer.aiNote') }}</p>
      </div>
    </div>
  </footer>
</template>
