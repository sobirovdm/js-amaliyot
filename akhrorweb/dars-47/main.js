let elements = document.querySelectorAll('p');

elements.forEach(element => {
    if (element.textContent.includes('success')) {
        element.classList.add('success');
    }

    if (element.textContent.includes('error')) {
        element.classList.add('error');
    }
})

