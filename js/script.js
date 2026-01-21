
    let red =document.getElementById("red");
    let text =document.getElementById("wlc");
    let darkmode =document.getElementById("dark");
    const lightderk=document.getElementById("lightDark")

   red.addEventListener("click", function(){
    console.log(text.innerText);
    text.style.color="red"    
   });


   redBg.addEventListener("click", function(){
    console.log(text.innerText);
    text.style.color="red"
    text.style.background="#CC561E"
    document.body.style.background="#F6CE71"    
   });

   darkmode.addEventListener("click", function(){
    console.log(text.innerText);
    text.style.color="#30364F" 
    document.body.style.background="#ACBAC4"
    text.style.background="none"   
   });


 function lightDark() {
    document.body.style.background = "yellow";
    document.body.style.color = "red";
  } 




 


