// saving the registaration from sign up page
let signupForm = document.getElementById("signupForm");

if(signupForm){
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    //this will prevent the data from reloading
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  // javascript object creation
  let user = {
    name: name,
    email: email,
    password: password}

  localStorage.setItem("user", JSON.stringify(user));

  alert("sign Successfully");
  });
}

let loginForm = document.getElementById("loginForm");

if(loginForm){
  loginForm.addEventListener("submit", function (a) {
    a.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    // reading the data from localstroge
    let user = JSON.parse(localStorage.getItem("user"));
    // comparing data fron local stroge
    if (email == user.email && password == user.password) {
      alert("Login Successfull");
      localStorage.setItem("isLoggedIn", true);
      //redirect the page to home
      window.location.href = "index.html";
    }else {
        alert("Login Failed");
    }


  })

}

let heading = document.getElementById("WelcomeMessage");

if(heading) {
  let user = JSON.parse(localStorage.getItem("user"));


  if(user) {
    heading.innerHTML = "Welcome " + user.name + "!";
  }
   

}





  