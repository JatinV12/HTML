let button =document.getElementById("button")
let ip=document.getElementById("input")
button.addEventListener("click",function(e){

    if(ip.type=== "password")
    {
     document.getElementById("input").type="text"
     button.innerText="HIDE"
    }
    else{
        document.getElementById("input").type="password"
        button.innerText="SHOW"
    }
})