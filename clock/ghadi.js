let t=document.getElementById('watch')




setInterval(() => {
    let time=new Date()
    t.innerText=time
}, 1000);