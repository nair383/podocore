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

  // 4. BANNER INTERACTIVO Y FILTRO DE PROMO NAVIDAD
  const ribbonMessage = document.getElementById('ribbonMessage');
  const cyclePromoBtn = document.getElementById('cyclePromoBtn');
  const promoMessages = [
    'Web + PodoCore integrada a $59.990 (1 mes gratis + dominio .cl) · Cupos limitados',
    '1 Página Web de podología a $35.990 pago único con botón directo a WhatsApp',
    'Pack 2 Páginas Web para colegas a $59.990 ($29.995 c/u) · Cupos limitados'
  ];
  let promoIndex = 0;

  if (ribbonMessage && cyclePromoBtn) {
    cyclePromoBtn.addEventListener('click', () => {
      promoIndex = (promoIndex + 1) % promoMessages.length;
      ribbonMessage.textContent = promoMessages[promoIndex];
    });
  }

  const tabs = document.querySelectorAll('.holiday-tab');
  const cards = document.querySelectorAll('.holiday-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.promoFilter;

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      cards.forEach(card => {
        const category = card.dataset.promoCategory;
        const show = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  const promoSelect = document.getElementById('cPromo');
  const messageInput = document.getElementById('cMessage');
  const selectPromoButtons = document.querySelectorAll('.select-promo-btn');

  selectPromoButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const promoName = btn.dataset.promoName;
      if (promoSelect && promoName) {
        promoSelect.value = promoName;
      }
      if (messageInput && promoName && !messageInput.value.includes(promoName)) {
        messageInput.value = `Me interesa cotizar: ${promoName}. `;
      }
      const targetForm = document.getElementById('heroDemoForm') || document.getElementById('contactPageForm');
      targetForm?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

});
