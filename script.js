let result =document.getElementById("result");

function display(number){
    result.value += number;
}

function calculate (){
    let fnumber = result.value;
    let fresult = eval(fnumber);
    result.value= fresult;
}

function clearall(){
    result.value="";
}


function delate(){
    result.value= result.value.slice(0,-1);
}