let btn = document.querySelector("#btn");
let filex = document.querySelector("#filex");

btn.addEventListener("click", function(){
    filex.click();

});

filex.addEventListener("change",function(dets){
    console.log(dets.target.files[0].name);
})

















