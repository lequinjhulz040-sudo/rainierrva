// Sidebar Active State

const sideButtons =
document.querySelectorAll('.side-btn');

sideButtons.forEach(btn => {

btn.addEventListener('click', () => {

sideButtons.forEach(b =>
b.classList.remove('active'));

btn.classList.add('active');

});

});

// Header Menu Active State

const menuButtons =
document.querySelectorAll('.menu-btn');

menuButtons.forEach(btn => {

btn.addEventListener('click', () => {

menuButtons.forEach(b =>
b.classList.remove('active'));

btn.classList.add('active');

});

});

// Report Button Demo

const reportBtn =
document.querySelector('.submit-btn');

if(reportBtn){

reportBtn.addEventListener('click', () => {

alert(
'Report submitted successfully!'
);

});

}