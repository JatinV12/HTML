let ip=document.getElementById("input")
let char=document.getElementById("chars")
let words=document.getElementById("words")
ip.addEventListener("input",function(e)
{
    char.innerText=`number of characters are ${ip.value.trim().length}`
   
    words.innerText=`number of words are ${ip.value.trim().split().length}`
})

