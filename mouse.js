let box =document.querySelector("#container");
box.addEventListener("mouseover",function(){
    box.style.backgroundColor="yellow";
});
box.addEventListener("mouseout",function(){
    box.style.backgroundColor="red";
});