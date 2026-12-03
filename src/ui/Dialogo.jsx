import { Dialog, DialogTrigger, Heading, Modal, ModalOverlay } from 'react-aria-components'
import './Dialogo.css'

/**
 * Diálogo modal de Arte Norte.
 *
 * Uso:
 *   <DisparadorDialogo>
 *     <Boton>Quitar</Boton>
 *     <Dialogo titulo="¿Quitar «Arco» de la cesta?" tipo="alerta">
 *       {({ cerrar }) => ( ... <Boton autoFocus onPress={cerrar}>Cancelar</Boton> ... )}
 *     </Dialogo>
 *   </DisparadorDialogo>
 *
 * React Aria ya se ocupa de: atrapar el foco, cerrar con Escape, devolver el
 * foco al botón que lo abrió y anunciar el título al lector de pantalla.
 */
export const DisparadorDialogo = DialogTrigger

export function Dialogo({ titulo, tipo = 'dialogo', children }) {
  return (
    <ModalOverlay className="dialogo-velo" isDismissable={tipo !== 'alerta'}>
      <Modal className="dialogo-caja">
        <Dialog className="dialogo" role={tipo === 'alerta' ? 'alertdialog' : 'dialog'}>
          {({ close }) => (
            <>
              <Heading slot="title" className="dialogo-titulo">
                {titulo}
              </Heading>
              {typeof children === 'function' ? children({ cerrar: close }) : children}
            </>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  )
}
