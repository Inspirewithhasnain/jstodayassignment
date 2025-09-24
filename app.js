let userName = document.getElementById('Name')

let useremail = document.getElementById('useremail')
let userpassword = document.getElementById('userpassword')

let alluserDate = JSON.parse(localStorage.getItem('user'))||[]
// console.log(alluserDate)
function createAcc(){

    let flag = false
   for(let i = 0 ; i < alluserDate.length ; i++){
    if(useremail.value == alluserDate[i].email){
     flag= true
        break
    }
   }

   if(flag){
    alert("your account is already create")
    window.location.href= 'index.html'
   }else{
    console.log("your account is create")
   
    let user ={
        name:userName.value,
        email:useremail.value,
        password:userpassword.value
    }
  alluserDate.push(user)

  userName.value = ""
  useremail.value = ""
  userpassword.value = ""
  console.log(alluserDate)
  localStorage.setItem('user',JSON.stringify(alluserDate))
  window.location.href= 'index.html'
}
}


function login(){
   let email = useremail.value
   let password = userpassword.value


     for(let i = 0; i < alluserDate.length ; i++){
        console.log(alluserDate[i])

    if(email == alluserDate[i].email && password == alluserDate[i].password){
     console.log("Your Details is matched")


     window.localStorage.setItem('login',true)
     window.location.href= 'dashboard.html'
    }else{
        console.log("user datails not found")
    }
     }
}



function logout() {
  localStorage.removeItem('login');
  window.location.href = 'index.html';
}

if (window.location.pathname.includes('dashboard.html')) {
if (!localStorage.getItem('login')) {
  localStorage.setItem('loginError', 'Please login first!');
  window.location.href = 'index.html';
}


}