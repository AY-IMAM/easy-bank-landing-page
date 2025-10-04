const navBar=document.querySelector('nav')
const menu=document.getElementById("menu-open")
const close=document.getElementById("menu-close")
const template=document.querySelectorAll('.template')

/*const template=document.querySelectorAll('.template')
const items=document.querySelectorAll('.items')*/

    /*window.addEventListener('scroll',run)
    run()
    function run(){
 const templateTrigger= window.innerHeight/5 *4
   template.forEach((box)=>{
    const boxTop=box.getBoundingClientRect().top
    if (boxTop<templateTrigger){
        box.classList.add('left')
        console.log(box);
    }else{
        box.classList.remove('left')
    }
   })
}*/
menu.addEventListener('click',()=>{
    navBar.classList.add('open')
})
close.addEventListener('click',()=>{
    navBar.classList.remove('open')
})


window.addEventListener('scroll', checkBox)
checkBox()
function checkBox(){
   const templateTrigger= window.innerHeight/3 *4
   template.forEach((box)=>{
    const boxTop=box.getBoundingClientRect().top
    if (boxTop<templateTrigger){
        box.classList.add('show')
    }else{
        box.classList.remove('show')
    }
   })
}
