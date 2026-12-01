
const acasa1 = document.getElementById('acasa');
const acasadrop1 = document.getElementById('acasadrop');

const acas = [acasa1, acasadrop1];

acas.forEach(acasa => {
    if(!acasa) return;
    acasa.addEventListener('click', function(){
        window.location.href= "index.html";
    });
});


const contact3 = document.getElementById('contact1');
const contact2 = document.getElementById('contact');
const cont = document.getElementById('btn2');

const contacts = [contact3, contact2, cont];

contacts.forEach(contact => {
    if(!contact) return;
    contact.addEventListener('click', function() {
        const mobileDrop = document.getElementById('mobile-drop');
        mobileDrop.style.left = '-300px';
        const footer = contact.dataset.footer;
        const idBottom = contact.dataset.target;
        window.location.href=`${footer}.html#${idBottom}`;
   })
})

document.addEventListener("DOMContentLoaded", function () {
    const bt = document.getElementById('btn1');
    if (!bt) return;
    bt.addEventListener('click', function() {
        window.location.href = "contabilitate.html";
    });
});



const p1 = document.getElementById('p1');
const p2 = document.getElementById('p2');
const p3 = document.getElementById('p3');
const p4 = document.getElementById('p4');
const p5 = document.getElementById('p5');
const p6 = document.getElementById('p6');
const p7 = document.getElementById('p7');
const p8 = document.getElementById('p8');

const m1 = document.getElementById('m1');
const m2 = document.getElementById('m2');
const m3 = document.getElementById('m3');
const m4 = document.getElementById('m4');
const m5 = document.getElementById('m5');
const m6 = document.getElementById('m6');
const m7 = document.getElementById('m7');
const m8 = document.getElementById('m8');


p = [p1, p2, p3, p4, p5, p6, p7, p8];
m = [m1, m2, m3, m4, m5, m6, m7, m8];


p.forEach(p => {
    if(!p) return;
    p.addEventListener('click', function(){
        const page = p.dataset.page;
        const section = p.dataset.section;

        window.location.href=`${page}.html#${section}`;
    })
})
m.forEach(m => {
    if(!m) return;
    m.addEventListener('click', function(){
        const page = m.dataset.page;
        const section = m.dataset.section;

        window.location.href=`${page}.html#${section}`;
    })
})

/************************  GG  ****************************/

const svg = document.querySelectorAll('.cont');

svg.forEach(svg => {
    svg.addEventListener('click', function(){
        const page = svg.dataset.page;
        const section = svg.dataset.section;

        window.location.href = `${page}.html#${section}`;
    })
})