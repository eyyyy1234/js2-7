let loginInput = document.querySelector("#login");
let loginPasword = document.querySelector("#password");
let button = document.querySelector("#one");

let login = "test";
let parol = "1";

button.addEventListener('click', () => {
if(login === loginInput.value && parol === loginPasword.value ){
    alert("login va parolingiz togri")
    location.href = './second.html'
}
else{
    alert("login yoki parol notogri")
}

})


function eyetoggle() {
    if (loginPasword.type === "password") {
        loginPasword.type = "text"
    }
    else {
        loginPasword.type = "password"
    }
};
 
