let score=prompt("ENTER THE MARKS");
let grade;
if(score >=90 && score <=100){
    grade ="A";
}else if(score >=80 && score <=89)
 {
    grade ="b";
}
else if(score >=70 && score <=79)
 {
    grade ="C";
}
else if(score >=60 && score <=69) 
{
    grade ="D";
}
else if(score >=50 && score <=59) 
{
    grade ="E";

}
else if(score >=0 && score <=49) 
{
    grade ="F";
}
console.log("according to your marks your grade is:",grade);