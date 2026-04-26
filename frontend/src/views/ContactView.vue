<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <h1>{{ $t('contact.pageTitle') }}</h1>
        <p>{{ $t('contact.pageSubtitle') }}</p>
      </div>
    </section>

    <section class="section" style="background: #fff;">
      <div class="container">
        <div class="row g-5">
          <!-- Form -->
          <div class="col-lg-7">
            <div class="card border-0 shadow-sm rounded-4">
              <div class="card-body p-4 p-lg-5">
                <h4 class="fw-bold mb-4">{{ $t('contact.form.title') }}</h4>
                <form @submit.prevent="submitForm" class="contact-form">
                  <div class="mb-3">
                    <label class="form-label fw-medium">{{ $t('contact.form.name') }}</label>
                    <input type="text" class="form-control form-control-lg rounded-3" v-model="form.name" required />
                  </div>
                  <div class="mb-3">
                    <label class="form-label fw-medium">{{ $t('contact.form.email') }}</label>
                    <input type="email" class="form-control form-control-lg rounded-3" v-model="form.email" required />
                  </div>
                  <div class="mb-3">
                    <label class="form-label fw-medium">{{ $t('contact.form.subject') }}</label>
                    <input type="text" class="form-control form-control-lg rounded-3" v-model="form.subject" required />
                  </div>
                  <div class="mb-4">
                    <label class="form-label fw-medium">{{ $t('contact.form.message') }}</label>
                    <textarea class="form-control form-control-lg rounded-3" rows="5" v-model="form.message" required></textarea>
                  </div>
                  <button type="submit" class="btn btn-gradient btn-lg w-100" :disabled="submitting">
                    <span v-if="submitting" class="spinner-border spinner-border-sm me-2" role="status"></span>
                    {{ submitting ? $t('contact.form.sending') : $t('contact.form.submit') }}
                  </button>
                </form>
                <div v-if="submitSuccess" class="alert alert-success mt-3 mb-0 rounded-3">
                  <i class="bi bi-check-circle-fill me-2"></i>{{ $t('contact.form.success') }}
                </div>
                <div v-if="submitError" class="alert alert-danger mt-3 mb-0 rounded-3">
                  <i class="bi bi-exclamation-circle-fill me-2"></i>{{ $t('contact.form.error') }}
                </div>
              </div>
            </div>
          </div>

          <!-- Info -->
          <div class="col-lg-5">
            <div class="card border-0 shadow-sm rounded-4 h-100">
              <div class="card-body p-4 p-lg-5">
                <h4 class="fw-bold mb-4">{{ $t('contact.info.title') }}</h4>

                <div class="d-flex align-items-center gap-3 mb-4">
                  <div class="rounded-circle d-flex align-items-center justify-content-center"
                       style="width: 50px; height: 50px; background: var(--primary-light);">
                    <i class="bi bi-envelope-fill" style="color: var(--primary); font-size: 1.25rem;"></i>
                  </div>
                  <div>
                    <small class="text-muted d-block">{{ $t('contact.info.email') }}</small>
                    <strong>alading430@163.com</strong>
                  </div>
                </div>

                <div class="d-flex align-items-center gap-3 mb-4">
                  <div class="rounded-circle d-flex align-items-center justify-content-center"
                       style="width: 50px; height: 50px; background: #d1fae5;">
                    <i class="bi bi-telephone-fill" style="color: var(--success); font-size: 1.25rem;"></i>
                  </div>
                  <div>
                    <small class="text-muted d-block">{{ $t('contact.info.phone') }}</small>
                    <strong>13039360430</strong>
                  </div>
                </div>

                <div class="d-flex align-items-center gap-3">
                  <div class="rounded-circle d-flex align-items-center justify-content-center"
                       style="width: 50px; height: 50px; background: #fef3c7;">
                    <i class="bi bi-clock-fill" style="color: var(--warning); font-size: 1.25rem;"></i>
                  </div>
                  <div>
                    <small class="text-muted d-block">{{ $t('contact.info.workHours') }}</small>
                    <strong>{{ $t('contact.workHoursText') }}</strong>
                  </div>
                </div>

                <hr />
                <p class="text-muted small mb-0">
                  <i class="bi bi-info-circle me-1"></i>
                  {{ $t('contact.tip') }}
                </p>

                <div class="mt-4 p-3 rounded-3" style="background: var(--primary-light);">
                  <p class="small mb-1 fw-bold" style="color: var(--primary);">
                    <i class="bi bi-shield-fill-check me-1"></i>鹤网软件
                  </p>
                  <p class="small text-muted mb-0">让技术真正服务于业务</p>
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
import { ref } from 'vue'

const form = ref({ name: '', email: '', subject: '', message: '' })
const submitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref(false)

async function submitForm() {
  submitting.value = true
  submitSuccess.value = false
  submitError.value = false
  try {
    // API call placeholder
    await new Promise((resolve) => setTimeout(resolve, 1000))
    submitSuccess.value = true
    form.value = { name: '', email: '', subject: '', message: '' }
  } catch (e) {
    submitError.value = true
  } finally {
    submitting.value = false
  }
}
</script>
