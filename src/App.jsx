import { Boton, CampoCantidad, Dialogo, DisparadorDialogo } from './ui'

export default function App() {
  return (
    <main>
      <h1>Arte Norte</h1>
      <p>Las piezas del sistema. Pruébalas solo con el teclado.</p>

      <h2>Botón</h2>
      <p style={{ display: 'flex', gap: 'var(--espacio-3)', flexWrap: 'wrap' }}>
        <Boton>Comprar</Boton>
        <Boton variante="secundario">Seguir mirando</Boton>
        <Boton variante="peligro">Quitar</Boton>
      </p>

      <h2>Campo de cantidad</h2>
      <CampoCantidad etiqueta="Cantidad" defaultValue={1} />

      <h2>Diálogo</h2>
      <DisparadorDialogo>
        <Boton variante="secundario">Quitar «Arco» de la cesta</Boton>
        <Dialogo titulo="¿Quitar «Arco» de la cesta?" tipo="alerta">
          {({ cerrar }) => (
            <>
              <p>Podrás volver a añadirlo desde la tienda.</p>
              <div className="dialogo-acciones">
                <Boton variante="secundario" autoFocus onPress={cerrar}>
                  Cancelar
                </Boton>
                <Boton variante="peligro" onPress={cerrar}>
                  Quitar
                </Boton>
              </div>
            </>
          )}
        </Dialogo>
      </DisparadorDialogo>
    </main>
  )
}
