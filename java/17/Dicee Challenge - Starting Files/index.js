
var a = Math.floor((Math.random()*6)) +1;
var b = Math.floor((Math.random()*6)) +1;

document.querySelector(".img1").setAttribute("src","./images/dice"+a+".png");
document.querySelector(".img2").setAttribute("src","./images/dice"+b+".png");

if(a>b)
{
    document.querySelector("h1").innerHTML = "player 1 wins";
}
else if(a<b)
{
    document.querySelector("h1").innerHTML = "player 2 wins";
}
else if(a===b)
{
    document.querySelector("h1").innerHTML = "draw!";
}