export const INTEGRANTES = ['Jair Merchán', 'Siomara Coronel', 'Bruno Ortega', 'Ángel Sarango'];

export const BLOQUES = [
  { tag: 'Device', titulo: 'ESP32 + Sensores', desc: '2 nodos ESP32 con sensores de humedad capacitivos v1.2, empaquetan lecturas en JSON.', icon: 'memory' },
  { tag: 'Communication', titulo: 'MQTT sobre TLS', desc: 'Publicación segura al broker HiveMQ (puerto 8883, QoS 1) cada 5 minutos.', icon: 'settings_input_antenna' },
  { tag: 'Services', titulo: 'Backend', desc: 'Suscriptor MQTT que normaliza los datos y expone una API HTTPS REST (puerto 443).', icon: 'dns' },
  { tag: 'Management', titulo: 'n8n Orquestador', desc: 'Evalúa umbrales de humedad y decide si se activa la válvula de riego.', icon: 'hub' },
  { tag: 'Application', titulo: 'Telegram Bot', desc: 'Notifica al usuario y recibe comandos manuales de riego (/open, /close).', icon: 'forum' },
  { tag: 'Resource', titulo: 'Válvula + Powerbanks', desc: 'Electroválvula solenoide 12V accionada por relé 5V; 2 powerbanks alimentan los nodos.', icon: 'battery_charging_full' },
];

export const PASOS = [
  { titulo: 'Sensor capacitivo', desc: 'Mide la humedad del suelo en cada nodo cada 5 minutos.' },
  { titulo: 'ESP32', desc: 'Empaqueta la lectura junto al estado de la válvula y batería en un JSON.' },
  { titulo: 'MQTT sobre TLS', desc: 'Publica al broker HiveMQ, puerto 8883, con calidad de servicio QoS 1.' },
  { titulo: 'Backend', desc: 'Se suscribe al broker y consolida los datos entrantes de ambos nodos.' },
  { titulo: 'HTTPS REST (443)', desc: 'El backend reenvía los datos de forma segura hacia n8n.' },
  { titulo: 'n8n — Orquestador', desc: 'Evalúa los umbrales de humedad (80%) y decide si se abre o cierra la válvula.' },
  { titulo: 'Firebase', desc: 'Almacena el histórico de lecturas y eventos para su consulta posterior.' },
  { titulo: 'Telegram Bot', desc: 'Notifica la decisión tomada y permite enviar comandos manuales /open y /close.' },
];

export const PROTOCOLOS = [
  { nombre: 'MQTT', puerto: '8883 · TLS · QoS 1', uso: 'Envío de lecturas de los nodos ESP32 al broker HiveMQ.', justificacion: 'Protocolo ligero de bajo consumo, ideal para dispositivos embebidos con conectividad limitada; el modelo publish/subscribe reduce el overhead frente a peticiones HTTP constantes.' },
  { nombre: 'HTTPS REST', puerto: '443 · TLS', uso: 'Comunicación entre el backend y el orquestador n8n.', justificacion: 'Estándar de la industria para integraciones backend-a-backend; ofrece cifrado extremo a extremo y es compatible nativamente con n8n y Firebase.' },
  { nombre: 'Telegram Bot API', puerto: '443 · HTTPS', uso: 'Notificaciones y comandos remotos hacia el usuario final.', justificacion: 'Interfaz de usuario inmediata sin necesidad de una app dedicada; entrega notificaciones push instantáneas y permite comandos bidireccionales de bajo costo de desarrollo.' },
];

export const METRICAS = [
  { valor: '213.55 ms', count: 213.55, decimals: 2, suffix: ' ms', label: 'Latencia HTTP promedio', detalle: 'mín. 195 ms · máx. 242 ms' },
  { valor: '5 min', count: 5, decimals: 0, suffix: ' min', label: 'Frecuencia de muestreo', detalle: 'Lecturas periódicas por nodo' },
  { valor: 'Nivel 3', label: 'Arquitectura IoT', detalle: 'Decisión delegada a la nube' },
  { valor: '2 + 2', label: 'Nodos y sensores', detalle: '2 ESP32 · 2 sensores capacitivos v1.2' },
];

export const CAMPOS = ['Humedad_Suelo_N1', 'Humedad_Suelo_N2', 'Estado_Valvula', 'Bateria_Powerbank'];

export const COMANDOS_BOT = [
  { comando: '/open', resultado: 'Válvula ABIERTA', desc: 'Fuerza la apertura manual de la electroválvula, saltando la evaluación automática.' },
  { comando: '/close', resultado: 'Válvula CERRADA', desc: 'Fuerza el cierre manual de la electroválvula de forma inmediata.' },
];

export const COMO_FUNCIONA = [
  { paso: 'Paso 1', img: '/assets/paso1-sensor.jpg', titulo: 'Miden la humedad', desc: 'Los sensores enterrados revisan la tierra cada 5 minutos.' },
  { paso: 'Paso 2', img: '/assets/paso2-valvula.jpg', titulo: 'Deciden cuándo regar', desc: 'Si la tierra está seca, se abre el riego; si ya hay agua, se queda cerrado.' },
  { paso: 'Paso 3', img: '/assets/paso3-control.jpg', titulo: 'Te avisa por Telegram', desc: 'Llega un mensaje al celular: "regando", "todo bien" o "revisa el terreno".' },
  { paso: 'Paso 4', img: '/assets/hero-agro.jpg', cta: true, titulo: 'Controlas desde el celular', desc: 'Revisas tu terreno y mandas a regar tú mismo, estés donde estés.' },
];

export const BENEFICIOS = [
  { titulo: 'Ahorro de agua', desc: 'Riegas solo lo que la planta necesita. Ni una gota de más.', icon: 'water_drop' },
  { titulo: 'Menos trabajo manual', desc: 'Se acabó el madrugar a abrir llaves. El sistema riega por ti.', icon: 'schedule' },
  { titulo: 'Mejores cosechas', desc: 'La tierra siempre en su punto: plantas más sanas y mejor producción.', icon: 'eco' },
  { titulo: 'Tranquilidad', desc: 'Sabes que tu cultivo está cuidado, aunque no estés en el terreno.', icon: 'shield' },
];

export const CONTACTO = {
  ubicacion: 'Malacatos y Taxiche, Loja — Ecuador',
};
