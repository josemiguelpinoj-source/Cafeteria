
document.getElementById("btnOferta").addEventListener("click", function () {
    alert("¡Oferta especial! 2x1 en cafés durante todo el mes.");
});

function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);


console.log('Hello, HTML Editor!');
document.querySelector('h1').addEventListener('click', () => {
    alert('Hola; Hola!');
});

