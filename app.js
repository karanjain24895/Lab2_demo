const users = JSON.parse(localStorage.getItem("users")) || [];

if(!users.some(u=>u.username==="admin")){

    users.push({

        username:"admin",
        password:"admin123",
        role:"admin"

    });

    localStorage.setItem("users",JSON.stringify(users));

}