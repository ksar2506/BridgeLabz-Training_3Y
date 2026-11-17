const UserName = "lord tyrion";
const currentHour= new Date().getHours();
let greeting= "";

if(currentHour <12){
    greeting = `Good Morning ${UserName}`;  
}

else if(12<=currentHour && currentHour<18){
    greeting = `Good Afternoon ${UserName}`;
}
else{
    greeting = `Good Evening ${UserName}`;
}

console.log(greeting);