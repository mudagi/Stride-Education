// Draft-only interactions; no form is submitted or stored in a database.
const search = document.querySelector('#site-search');
if (search) {
 search.addEventListener('input', e => {
  const term = e.target.value.trim().toLowerCase();
  const cards = document.querySelectorAll('[data-keywords]');
  let visible = 0;
  cards.forEach(card => {const show=card.dataset.keywords.includes(term);card.hidden=!show;if(show)visible++;});
  document.querySelector('#search-status').textContent=`${visible} programme(s) displayed`;
 });
}
const form=document.querySelector('#enquiry-form');
if(form){form.addEventListener('submit',e=>{
 e.preventDefault();
 let valid=true;
 const rules=[['fullName',x=>x.trim().length>0,'Please enter your name.'],['email',x=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x),'Enter a valid email address.'],['phone',x=>/^\d{1,15}$/.test(x),'Use digits only, up to 15 digits.'],['message',x=>x.trim().length>0,'Please enter a message.']];
 rules.forEach(([id,test,msg])=>{const el=document.getElementById(id),good=test(el.value),out=document.querySelector('#'+id+'-error');out.textContent=good?'':msg;el.setAttribute('aria-invalid',String(!good));if(!good)valid=false;});
 const note=document.getElementById('form-status');note.textContent=valid?'Draft demonstration only: details were validated but NOT sent or stored.':'Please correct the highlighted fields.';
 });}
