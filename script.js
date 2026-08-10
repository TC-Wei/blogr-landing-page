const headerNav = document.querySelector('.header nav')
const hamburger = document.querySelector('.hamburger')
const mark = document.querySelector('.mark')

hamburger.addEventListener('click',()=>{
    mark.classList.toggle('newMark')
    headerNav.classList.toggle('openheaderNav')
    
})

mark.addEventListener('click',()=>{
    mark.classList.toggle('newMark')
    headerNav.classList.toggle('openheaderNav')
    
})