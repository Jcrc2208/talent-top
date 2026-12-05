# Talent Top: backend y modelo de negocio

## Resumen del producto

Talent Top propone un cobrador para locales y pequeños negocios que funciona por WhatsApp. El dueño manda una nota de voz con el importe y una referencia del pedido o mesa; el sistema interpreta la solicitud, genera un QR de CoDi mediante PEY y, al confirmarse el pago, avisa al negocio y emite un recibo. La propuesta busca permitir cobros sin una terminal bancaria.


## Modelo de negocio

### Cliente y problema

- **Cliente inicial:** locales y pequeños negocios que cobran en mostrador o atienden pedidos por mesa, como restaurantes y cafeterías.
- **Problema:** cobrar, verificar el pago y asociarlo al pedido requiere pasos manuales o una terminal dedicada.
- **Usuario principal:** dueño o personal del negocio que envía las instrucciones por WhatsApp.
- **Pagador:** cliente final que escanea el QR y paga con una aplicación bancaria compatible con CoDi.

### Propuesta de valor

Crear cobros desde una conversación familiar: el negocio dicta el monto y la referencia, recibe un QR y obtiene confirmación automática cuando el pago se acredita. Esto reduce la dependencia de una terminal física y ayuda a evitar confirmaciones manuales.

### Canvas resumido

| Elemento | Propuesta inicial |
|---|---|
| Segmento | Locales y pequeños negocios con cobros frecuentes en persona |
| Canales | WhatsApp Business; incorporación directa de negocios |
| Relación | Asistente conversacional para crear cobros y recibir confirmaciones |
| Actividades clave | Interpretar solicitudes, crear QR, conciliar pagos, confirmar pedidos y emitir recibos |
| Recursos clave | Integración de WhatsApp, proveedor PEY, conexión CoDi y backend de cobros |
| Socios clave | WhatsApp/Meta, PEY y participantes bancarios de CoDi |
| Ingresos | **Por definir.** Opciones a validar: comisión por cobro, suscripción por negocio o un plan mixto |
| Costos | Tarifas del proveedor de pagos y mensajería, uso de IA/transcripción, infraestructura y soporte |

La imagen explica el flujo del producto, pero no define precios, comisiones ni quién asume las tarifas. Esas decisiones deben validarse con negocios y con PEY antes de presentarlas como parte confirmada del modelo.

### Flujo del servicio

1. El negocio envía una nota de voz al número de WhatsApp del servicio.
2. El sistema transcribe la nota y extrae monto, moneda y referencia del pedido o mesa.
3. **Control recomendado para el MVP:** el bot muestra lo que entendió y pide confirmación al negocio antes de crear el cobro.
4. El backend solicita a PEY la creación de un QR de CoDi y lo devuelve en WhatsApp.
5. El cliente paga con una aplicación compatible.
6. El webhook de PEY informa el resultado. El backend valida el evento y lo vincula al cobro.
7. El bot confirma el pedido al negocio y entrega el recibo correspondiente.

### Alcance recomendado para el hackathon

- Un negocio de prueba y una conversación de WhatsApp.
- Crear un cobro a partir de texto o una transcripción de voz.
- Mostrar el monto y la referencia para que el negocio confirme.
- Generar o simular un QR de CoDi a través de PEY.
- Recibir una notificación de pago exitosa y emitir un recibo sencillo.
- Mostrar cobros recientes en el dashboard.

El dashboard actual es una demostración visual: sus cifras son datos de muestra y todavía no provienen de este backend.

### Ejecutar la demo

En una terminal:

```powershell
cd front-end
npm run dev
```

En otra terminal, para compartirla temporalmente:

```powershell
ngrok http 5173
```

Vite escucha en `0.0.0.0:5173` y permite los dominios públicos de ngrok configurados en `vite.config.js`. La URL es pública mientras el túnel esté activo; detener ngrok la cierra.

## Backend propuesto

### Estado actual del repositorio

La estructura ya separa frontend, handlers, código compartido e infraestructura, pero los archivos del backend y de CDK están vacíos. Por tanto, el siguiente esquema describe la **arquitectura objetivo**, no servicios desplegados ni integraciones ya implementadas.

