// Scroll Reveal Animation
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add('active');
}
});
});

reveals.forEach(el => observer.observe(el));


// COUNTERS
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

const counter = entry.target;
const target = +counter.getAttribute('data-target');

let count = 0;

const update = () => {

let increment = target / 100;

if(count < target){
count += increment;
counter.innerText = Math.ceil(count);
setTimeout(update, 20);
}else{
counter.innerText = target + "+";
}
};

update();

counterObserver.unobserve(counter);
}

});

},{threshold:0.5});

counters.forEach(counter => counterObserver.observe(counter));