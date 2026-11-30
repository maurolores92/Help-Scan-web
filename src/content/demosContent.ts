export interface DemoItem {
  step: string;
  title: string;
  desc: string;
}

export const DEMOS: ReadonlyArray<DemoItem> = [
  {
    step: 'Demo 01',
    title: 'Ingreso por mail, WhatsApp, Telegram y HP',
    desc: 'Mirá cómo entran facturas, remitos y transferencias sin descargar archivos ni copiar nada a mano.',
  },
  {
    step: 'Demo 02',
    title: 'Validación de datos sin errores',
    desc: 'Proveedor, CUIT, fechas, orden de compra e importes detectados para revisar en segundos.',
  },
  {
    step: 'Demo 03',
    title: 'Búsqueda instantánea y pase a tu sistema',
    desc: 'Ubicá cualquier comprobante por filtro y llevá los datos ordenados a tu ERP actual.',
  },
];