| Ruta | Responsabilidad prevista | Estado |
|---|---|---|
| `front-end/` | Dashboard React construido con Vite | Interfaz demo |
| `back-end/handlers/whatsapp_webhook.py` | Verificación de webhook y recepción de mensajes de WhatsApp | Pendiente |
| `back-end/handlers/pey_webhook.py` | Recepción y validación de cambios de estado de pagos | Pendiente |
| `back-end/handlers/dashboard_api.py` | API de cobros, actividad y métricas para el dashboard | Pendiente |
| `back-end/shared/pey_client.py` | Cliente de la API de PEY y creación/consulta de QR | Pendiente |
| `back-end/shared/db.py` | Persistencia y consultas de negocios, cobros y pagos | Pendiente |
| `infra/stacks/pey_enterprise_stack.py` | Recursos de infraestructura en AWS con CDK | Pendiente |

### Componentes objetivo

1. **API de entrada:** endpoints HTTP para el dashboard y webhooks de WhatsApp y PEY.
2. **Handlers Python:** funciones separadas por integración para validar solicitudes y coordinar el flujo.
3. **Servicio de cobros:** normaliza la petición, crea un registro pendiente y solicita el QR a PEY.
4. **Persistencia:** almacena negocios, referencias de pedido, cobros y estados de pago. La tecnología de base de datos aún está por decidir.
5. **Notificaciones:** envía al negocio el QR y, posteriormente, la confirmación y recibo por WhatsApp.
6. **Infraestructura:** el stack de CDK declarará los recursos elegidos cuando se implemente el backend.

### Endpoints sugeridos

Estos son contratos iniciales para el MVP; todavía no existen en el código:

| Método | Ruta | Uso |
|---|---|---|
| `POST` | `/charges` | Crear un cobro desde una transcripción confirmada |
| `GET` | `/charges/{chargeId}` | Consultar monto, referencia y estado de un cobro |
| `GET` | `/dashboard` | Obtener saldo y actividad para la interfaz |
| `GET` | `/analytics` | Obtener métricas del periodo solicitado |
| `POST` | `/webhooks/whatsapp` | Recibir mensajes y eventos de WhatsApp |
| `POST` | `/webhooks/pey` | Recibir actualizaciones de pagos de PEY |

### Modelo de datos mínimo

- **Merchant:** identificador del negocio, nombre, número de WhatsApp y configuración de la cuenta PEY.
- **Charge:** `charge_id`, `merchant_id`, importe en centavos, moneda, referencia, estado, expiración e identificador del QR de PEY.
- **Payment:** identificador externo del pago, `charge_id`, importe confirmado, fecha y estado.
- **Receipt:** `charge_id`, datos mínimos del recibo y fecha de emisión.

Estados sugeridos para un cobro:

```text
DRAFT -> AWAITING_PAYMENT -> PAID
                         -> EXPIRED
                         -> CANCELLED
```

Los importes deben manejarse como enteros en centavos, no como números de punto flotante.

### Seguridad y confiabilidad

- Verificar la autenticidad de cada webhook y rechazar eventos con firma o token inválidos.
- Procesar webhooks de forma idempotente para no confirmar dos veces el mismo pago.
- Confirmar el pago con el estado del proveedor; no confiar solamente en una captura o mensaje del cliente.
- No guardar credenciales de PEY en el código. Usar un almacén de secretos al desplegar.
- No almacenar datos completos de tarjetas; mantener números e identificadores sensibles enmascarados.
- Limitar la retención de audios y registrar solo los datos necesarios para soporte y conciliación.
- Aplicar límites de monto y expiración del QR, además de pedir confirmación al negocio cuando la transcripción sea ambigua.

## Decisiones pendientes

1. Confirmar con PEY el contrato de API, la creación de QR CoDi y el formato/firma de sus webhooks.
2. Elegir la API de WhatsApp Business y definir el mecanismo de transcripción de voz.
3. Definir base de datos y retención de información.
4. Validar comisiones, precio para el negocio y quién cubre las tarifas de pago/mensajería.
5. Definir el formato del recibo y los requisitos fiscales aplicables antes de anunciarlo como comprobante fiscal.
