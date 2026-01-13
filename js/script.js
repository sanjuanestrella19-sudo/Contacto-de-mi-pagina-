document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contact-form');
  const subject = document.getElementById('subject');
  const otherInput = document.getElementById('other-subject');
  const status = document.getElementById('form-status');

  // Show/hide "other" field and adjust required
  subject.addEventListener('change', () => {
    if(subject.value === 'other'){
      otherInput.classList.remove('hidden');
      otherInput.setAttribute('required','');
      otherInput.focus();
    } else {
      otherInput.classList.add('hidden');
      otherInput.removeAttribute('required');
      otherInput.value='';
    }
    updateFieldValidity(subject);
  });

  // Helper to update error messages
  function updateFieldValidity(field){
    const id = field.id + '-error';
    const span = document.getElementById(id);
    if(!span) return;
    if(field.validity.valid){
      span.textContent='';
    } else if(field.validity.valueMissing){
      span.textContent='Este campo es obligatorio.';
    } else if(field.validity.typeMismatch){
      span.textContent='Formato no válido.';
    } else if(field.validity.patternMismatch){
      span.textContent='Formato no válido.';
    } else {
      span.textContent='Campo inválido.';
    }
  }

  // Native validation handlers
  Array.from(form.elements).forEach(el => {
    el.addEventListener('input', () => updateFieldValidity(el));
    el.addEventListener('blur', () => updateFieldValidity(el));
  });

  // On submit, use native validation, show messages and simulate send
  form.addEventListener('submit', function(e){
    e.preventDefault();
    // run validation updates
    Array.from(form.elements).forEach(el => updateFieldValidity(el));

    if(!form.checkValidity()){
      // focus first invalid
      const firstInvalid = form.querySelector(':invalid');
      if(firstInvalid) firstInvalid.focus();
      status.textContent = 'Corrige los errores antes de enviar.';
      status.classList.remove('sent');
      return;
    }

    // Simular envío
    status.textContent = 'Enviando...';
    const data = new FormData(form);
    // Here you would post to your server. We'll simulate with a timeout.
    setTimeout(()=>{
      status.textContent = '¡Mensaje enviado! Gracias por contactar.';
      status.classList.add('sent');
      document.getElementById('submit-btn').style.opacity = '0.9';
      form.reset();
      // hide other field if was visible
      otherInput.classList.add('hidden');
    }, 800);
  });

  // Reset handler clears status and errors
  form.addEventListener('reset', ()=>{
    status.textContent='';
    document.querySelectorAll('.error').forEach(s=>s.textContent='');
    otherInput.classList.add('hidden');
  });
});
