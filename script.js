const secretCode = "29/4/2023";

function unlock(){

const pass = document.getElementById("password").value;

if(pass === secretCode){

document.getElementById("lockScreen").style.display="none";

document.getElementById("website").style.display="block";

document.getElementById("music").play();

celebrate();

}else{

document.getElementById("error").innerHTML="❌ Wrong Code";

}

}

function celebrate(){

confetti({
particleCount:200,
spread:180,
origin:{y:.6}
});

let duration=5000;

let end=Date.now()+duration;

(function frame(){

confetti({
particleCount:5,
angle:60,
spread:55,
origin:{x:0}
});

confetti({
particleCount:5,
angle:120,
spread:55,
origin:{x:1}
});

if(Date.now()<end){

requestAnimationFrame(frame);

}

})();

}