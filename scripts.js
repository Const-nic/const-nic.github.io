console.log("hola mundo")
const fecha=document.querySelector('.fecha');
fecha.textContent=new Date().toLocaleDateString('es-cl');
let nombre="Connie";
let apellido="Ormazabal";
let nombreCompleto=nombre+" "+apellido;
console.log (nombreCompleto);
let a=10;
let b=3;
console.log(a-b);
console.log(a-b);
console.log(a*b);
console.log(a/b);

let nota=70;
if(nota>=65){
    console.log("excelente");
}
else if(nota>=60){
    console.log("bien");
}
else if(nota>=45){
    console.log("suficente");
}
else{
    console.log("insuficiente");
}
for(let i=1; i<=10;i++){
    console.log(i);
}
const button=document.getElementById("btnenviar");
const campo=document.getElementById("mensaje");
/*button.onclick=function(){
    alert("ENVIADO");
    campo.value="";
}*/
button.addEventListener("click",function(){
    alert("ENVIADO");
    campo.value="";
});
/*document.getElementById("prueba").innerHTML="<h1>hoolaa</h1>";
document.getElementById("prueba1").textContent="hola";*/