// typing animation

var typed = new Typed(".typing",{

strings:[
"Python Developer",
"Backend Engineer",
"Machine Learning Enthusiast",
"Full Stack Learner"
],

typeSpeed:70,
backSpeed:40,
loop:true

});


// scroll animation

function reveal(){

var reveals=document.querySelectorAll(".reveal");

for(var i=0;i<reveals.length;i++){

var windowheight=window.innerHeight;
var revealtop=reveals[i].getBoundingClientRect().top;
var revealpoint=100;

if(revealtop<windowheight-revealpoint){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll",reveal);


// particles background

particlesJS("particles-js",{

particles:{
number:{value:80},
size:{value:3},
move:{speed:2}
}

});