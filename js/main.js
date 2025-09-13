


function vaildateData(){
var text = document.getElementById("text").value;
var email = document.getElementById("email").value;
var password = document.getElementById("password").value;
var confirm = document.getElementById("confirm").value;
var result = document.getElementById("result");

result.setAttribute("class","alert alert-danger text-center");
if(text=="" && email=="" && password=="" && confirm==""){
    result.innerHTML ="Enter Data";
    return false;
}else if(text.length<5 || text.length >15){
    result.innerHTML = "Enter 5-15 Character in Name"
    return false;
}else if(email.indexOf("@",2) == -1 || email.indexOf(".com") == -1){
    result.innerHTML = "Enter valid Email";
    return false;
}else if(password.length <8){
    result.innerHTML = "week password";
    return false;
}else if(confirm != password){
    result.innerHTML = "Matched password";
    return false;
}



}