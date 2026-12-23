// Edit contact details and gallery photos here.
// Upload new photos beside index.html and add a line inside photos, for example
// ['wedding.jpg', 'Wedding reception'],
// The first photo opens the home slideshow.

const hall = {
  phone: '(260) 760-0425',
  email: 'Timmyspizza@yahoo.com',
  address: '1346 S Randolph Street, Garrett, IN 46738',
  instagram: 'TimmysHall',
  facebook: 'https://www.facebook.com/groups/705976487729732/user/61555802021550/',
  photos: [
    ['graduation.jpg', 'Graduation Party'],
    ['birthday.jpg', '17th Birthday'],
    ['family.jpg', "Jimmy’s First Birthday"],
  ],
  galleryOnly: [
    ['banquet.webp', 'Banquet Buffet'],
    ['table-setting.webp', 'Company Party'],
  ]
};
const get = id => document.getElementById(id);

document.querySelectorAll('[data-call]').forEach(a => a.href = 'tel:' + hall.phone.replace(/[^+0-9]/g,''));
document.querySelectorAll('[data-phone]').forEach(a => a.textContent = hall.phone);
if(get('info')) {
get('email').textContent = hall.email;
get('email').href = 'mailto:' + hall.email;
get('instagram').href = 'https://www.instagram.com/' + hall.instagram.replace(/^@/,'') + '/';
get('facebook').href = hall.facebook;
get('address').textContent = hall.address;
const locationQuery = encodeURIComponent(hall.address);
get('directions').href = 'https://www.google.com/maps/dir/?api=1&destination=' + locationQuery;
get('map').src = 'https://maps.google.com/maps?q=' + locationQuery + '&z=16&output=embed';

}

const menu = get('menu');
const opened = () => menu.getAttribute('aria-expanded') === 'true';
menu.onclick = () => menu.setAttribute('aria-expanded',String(!opened()));
get('links').onclick = () => menu.setAttribute('aria-expanded','false');
const modal = document.querySelector('dialog');
const slides = (modal ? hall.photos.concat(hall.galleryOnly) : hall.photos).map(([file,title]) => ({
  src: file, title
}));
let active = 0, viewed = 0;
function display(index, full) {
  const i = (index + slides.length) % slides.length;
  const image = get(full ? 'large' : 'cover');
  image.src = slides[i].src;
  image.alt = slides[i].title;
  if(full) {
    viewed = i;
    get('caption').textContent = slides[i].title;
  } else {
    active = i;
    get('count').textContent = String(i+1).padStart(2,'0') + ' / ' + String(slides.length).padStart(2,'0');
  }
}
if(modal) slides.forEach(({src,title},i) => {
  const button = document.createElement('button');
  const image = new Image();
  image.src = src;
  image.alt = '';
  button.append(image,title);
  button.onclick = () => { display(i,true); modal.showModal(); };
  get('gallery').append(button);
});
function move(step) {
  display((modal?.open ? viewed : active) + step, modal?.open);
}
document.querySelectorAll('[data-step]').forEach(button => {
  button.onclick = () => move(Number(button.dataset.step));
});
if(modal) get('close').onclick = () => modal.close();
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && opened()) {menu.click(); menu.focus();}
  if(!modal?.open) return;
  if(e.key === 'ArrowRight') move(1);
  if(e.key === 'ArrowLeft') move(-1);
});
if(get('cover') && slides.length) display(0,false);

