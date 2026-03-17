const wrapper = document.querySelector('.wrapper');
const loginlink = document.querySelector('.login-link');
const registerlink = document.querySelector('.register-link');
const login = document.querySelector('.login');
const iconclose = document.querySelector('.icon-close');

registerlink.addEventListener('click', ()=> {
    wrapper.classList.add('active');
});
loginlink.addEventListener('click', ()=> {
    wrapper.classList.remove('active');
});
login.addEventListener('click', ()=> {
    wrapper.classList.add('active-popup');
    forgotWrapper.classList.remove('active-popup')
    resetpassWrapper.classList.remove('active-popup');
});
iconclose.addEventListener('click', ()=> {
    wrapper.classList.remove('active-popup');
});

const forgotLink = document.querySelector('.forgot-link');
const forgotWrapper = document.querySelector('.forgot-wrapper');
const forgotClose = forgotWrapper.querySelector('.icon-close');

forgotLink.addEventListener('click', ()=> {
    forgotWrapper.classList.add('active-popup');
    wrapper.classList.remove('active-popup')
});
forgotClose.addEventListener('click', ()=> {
    forgotWrapper.classList.remove('active-popup');
});

const forgotbtn = document.querySelector('.forgotbtn');
const resetpassWrapper = document.querySelector('.resetpass-wrapper');
const resetclose = resetpassWrapper.querySelector('.icon-close');

forgotbtn.addEventListener('click', ()=> {
    resetpassWrapper.classList.add('active-popup');
    forgotWrapper.classList.remove('active-popup')
});
resetclose.addEventListener('click', ()=> {
    resetpassWrapper.classList.remove('active-popup');
});

