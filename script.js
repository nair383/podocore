/* ==========================================
   script.js - Comportamiento Interactivo PodoCore
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. MENÚ DESPLEGABLE PARA DISPOSITIVOS MÓVILES
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // 2. ACORDEÓN INTERACTIVO PARA PREGUNTAS FRECUENTES (FAQ)
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const accordionItem = header.parentElement;
      const isOpen = accordionItem.classList.contains('open');

      // Cerrar otros elementos abiertos
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('open');
      });

      if (!isOpen) {
        accordionItem.classList.add('open');
      }
    });
  });

  // 3. ENVÍO ASÍNCRONO OPTIMIZADO PARA FORMSPREE
  const handleFormSubmit = (formId, statusId) => {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);

    if (!form || !status) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Enviar';

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      status.className = 'form-status show loading';
      status.textContent = '⏳ Procesando tu solicitud de demo...';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Enviando...';
      }

      const data = new FormData(form);

      try {
        const response = await fetch(form.action, {
          method: form.method,
          body: data,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          status.className = 'form-status show success';
          status.innerHTML = '✅ <strong>¡Solicitud enviada!</strong> Te contactaremos en breve por WhatsApp o e-mail.';
          form.reset();
        } else {
          const result = await response.json();
          status.className = 'form-status show error';
          if (Object.hasOwn(result, 'errors')) {
            status.textContent = result.errors.map(error => error["message"]).join(", ");
          } else {
            status.textContent = '❌ Ocurrió un problema al enviar la solicitud. Intenta nuevamente.';
          }
        }
      } catch (error) {
        status.className = 'form-status show error';
        status.textContent = '❌ Error de conexión. Revisa tu red e intenta nuevamente.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  };

  handleFormSubmit('heroDemoForm', 'formStatusHero');
  handleFormSubmit('contactPageForm', 'formStatusContact');

});