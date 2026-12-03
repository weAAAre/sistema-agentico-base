import { useRef, useState } from 'react'
import { productosIniciales } from './datos/cesta.js'
import { Boton, CampoCantidad, Dialogo, DisparadorDialogo } from './ui'
import './Cesta.css'

const euros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

export function Cesta() {
  const [productos, setProductos] = useState(productosIniciales)
  const [aviso, setAviso] = useState('')
  const titulo = useRef(null)

  const total = productos.reduce((suma, p) => suma + p.precio * p.cantidad, 0)

  function cambiarCantidad(id, cantidad) {
    if (Number.isNaN(cantidad)) return
    setProductos((lista) => lista.map((p) => (p.id === id ? { ...p, cantidad } : p)))
  }

  function quitar(producto) {
    setProductos((lista) => lista.filter((p) => p.id !== producto.id))
    setAviso(`${producto.nombre} quitado de la cesta`)
    // El botón que tenía el foco desaparece: lo llevamos al título.
    setTimeout(() => titulo.current?.focus(), 0)
  }

  return (
    <main>
      <h1 ref={titulo} tabIndex={-1} className="cesta-titulo">
        Tu cesta
      </h1>

      <p role="status" className="solo-lector">
        {aviso}
      </p>

      {productos.length === 0 ? (
        <p>Tu cesta está vacía.</p>
      ) : (
        <>
          <ul className="cesta-lista">
            {productos.map((producto) => (
              <li key={producto.id} className="cesta-producto">
                <div>
                  <h2 className="cesta-nombre">{producto.nombre}</h2>
                  <p className="cesta-autora">{producto.autora}</p>
                  <p className="cesta-precio">{euros.format(producto.precio)}</p>
                </div>

                <div className="cesta-acciones">
                  <CampoCantidad
                    etiqueta={`Cantidad de ${producto.nombre}`}
                    etiquetaOculta
                    value={producto.cantidad}
                    onChange={(cantidad) => cambiarCantidad(producto.id, cantidad)}
                  />

                  <DisparadorDialogo>
                    <Boton variante="secundario" aria-label={`Quitar de la cesta: ${producto.nombre}`}>
                      Quitar
                    </Boton>
                    <Dialogo titulo={`¿Quitar «${producto.nombre}» de la cesta?`} tipo="alerta">
                      {({ cerrar }) => (
                        <>
                          <p>Podrás volver a añadirlo desde la tienda.</p>
                          <div className="dialogo-acciones">
                            <Boton variante="secundario" autoFocus onPress={cerrar}>
                              Cancelar
                            </Boton>
                            <Boton
                              variante="peligro"
                              onPress={() => {
                                cerrar()
                                quitar(producto)
                              }}
                            >
                              Quitar de la cesta
                            </Boton>
                          </div>
                        </>
                      )}
                    </Dialogo>
                  </DisparadorDialogo>
                </div>
              </li>
            ))}
          </ul>

          <p className="cesta-total">
            Total: <strong>{euros.format(total)}</strong>
          </p>
        </>
      )}
    </main>
  )
}
