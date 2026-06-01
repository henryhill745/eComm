// Cube
const cube = document.querySelector('.cube')
const topXControl = document.querySelector('.top-x-control')
const bottomXControl = document.querySelector('.bottom-x-control')
const leftYControl = document.querySelector('.left-y-control')
const rightYControl = document.querySelector('.right-y-control')
const topZControl = document.querySelector('.top-z-control')
const bottomZControl = document.querySelector('.bottom-z-control')

let x = 0
let y = 0
let z = 0
let bool = true
let interval;

topXControl.addEventListener('click', () => {
    cube.style.transform = `rotateX(${x += 20}deg) 
    rotateY(${y}deg) rotateZ(${z}deg)`
})
bottomXControl.addEventListener('click', () => {
    cube.style.transform = `rotateX(${x -= 20}deg) 
    rotateY(${y}deg) rotateZ(${z}deg)`
})
leftYControl.addEventListener('click', () => {
    cube.style.transform = `rotateY(${y += 20}deg)
    rotateX(${x}deg) rotateZ(${z}deg)`
})
rightYControl.addEventListener('click', () => {
    cube.style.transform = `rotateY(${y -= 20}deg)
    rotateX(${x}deg) rotateZ(${z}deg)`
})  
topZControl.addEventListener('click', () => {
    cube.style.transform = `rotateZ(${z += 20}deg)
    rotateX(${x}deg) rotateY(${y}deg)`
})
bottomZControl.addEventListener('click', () => {
    cube.style.transform = `rotateZ(${z -= 20}deg)
    rotateX(${x}deg) rotateY(${y}deg)`
})

const playPause = () => {
    if(bool) {
        interval = setInterval(() => {
            cube.style.transform = `rotateX(${x}deg) 
            rotateY(${y++}deg) rotateZ(${z}deg)`
        }, 100)
    } else {
        clearInterval(interval)
    }
}

playPause()

document.querySelector('.controls').addEventListener('mouseover', () => {
    bool = false
    playPause()
})
document.querySelector('.controls').addEventListener('mouseout', () => {
    bool = true
    playPause()
})

// End of Cube

// Slideshow functionality
const slideshowDivs=() => {
    for(let i = 1; i <= 5; i++){
        const div = document.createElement('div');
        
        div.style.backgroundImage = `url("C:/Users/Vivobook/Documents/projectupgrade/eCommerce/eCom images/slideshow/section-1-bg-${i}.jpg")`;

        i===1 && div.classList.add('change');

        document.querySelector('.slideshow').appendChild(div);
    }  
} 
slideshowDivs();  

const divs = document.querySelectorAll('.slideshow div');
let a = 1


const slideshow = () =>{
    setInterval(() => {
    a++

    const div = document.querySelector('.slideshow .change')
        
        div.classList.remove('change')

        if(a < divs.length){
            div.nextElementSibling.classList.add('change')
        }else{
            divs[0].classList.add('change')
            a = 1
        }
    }, 20000)
}

slideshow()
// End of slideshow functionality