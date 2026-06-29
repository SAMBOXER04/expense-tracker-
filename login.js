
// loginForm

const loginForm = document.getElementById("loginForm")

loginForm.addEventListener("submit", function(e){

    e.preventDefault()

    const name = document.getElementById("loginUsername").value

    const password = document.getElementById("loginPassword").value

    const user = JSON.parse(localStorage.getItem("user"))


    if(!user){
        alert("Please register first")
        return
    }

    if(name === user.name && password === user.password){


        localStorage.setItem("isLoggedIn","true")

        alert("Login Successful")

        window.location.href="index.html"

    }else{

        alert("Wrong Username or Password")

    }

})