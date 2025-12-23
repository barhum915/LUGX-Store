const container = document.querySelector('.container');
const registerBth = document.querySelector('.register-btn');
const loginBth = document.querySelector('login-btn');

registerBth.addEventListener('click',()=>{
container.classList.add('active');    
})

loginBth.addEventListener('click',()=>{
    container.classList.remove('active');
})