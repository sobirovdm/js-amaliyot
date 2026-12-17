const btn = document.querySelector('.btn');
const overlay = document.querySelector('.overlay');


btn.addEventListener('click', (e) => {
    // if(overlay.hidden === false) {
    //     overlay.hidden = true;
    // } else {
    //     overlay.hidden = false;
    // }

    overlay.classList.add('p1');
    console.log(overlay.attributes);
})