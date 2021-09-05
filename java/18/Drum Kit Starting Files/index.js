for (var i = 0; i < document.querySelectorAll(".drum").length; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", function()
    {        
        var button = this.innerHTML;
        soundplay(button);
        buttonAnimation(button);
    });
}
   
  document.addEventListener("keypress", function(event)
  {
    soundplay(event.key);
    buttonAnimation(event.key);
  });

    function soundplay(key)
    {
        switch (key) {
            case "w":
                var audio = new Audio("./sounds/tom-1.mp3");
                audio.play();
            break;
            case "a":
                var audio = new Audio("./sounds/tom-2.mp3");
                audio.play();
            break;
            case "s":
                var audio = new Audio("./sounds/tom-3.mp3");
                audio.play();
            break;
            case "d":
                var audio = new Audio("./sounds/tom-4.mp3");
                audio.play();
            break;
            case "j":
                var audio = new Audio("./sounds/crash.mp3");
                audio.play();
            break;
            case "k":
                var audio = new Audio("./sounds/kick-bass.mp3");
                audio.play();
            break;
            case "l":
                var audio = new Audio("./sounds/snare.mp3");
                audio.play();
            break;
        
            default:
                console.log("index.html")
                break;
        }

    }

    function buttonAnimation(currentKey)
    {
        var psd = document.querySelector("."+currentKey);
        psd.classList.add("pressed");

        setTimeout(function(){
            psd.classList.remove("pressed");

        });
    }