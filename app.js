/**
 * Dark Mode Toggle
 * Persists the user's theme preference in localStorage.
 */
(function () {
  const STORAGE_KEY = 'eventilamezia-theme';
  const html = document.documentElement;

  // Apply saved theme immediately (before DOMContentLoaded) to prevent flash
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const toggleBtn = document.getElementById('darkModeToggle');

    if (!toggleBtn) return;

    function getCurrentTheme() {
      return html.getAttribute('data-theme') || 'light';
    }

    function setTheme(theme) {
      html.setAttribute('data-theme', theme);
      localStorage.setItem(STORAGE_KEY, theme);
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Attiva modalità chiara' : 'Attiva modalità scura'
      );
    }

    toggleBtn.addEventListener('click', function () {
      const newTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });

    // Sync with OS preference changes
    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', function (e) {
        // Only auto-switch if user hasn't manually set a preference
        if (!localStorage.getItem(STORAGE_KEY)) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      });

    // Set initial aria-label
    toggleBtn.setAttribute(
      'aria-label',
      getCurrentTheme() === 'dark' ? 'Attiva modalità chiara' : 'Attiva modalità scura'
    );
  });
})();

/**
 * Chat Widget
 */
(function () {
  const BOT_RESPONSES = {
    'Quali eventi ci sono questo mese?':
      'Questo mese abbiamo tantissimi eventi! 🎉 Puoi vedere tutti gli eventi nella sezione "Prossimi eventi" qui sopra. Ci sono concerti, mostre d\'arte, teatro, sagre e tanto altro!',
    'Come posso proporre un evento?':
      'Per proporre un evento, puoi compilare il modulo nella sezione Contatti oppure scriverci a info@eventilamezia.it. Il nostro team valuterà la tua proposta entro 48 ore! 📩',
    'Come vi contatto?':
      'Puoi contattarci in diversi modi:\n📧 info@eventilamezia.it\n📞 +39 0968 000000\n🕐 Lun–Ven: 9:00–18:00\nOppure usa il modulo nella sezione Contatti!',
  };

  const FALLBACK_RESPONSES = [
    'Grazie per il tuo messaggio! Il nostro team ti risponderà al più presto. 😊',
    'Ottima domanda! Per maggiori informazioni puoi contattarci via email a info@eventilamezia.it.',
    'Certo! Puoi trovare tutte le informazioni che cerchi nelle sezioni del sito. Hai altre domande?',
    'Siamo qui per aiutarti! Se hai bisogno di supporto, non esitare a scriverci. 🙌',
  ];

  document.addEventListener('DOMContentLoaded', function () {
    const widget = document.getElementById('chatWidget');
    const toggleBtn = document.getElementById('chatToggle');
    const closeBtn = document.getElementById('chatClose');
    const panel = document.getElementById('chatPanel');
    const messagesEl = document.getElementById('chatMessages');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSend');
    const quickRepliesEl = document.getElementById('chatQuickReplies');

    if (!widget || !toggleBtn) return;

    let isOpen = false;
    let fallbackIndex = 0;

    function formatTime() {
      return new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    }

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function addMessage(text, sender) {
      const msg = document.createElement('div');
      msg.className = 'chat-message chat-message--' + sender;

      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      bubble.textContent = text;

      const time = document.createElement('div');
      time.className = 'chat-time';
      time.textContent = formatTime();

      msg.appendChild(bubble);
      msg.appendChild(time);
      messagesEl.appendChild(msg);
      scrollToBottom();
      return msg;
    }

    function showTyping() {
      const msg = document.createElement('div');
      msg.className = 'chat-message chat-message--bot chat-typing';
      msg.innerHTML = '<div class="chat-bubble"><span class="chat-typing-dot"></span><span class="chat-typing-dot"></span><span class="chat-typing-dot"></span></div>';
      messagesEl.appendChild(msg);
      scrollToBottom();
      return msg;
    }

    function getBotResponse(userText) {
      const exact = BOT_RESPONSES[userText];
      if (exact) return exact;
      const fallback = FALLBACK_RESPONSES[fallbackIndex % FALLBACK_RESPONSES.length];
      fallbackIndex++;
      return fallback;
    }

    function sendMessage(text) {
      text = text.trim();
      if (!text) return;

      // Clear quick replies after first user message
      quickRepliesEl.innerHTML = '';

      addMessage(text, 'user');
      input.value = '';
      sendBtn.disabled = true;

      const typing = showTyping();
      const delay = 800 + Math.random() * 600;

      setTimeout(function () {
        typing.remove();
        addMessage(getBotResponse(text), 'bot');
        sendBtn.disabled = false;
        input.focus();
      }, delay);
    }

    function openChat() {
      isOpen = true;
      widget.classList.add('chat-widget--open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', 'Chiudi chat');
      panel.setAttribute('aria-hidden', 'false');
      // Remove badge if present
      const badge = toggleBtn.querySelector('.chat-badge');
      if (badge) badge.remove();
      setTimeout(function () { input.focus(); }, 250);
    }

    function closeChat() {
      isOpen = false;
      widget.classList.remove('chat-widget--open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', 'Apri chat');
      panel.setAttribute('aria-hidden', 'true');
      toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', function () {
      isOpen ? closeChat() : openChat();
    });

    closeBtn.addEventListener('click', closeChat);

    form.addEventListener('submit', function () {
      sendMessage(input.value);
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input.value);
      }
    });

    // Quick reply buttons
    quickRepliesEl.addEventListener('click', function (e) {
      const btn = e.target.closest('.chat-quick-reply');
      if (btn) {
        sendMessage(btn.dataset.message);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) closeChat();
    });

    // Show a notification badge after 3s to draw attention
    setTimeout(function () {
      if (!isOpen) {
        const badge = document.createElement('span');
        badge.className = 'chat-badge';
        badge.textContent = '1';
        badge.setAttribute('aria-hidden', 'true');
        toggleBtn.appendChild(badge);
      }
    }, 3000);
  });
})();
