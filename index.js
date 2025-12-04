var a =document.querySelectorAll("button");
// MY METHOD
//var arr=["crash.mp3","kick-bass.mp3","snare.mp3","tom-1.mp3","tom-2.mp3","tom-3.mp3","tom-4.mp3"];
//for(let i=0;i<a.length;i++){
 //   a[i].addEventListener("click",function(){
  //      var b =new Audio("./sounds/"+arr[i]);
 //       b.play();

 //  });
//}
// i will use the Switch case 
for (var i=0;i<a.length;i++){
    a[i].addEventListener("click",function(){
        var innerHTM=this.innerHTML;
        switch(innerHTM){
            case "w":
                var wSound=new Audio("./sounds/crash.mp3");
                wSound.play();
                break;
            case "a":
                var aSound=new Audio("./sounds/kick-bass.mp3");
                aSound.play();
                break;
            case "s":
                var sSound=new Audio("./sounds/snare.mp3");
                sSound.play();
                break;
            case "d":
                var dSound=new Audio("./sounds/tom-1.mp3");
                dSound.play();
                break;
            case "j":
                var jSound=new Audio("./sounds/tom-2.mp3");
                jSound.play();
                break;
            case "k":
                var kSound=new Audio("./sounds/tom-3.mp3");
                kSound.play();
                break;
            case "l":
                var lSound=new Audio("./sounds/tom-4.mp3");
                lSound.play();
            default:
                console.log(innerHTM);
        



            
        }
        document.querySelector('.'+innerHTM).classList.add("pressed");
        setTimeout(function(){
            document.querySelector('.'+innerHTM).classList.remove("pressed");
            },100)


    });
    document.addEventListener("keydown",function(e){

    })
}
document.addEventListener("keydown",function(e){
    var kiss=e.key;
    switch(kiss){
        case "w":
            const soundW=new Audio("./sounds/crash.mp3");
            soundW.play();
            break;
        case "a":
            const soundA=new Audio("./sounds/kick-bass.mp3");
            soundA.play();
            break;
        case "s":
            const soundS=new Audio("./sounds/snare.mp3");
            soundS.play();
            break;
        case "d":
            const soundD=new Audio("./sounds/tom-1.mp3");
            soundD.play();
            break;
        case "j":
            const soundJ=new Audio("./sounds/tom-2.mp3");
            soundJ.play();
            break;
        case "k":
            const soundK=new Audio("./sounds/tom-3.mp3");
            soundK.play();
            break;
        case "l":
            const soundL=new Audio("./sounds/tom-4.mp3");
            soundL.play();
            break;
        default:
            alert("Don't be a BITCH-ASS NIGGER and press the key specified only please."); 


    }
    document.querySelector("."+e.key).classList.add("pressed");
    setTimeout(function(){
        document.querySelector("."+e.key).classList.remove("pressed");
    },100);


        
});
