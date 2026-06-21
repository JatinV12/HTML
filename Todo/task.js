let work=document.getElementById("add-work")
let ls=document.getElementById("list")

work.addEventListener("click",function(e)
{
   let worktoadd=document.getElementById("ip").value
   if(worktoadd!=""){
   let li = document.createElement("li");
   li.innerText = worktoadd;
   ls.appendChild(li);
   document.getElementById("ip").value = ""
   let remove=document.createElement("button")
   remove.innerHTML="Remove"
   li.appendChild(remove);

   remove.addEventListener("click", function() {
    li.remove();
})
   }
   else{
    alert("please enter a work")
   }
   
})


