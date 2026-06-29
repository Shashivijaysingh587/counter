count = document.getElementById('count')

let num = 0;

function increment(){
    num++;
    count.innerHTML="count: "+num;
}
function reset(){
    num=0;
    count.innerHTML="count: "+num;
}
