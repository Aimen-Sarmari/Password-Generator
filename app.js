
// let  cities = ['karachi' , 'lahore' , 'islamabad' , 'peshawar' , 'swat'];
// let check = prompt('Enter Your City Name:');
// let match = false;

// for(let i = 1; i<cities.length; i++){
//     if(check === cities[i]){
//         match = true;
//         swal({
//             title: 'Congratulations',
//             text: 'your city is one of the cleanest city',
//             icon: 'success'
//         });
//         break;
//     }
//     if(!match){
//         swal({
//             title: 'sorry',
//             text: 'your city is not in the list',
//             icon: 'error'
//         })
//     }
// }



function generate(){
    let length = document.getElementById('length').value || 8;
    let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
    let password = '';

    for (let i = 0; i < length; i++){
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById('Password').value = password;
}
function copyPassword(){
   let password = document.getElementById('Password');
  
   password.select();
   document.execCommand('copy');
   alert("Copied:" + password.value);
}


