let btn= document.getElementById("color-change");

btn.addEventListener("click", function(e){
    e.preventDefault();
    if(e.target.id === "red"){
        document.body.style.backgroundColor = "red";
    }
    else if(e.target.id === "green"){
        document.body.style.backgroundColor = "green";
    }
    else {
        document.body.style.backgroundColor = "blue";
    }
});