document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.header__btns-ih')
    const menu = document.querySelector('.navigation')
    const body = document.querySelector('body')

    menuToggle.addEventListener('click', () => {
        menu.classList.toggle('navigation--active')
        body.classList.toggle('body--menu')

        menuToggle.src = menuToggle.src.includes('icon-hamburger') ? './images/icon-close.svg' : './images/icon-hamburger.svg'
    })
})