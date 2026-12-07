// Keep the footer year current.
document.getElementById('year').textContent = new Date().getFullYear();

// Google Ads: report a conversion whenever someone taps a phone number.
// Paste the label from Google Ads (the part after the slash in
// "AW-18621315681/xxxxxxxx") between the quotes below.
var CALL_CONVERSION_LABEL = '';

document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
  link.addEventListener('click', function () {
    if (typeof gtag !== 'function') return;
    var number = link.getAttribute('href').replace('tel:', '');
    if (CALL_CONVERSION_LABEL) {
      gtag('event', 'conversion', {
        send_to: 'AW-18621315681/' + CALL_CONVERSION_LABEL,
        transport_type: 'beacon'
      });
    }
    // Also log a plain event, useful for Google Analytics or later setup.
    gtag('event', 'phone_call_click', { phone_number: number, transport_type: 'beacon' });
  });
});
