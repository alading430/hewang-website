<template>
  <nav class="navbar navbar-expand-lg navbar-hewang sticky-top">
    <div class="container">
      <router-link class="navbar-brand d-flex align-items-center gap-2" to="/">
        <img src="/images/hewang-logo.png" alt="鹤网软件" height="32" style="border-radius: 6px;">
        <span>{{ $t('nav.brand') }}</span>
      </router-link>

      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu"
              aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
        <i class="bi bi-list" style="font-size: 1.5rem;"></i>
      </button>

      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-1">
          <li class="nav-item">
            <router-link class="nav-link" to="/" exact-active-class="active">
              <i class="bi bi-house me-1 d-lg-none"></i>{{ $t('nav.home') }}
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/cases" active-class="active">
              <i class="bi bi-briefcase me-1 d-lg-none"></i>{{ $t('nav.cases') }}
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/capabilities" active-class="active">
              <i class="bi bi-cpu me-1 d-lg-none"></i>{{ $t('nav.capabilities') }}
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/about" active-class="active">
              <i class="bi bi-info-circle me-1 d-lg-none"></i>{{ $t('nav.about') }}
            </router-link>
          </li>
          <li class="nav-item ms-lg-2">
            <router-link class="btn btn-gradient btn-sm" to="/contact">
              {{ $t('nav.contact') }}
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
