(function () {
  'use strict';

  const QuantUI = {
    // Tabs
    initTabs() {
      document.querySelectorAll('[data-ui-tabs]').forEach(root => {
        const buttons = root.querySelectorAll('[data-tab-target]');
        const setActive = (btn) => {
          const targetId = btn.getAttribute('data-tab-target');
          buttons.forEach(b => {
            b.classList.remove('bg-primary/10', 'text-primary', 'border-primary');
            b.classList.add('text-muted-foreground', 'border-transparent');
          });
          btn.classList.remove('text-muted-foreground', 'border-transparent');
          btn.classList.add('bg-primary/10', 'text-primary', 'border-primary');
          root.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
          const panel = document.getElementById(targetId);
          if (panel) panel.classList.remove('hidden');
        };
        buttons.forEach(btn => {
          btn.addEventListener('click', () => setActive(btn));
        });
        const active = root.querySelector('[data-tab-target].active-tab') || buttons[0];
        if (active) setActive(active);
      });
    },

    // Modals
    initModals() {
      const toggle = (modal, show) => {
        if (!modal) return;
        if (show) {
          modal.classList.remove('hidden');
          modal.classList.add('flex');
          document.body.classList.add('overflow-hidden');
        } else {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          document.body.classList.remove('overflow-hidden');
        }
      };
      document.querySelectorAll('[data-ui-modal-target]').forEach(trigger => {
        trigger.addEventListener('click', () => {
          const modal = document.getElementById(trigger.getAttribute('data-ui-modal-target'));
          toggle(modal, true);
        });
      });
      document.querySelectorAll('[data-ui-modal-close]').forEach(closer => {
        closer.addEventListener('click', () => {
          const modal = closer.closest('.ui-modal');
          toggle(modal, false);
        });
      });
      document.querySelectorAll('.ui-modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) toggle(modal, false);
        });
      });
    },

    // Dropdowns
    initDropdowns() {
      document.querySelectorAll('[data-ui-dropdown]').forEach(root => {
        const toggle = root.querySelector('[data-ui-dropdown-toggle]');
        const menu = root.querySelector('[data-ui-dropdown-menu]');
        if (!toggle || !menu) return;
        toggle.addEventListener('click', (e) => {
          e.stopPropagation();
          menu.classList.toggle('hidden');
        });
        menu.querySelectorAll('a, button').forEach(item => {
          item.addEventListener('click', () => menu.classList.add('hidden'));
        });
      });
      document.addEventListener('click', () => {
        document.querySelectorAll('[data-ui-dropdown-menu]').forEach(m => m.classList.add('hidden'));
      });
    },

    // Toasts
    toast(message, type = 'info') {
      const container = document.getElementById('ui-toast-container') || (() => {
        const c = document.createElement('div');
        c.id = 'ui-toast-container';
        c.className = 'fixed bottom-4 right-4 z-[100] flex flex-col gap-2';
        document.body.appendChild(c);
        return c;
      })();
      const el = document.createElement('div');
      const colors = {
        success: 'bg-[var(--quant-up)] text-white',
        error: 'bg-[var(--quant-down)] text-white',
        info: 'bg-primary text-primary-foreground',
        warning: 'bg-[var(--state-warning)] text-white'
      };
      el.className = `${colors[type] || colors.info} px-4 py-2 rounded-md shadow-lg text-sm font-medium transition-opacity duration-300`;
      el.textContent = message;
      container.appendChild(el);
      setTimeout(() => el.classList.add('opacity-0'), 2500);
      setTimeout(() => el.remove(), 3000);
    },

    // Step wizard
    initSteps() {
      document.querySelectorAll('[data-ui-step]').forEach(root => {
        const panels = root.querySelectorAll('[data-step-panel]');
        const buttons = root.querySelectorAll('[data-step]');
        const nextBtns = root.querySelectorAll('[data-step-next]');
        const prevBtns = root.querySelectorAll('[data-step-prev]');
        const show = (n) => {
          panels.forEach(p => p.classList.add('hidden'));
          const panel = root.querySelector(`[data-step-panel="${n}"]`);
          if (panel) panel.classList.remove('hidden');
          buttons.forEach(b => {
            const step = parseInt(b.getAttribute('data-step'), 10);
            if (step < n) b.classList.add('text-primary');
            if (step === n) b.classList.add('bg-primary', 'text-primary-foreground');
            if (step > n) {
              b.classList.remove('text-primary', 'bg-primary', 'text-primary-foreground');
            }
          });
          root.setAttribute('data-current-step', String(n));
        };
        nextBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const current = parseInt(root.getAttribute('data-current-step') || '1', 10);
            const max = panels.length;
            show(Math.min(current + 1, max));
          });
        });
        prevBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const current = parseInt(root.getAttribute('data-current-step') || '1', 10);
            show(Math.max(current - 1, 1));
          });
        });
        buttons.forEach(btn => {
          btn.addEventListener('click', () => show(parseInt(btn.getAttribute('data-step'), 10)));
        });
        show(1);
      });
    },

    // Loading state for buttons
    setLoading(btn, loading) {
      if (!btn) return;
      if (loading) {
        btn.disabled = true;
        btn.dataset.originalText = btn.innerHTML;
        btn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin inline mr-1"></i> 处理中...`;
      } else {
        btn.disabled = false;
        btn.innerHTML = btn.dataset.originalText || btn.innerHTML;
      }
      if (window.lucide) lucide.createIcons();
    },

    initAll() {
      this.initTabs();
      this.initModals();
      this.initDropdowns();
      this.initSteps();
    }
  };

  window.QuantUI = QuantUI;
  document.addEventListener('DOMContentLoaded', () => QuantUI.initAll());
})();
