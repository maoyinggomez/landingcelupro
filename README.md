# CELUPRO · celupro.co

Página web de [CELUPRO](https://celupro.co), mi negocio de servicio técnico de celulares y accesorios en Sevilla, Valle del Cauca. La diseñé y la programé yo, y es la que ven mis clientes todos los días.

**[Ver la página en vivo →](https://celupro.co)**

## Para qué sirve

La mayoría de clientes llegan desde el celular, por WhatsApp o por Google Maps. Por eso la página está pensada para que alguien pueda, en pocos segundos:

- **Escribir por WhatsApp** con un mensaje listo para pedir una cotización. Hay un botón siempre visible.
- **Saber qué reparamos:** iPhone y Android, pantallas, baterías, cortos y fallas de placa.
- **Entender cómo trabajamos:** recibimos el equipo, explicamos y cotizamos antes de reparar, y entregamos. Cada reparación queda registrada en CELUPRO, el sistema de gestión que también desarrollé.
- **Ver qué vendemos:** cases, accesorios originales Xiaomi, Samsung y Huawei, e hidrogel.
- **Llegar al local:** dirección, horario, mapa de Google y la calificación del negocio en Google Maps.

## Detalles técnicos

- HTML, CSS y JavaScript sin frameworks. Pesa poco y carga rápido con datos móviles.
- Animaciones al desplazarse con GSAP y ScrollTrigger. Si GSAP no carga, o si la persona pidió menos movimiento en su teléfono, todo se muestra igual, sin animación.
- Diseño adaptado primero a celular.
- SEO local: meta descripción, Open Graph para que el enlace se vea bien al compartirlo por WhatsApp, y datos de schema.org (`MobilePhoneStore`) con dirección, horario y redes.
- Accesibilidad: enlace para saltar al contenido, textos alternativos y foco visible.
- Imágenes optimizadas (la más pesada bajó de 3,3 MB a 90 KB).
- Publicada con Cloudflare.

## Ver en local

```bash
python3 -m http.server 8000
```

Después abre http://localhost:8000.

## Autora

Mao Ying Gómez · [GitHub](https://github.com/maoyinggomez) · [LinkedIn](https://www.linkedin.com/in/maoyinggomez)
