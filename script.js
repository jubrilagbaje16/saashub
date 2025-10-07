const getIcon  = document.querySelector('.icon')
const nav = document.querySelector('nav')

getIcon.addEventListener('click', ()=>{
    nav.classList.toggle('click')
})