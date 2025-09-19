// Fill the contact form with your details
function fillContact(){
  document.getElementById('contact-name').value = 'Salauvdeen';
  document.getElementById('contact-email').value = 'hsalauv38@gmail.com';
  document.getElementById('contact-message').value =
    'Hello — I would like to get in touch regarding a front-end opportunity.';
  document.getElementById('contact-message').focus();
}

// Handle submit: open mailto: with subject and body
function handleSubmit(e){
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById('contact-name').value.trim());
  const email = encodeURIComponent(document.getElementById('contact-email').value.trim());
  const message = encodeURIComponent(document.getElementById('contact-message').value.trim());

  if(!name || !email || !message){
    alert('Please complete all fields.');
    return false;
  }

  const to = 'hsalauv38@gmail.com';
  const subject = encodeURIComponent('Portfolio Contact from ' + name);
  const body = encodeURIComponent(
    'Name: ' + decodeURIComponent(name) + '\n' +
    'Email: ' + decodeURIComponent(email) + '\n' +
    'Phone: +91 96299 11740\n\n' +
    decodeURIComponent(message)
  );

  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  return false;
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(ev){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      ev.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});