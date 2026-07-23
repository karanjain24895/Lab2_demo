function getUsers(){
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users){
    localStorage.setItem("users",JSON.stringify(users));
}

function getCurrentUser(){
    return JSON.parse(localStorage.getItem("currentUser"));
}

function logout(){
    localStorage.removeItem("currentUser");
    window.location="login.html";
}

function requireLogin(){

    if(!getCurrentUser()){
        alert("Please Login First");
        window.location="login.html";
    }

}

function requireAdmin(){

    requireLogin();

    const user=getCurrentUser();

    if(user.role!="admin"){
        alert("Access Denied");
        window.location="dashboard.html";
    }

}