// registerForm

const registerForm = document.getElementById("registerForm")

registerForm.addEventListener("submit", function(e){

    e.preventDefault()

    const name = document.getElementById("regUsername").value



    const password = document.getElementById("regPassword").value

    const user = {
        name,
        password
    }

    localStorage.setItem("user", JSON.stringify(user))

    alert("Registration Successful");

    registerForm.reset()

    window.location.href="login.html"
})


