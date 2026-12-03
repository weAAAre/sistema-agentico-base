import { Button, Group, Input, Label, NumberField } from 'react-aria-components'
import './CampoCantidad.css'

/**
 * Campo para elegir una cantidad, con botones de más y menos.
 * - etiqueta: texto visible u oculto (etiquetaOculta) que nombra el campo.
 * - React Aria ya pone el teclado (flechas, Inicio, Fin), los límites y lo
 *   que anuncia el lector de pantalla.
 */
export function CampoCantidad({ etiqueta, etiquetaOculta = false, minimo = 1, maximo = 99, ...resto }) {
  return (
    <NumberField {...resto} minValue={minimo} maxValue={maximo} className="campo-cantidad">
      <Label className={etiquetaOculta ? 'solo-lector' : 'campo-cantidad-etiqueta'}>{etiqueta}</Label>
      <Group className="campo-cantidad-grupo">
        <Button slot="decrement" className="campo-cantidad-boton">
          <span aria-hidden="true">−</span>
        </Button>
        <Input className="campo-cantidad-entrada" />
        <Button slot="increment" className="campo-cantidad-boton">
          <span aria-hidden="true">+</span>
        </Button>
      </Group>
    </NumberField>
  )
}
