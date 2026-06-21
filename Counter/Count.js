let c=document.getElementById("counter");
let count=0;

c.addEventListener("click", function(e){
    if(e.target.id === "decrease"){
        count--;      
    }
    else if(e.target.id === "increase"){
        count++;        
    }
    else if(e.target.id=== "reset"){
        count=0;
    }

    document.getElementById("value").textContent = count;  
    if(count<0){ document.getElementById("value").style.color = "red";}
    else if(count>0){ document.getElementById("value").style.color = "green";}
    else{ document.getElementById("value").style.color = "black";}
});
 