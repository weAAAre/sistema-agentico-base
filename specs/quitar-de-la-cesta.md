# Tu cesta: ver, cambiar cantidad y quitar un producto

## Qué queremos

La pantalla «Tu cesta» muestra los productos de `src/datos/cesta.js`. De cada
uno se ve el nombre, la autora, el precio y la cantidad, que se puede cambiar.
Cada producto se puede quitar, pero antes se pide confirmación para que nadie
lo borre sin querer. Debajo se ve el total.

## Qué no queremos

- No hay pago, ni códigos de descuento, ni «guardar para luego».
- No se guarda nada al recargar la página.

## Hecho cuando

Marca quién lo puede comprobar: 🤖 el agente solo, ⌨️ una persona con teclado,
🔊 una persona con lector de pantalla.

1. 🤖 La pantalla tiene un `h1` «Tu cesta» y los productos son una lista.
2. 🤖 Cada producto tiene un campo de cantidad cuyo nombre incluye el
   producto: «Cantidad de Arco».
3. 🤖 Cada botón de quitar dice el producto: «Quitar de la cesta: Arco».
4. 🤖 Al cambiar una cantidad, el total se actualiza.
5. ⌨️ Al pulsar quitar se abre un diálogo de confirmación con el foco en
   «Cancelar».
6. ⌨️ Escape y «Cancelar» cierran el diálogo sin quitar nada, y el foco
   vuelve al botón que lo abrió.
7. ⌨️ Con el diálogo abierto, Tab no sale de él.
8. 🔊 El título del diálogo dice qué producto se va a quitar.
9. 🔊 Tras confirmar, se anuncia «Arco quitado de la cesta» y el foco no se
   pierde: pasa al título «Tu cesta».
10. 🤖 Si no queda ningún producto, se ve «Tu cesta está vacía».

## Piezas que hay que usar

`Boton`, `Dialogo` y `CampoCantidad` de `src/ui`.
