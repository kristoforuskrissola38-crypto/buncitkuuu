/////////////////////////////////////////////////////
// GALAXY LOVE
// script.js
// Part 1
/////////////////////////////////////////////////////


// ===============================
// ELEMENT
// ===============================

const startButton =
document.getElementById("startButton");

const opening =
document.getElementById("opening");

const loginPage =
document.getElementById("loginPage");

const loginButton =
document.getElementById("loginButton");

const passwordInput =
document.getElementById("password");

const errorText =
document.getElementById("errorText");

const bookPage =
document.getElementById("bookPage");

const openBook =
document.getElementById("openBook");

const chapterPage =
document.getElementById("chapterPage");

const nextPage =
document.getElementById("nextPage");


// ===============================
// PASSWORD
// GANTI SESUAI KEINGINAN
// ===============================

const secretPassword = "16082025";



// ===============================
// OPENING
// ===============================

startButton.addEventListener(
"click",
()=>{


opening.style.opacity="0";


setTimeout(()=>{


opening.style.display="none";

loginPage.style.display="flex";


},1000);



});



// ===============================
// LOGIN
// ===============================

loginButton.addEventListener(
"click",
()=>{


let password =
passwordInput.value;



if(password === secretPassword){



loginPage.style.opacity="0";


setTimeout(()=>{


loginPage.style.display="none";


bookPage.style.display="flex";


bookPage.style.opacity="1";


},800);



}

else{


errorText.style.display="block";


passwordInput.value="";


setTimeout(()=>{


errorText.style.display="none";


},2000);



}



});




// ===============================
// ENTER PASSWORD
// ===============================

passwordInput.addEventListener(
"keypress",
(e)=>{


if(e.key==="Enter"){

loginButton.click();

}


});




// ===============================
// OPEN BOOK
// ===============================

openBook.addEventListener(
"click",
()=>{


document.querySelector(".book-cover")
.style.transform=

"rotateY(-120deg)";



setTimeout(()=>{


bookPage.style.display="none";


chapterPage.style.display="flex";


},1200);



});


// ===============================
// BOOK PAGE SYSTEM
// ===============================


const pages =
document.querySelectorAll(".page");


const nextBtn =
document.getElementById("nextBtn");


const prevBtn =
document.getElementById("prevBtn");


const pageCount =
document.getElementById("pageCount");


let currentPage = 0;



function showPage(){


pages.forEach(page=>{

page.classList.remove("active");

});


pages[currentPage].classList.add("active");


pageCount.innerHTML =

(currentPage+1)
+
" / "
+
pages.length;


}



nextBtn.onclick=function(){


if(currentPage < pages.length-1){


currentPage++;


showPage();


// suara kertas

document
.getElementById("pageSound")
.play();



}


};


prevBtn.onclick=function(){


if(currentPage > 0){


currentPage--;


showPage();


document
.getElementById("pageSound")
.play();



}


};

// ===============================
// FADE DEFAULT
// ===============================

window.onload=()=>{


document.body.style.opacity="1";


};
// ===============================
// GALAXY STAR EFFECT
// ===============================


const stars =
document.getElementById("stars");


for(let i=0;i<120;i++){


let star=document.createElement("span");


star.style.position="absolute";


star.style.width="2px";

star.style.height="2px";


star.style.background="white";


star.style.borderRadius="50%";


star.style.left=
Math.random()*100+"%";


star.style.top=
Math.random()*100+"%";


star.style.animation=
"twinkle "
+
(2+Math.random()*4)
+
" infinite";


stars.appendChild(star);


}

// ===============================
// MUSIC
// ===============================


const music =
document.getElementById("loveMusic");


const musicButton =
document.getElementById("musicButton");


let playing=false;



musicButton.onclick=()=>{


if(!playing){


music.play();


musicButton.innerHTML="⏸";


playing=true;


}

else{


music.pause();


musicButton.innerHTML="🎵";


playing=false;


}


};

// ===============================
// TYPEWRITER EFFECT
// ===============================


function typeWriter(element,text,speed=30){


let i=0;


element.innerHTML="";


function typing(){


if(i<text.length){


element.innerHTML += text.charAt(i);


i++;


setTimeout(
typing,
speed
);


}


}


typing();


}

// ===============================
// FINAL MESSAGE
// ===============================


function birthdayEffect(){


document.body.style.background=

"radial-gradient(circle,#ff7eb3,#050816)";


for(let i=0;i<40;i++){


let heart=document.createElement("div");


heart.innerHTML="❤️";


heart.style.position="fixed";


heart.style.left=
Math.random()*100+"%";


heart.style.top="-20px";


heart.style.fontSize=
20+Math.random()*20+"px";


heart.style.animation=

"fall 5s linear";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},5000);



}


}

// ===============================
// LOADING SCREEN
// ===============================


let progress=0;


let loaderInterval=setInterval(()=>{


progress++;


document.getElementById("progress")
.style.width=

progress+"%";


document.getElementById("percent")
.innerHTML=

progress+"%";



if(progress>=100){


clearInterval(loaderInterval);



setTimeout(()=>{


document.getElementById("loader")
.style.display="none";


},700);


}



},20);


// ===============================
// MOBILE SWIPE
// ===============================


let touchStart=0;


let touchEnd=0;



document.addEventListener(
"touchstart",
(e)=>{


touchStart=
e.changedTouches[0].screenX;


});



document.addEventListener(
"touchend",
(e)=>{


touchEnd=
e.changedTouches[0].screenX;



if(touchStart-touchEnd>50){


// swipe kiri

nextBtn.click();


}



if(touchEnd-touchStart>50){


// swipe kanan

prevBtn.click();


}


});

// ===============================
// METEOR
// ===============================


function createMeteor(){


let meteor=document.createElement("div");


meteor.className="meteor";


meteor.style.left=
Math.random()*100+"%";


document.body.appendChild(meteor);



setTimeout(()=>{


meteor.remove();


},3000);



}



setInterval(
createMeteor,
3000
);

