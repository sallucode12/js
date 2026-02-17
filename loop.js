/*for loop*/
let sum=0
let n= prompt("enter the value of n");
n=Number.parseInt(n);
for (let i = 0 ;i < n; i++)
{
console.log(i)
}
/*for in loop*/

let obj={
  sallu:80,
  adnan:50,
  hamdan:30,
  mamhood:40
}
for(let a in obj){
  console.log("mark of "+a+" are "+obj[a])
}

/*for of loop*/
for(let b of "salman")
{
  console.log(b)
}