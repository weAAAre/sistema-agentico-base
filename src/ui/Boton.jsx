import { Button } from 'react-aria-components'
import './Boton.css'

/**
 * Botón de Arte Norte.
 * - variante: 'principal' | 'secundario' | 'peligro'
 * - El comportamiento (teclado, foco, estado desactivado) lo pone React Aria.
 */
export function Boton({ variante = 'principal', className = '', ...resto }) {
  return <Button {...resto} className={`boton boton--${variante} ${className}`} />
}
