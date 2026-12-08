'use strict';
const descriptions = {
  tcp: 'An ordered byte stream. Acknowledgements and retransmission support reliable delivery.',
  udp: 'Independent datagrams. Delivery and ordering are not guaranteed; the application decides how to handle missing data.'
};
document.querySelectorAll('[data-protocol]').forEach(button => {
  button.addEventListener('click', () => {
    const protocol = button.dataset.protocol;
    document.querySelectorAll('[data-protocol]').forEach(other => {
      other.setAttribute('aria-pressed', String(other === button));
    });
    document.getElementById('protocol-label').textContent = protocol.toUpperCase();
    document.getElementById('protocol-description').textContent = descriptions[protocol];
  });
});
document.querySelectorAll('.cards a').forEach(link => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target instanceof HTMLDetailsElement) target.open = true;
  });
});
