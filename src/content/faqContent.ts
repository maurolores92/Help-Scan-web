import { FaqEntry } from '../types';

/*
 * Estas preguntas también están en el JSON-LD (FAQPage) de index.html y salud/index.html.
 * Si cambiás un texto acá, actualizalo también allá para que Google vea lo mismo que el visitante.
 */

export const HOME_FAQ: ReadonlyArray<FaqEntry> = [
  {
    question: '¿Tengo que cambiar mi sistema actual?',
    answer: 'No. HelpScan se suma a tu circuito de trabajo y, cuando lo necesitás, se integra con tu sistema por API.',
  },
  {
    question: '¿Necesito comprar un escáner?',
    answer:
      'No. Te proveemos equipos HP en comodato con mantenimiento e insumos cubiertos. También podés trabajar solo con email, WhatsApp o Telegram.',
  },
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Depende del volumen de documentos y de los equipos que necesites. Completá el formulario o escribinos por WhatsApp y te pasamos una propuesta a medida.',
  },
  {
    question: '¿Mis documentos están seguros?',
    answer:
      'Cada empresa trabaja en un espacio privado y aislado, con permisos por usuario, conexiones cifradas y registro de cada acción.',
  },
  {
    question: '¿Puedo usar HelpScan Admin y HelpScan Salud a la vez?',
    answer:
      'Sí. Son dos soluciones sobre el mismo motor de escaneo inteligente. Elegí "Las dos" en el formulario y te armamos una propuesta conjunta.',
  },
];

export const HEALTH_FAQ: ReadonlyArray<FaqEntry> = [
  {
    question: '¿Cómo se protegen los datos de los pacientes?',
    answer:
      'Cada institución trabaja en un espacio privado y aislado. Cada usuario accede solo a lo que su rol permite, las conexiones están cifradas y queda registro de cada acción.',
  },
  {
    question: '¿Sirve para cualquier obra social o prepaga?',
    answer:
      'Sí. Cada tipo de prestación se configura con los documentos, el orden y el formato de entrega que pida cada financiador.',
  },
  {
    question: '¿Qué pasa con los PDF bloqueados que recibimos?',
    answer:
      'Los PDF que llegan bloqueados para edición se abren automáticamente, para poder ordenarlos, firmarlos y sumarlos a la entrega sin pasos extra.',
  },
  {
    question: '¿La firma digital queda en cada hoja?',
    answer:
      'Sí. Podés firmar una, varias o todas las hojas, y la firma se conserva tanto en la entrega completa como en cada descarga individual.',
  },
];
