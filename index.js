precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

cantidadSpan = document.querySelector(".cantidad");
totalSpan = document.querySelector(".valor-total");

cantidad =Number(cantidadSpan.innerHTML);

//botones + -
botones = document.querySelectorAll("button");
btnMas = botones[0];
btnMenos = botones[1];

//click +
btnMas.onclick = function () {
    cantidad = cantidad + 1;
    cantidadSpan.innerHTML = cantidad;
    totalSpan.innerHTML = precio * cantidad;
};
//click -
btnMenos.onclick = function () {
    if (cantidad > 0) {
        cantidad = cantidad - 1;
    }
    cantidadSpan.innerHTML = cantidad;
    totalSpan.innerHTML = precio * cantidad;
};