# Prompts para Framer — BRIO_STUDIO

Framer tiene dos herramientas de IA:

- **Wireframer**: genera páginas completas desde un prompt (*Start with AI* o *Insert → Wireframer*).
- **Componentes de código con IA**: *Assets → Code → New Component*.

> La IA de Framer entiende mejor el **inglés**: los prompts van en inglés para copiar y pegar.
> Fórmula: **1) qué es, 2) secciones en orden, 3) estilo exacto (HEX, fuentes, bordes), 4) textos reales.**

## Guía de estilo (pégala al final de cualquier prompt)

```
Style: editorial luxury minimal. Pure black background #000000, white text, gray #A3A3A3 for secondary text, single accent green #00BD61. Headings in Bodoni Moda (regular, uppercase, very large, tight line-height), italic Bodoni in green for emphasis words. Body in Jost Light. Small labels in Jost uppercase 11px with 0.2em letter-spacing. Sharp corners (0 radius), 1px hairline borders rgba(255,255,255,0.16), no shadows, generous whitespace. Buttons: solid green with black uppercase text, or outline white.
```

---

## 1. Página completa (Wireframer)

```
One-page portfolio for BRIO_STUDIO, a graphic and brand design studio in Bogotá run by Lucas Chavarro López. Spanish copy.
Sections in order:
1. Sticky navbar: logo "BRIO_STUDIO" in Bodoni with letter-spacing on the left; links Servicios, Planes, Proyectos, Sobre mí, Contacto on the right; on mobile a "MENÚ ☰" button.
2. Hero: small label "DISEÑO GRÁFICO Y DE MARCA" with a line under it; giant uppercase headline "DISEÑO MARCAS" and below in green italic "que se recuerdan."; one paragraph intro; two buttons "VER PLANES" (green) and "VER PROYECTOS" (outline); a hairline then a green square + italic green text "Disponible para nuevos proyectos".
3. Servicios: numbered list 01–05 separated by hairlines (Identidad de marca, Piezas promocionales, Contenido de producto, Empaques y etiquetas, Diseño de locales), each with a one-line description.
4. "De la idea al local abierto": 3 bordered columns 01–03 (Concepto e identidad, Piezas y local, Archivos para producir).
5. Planes "PRECIOS CLAROS": 4 bordered pricing cards in one row — Plan Flyers desde $ 80.000, Identidad de marca $ 900.000 (green border + "MÁS PEDIDO" badge), Sitio web $ 1.200.000, Identidad + Sitio web (combo) $ 1.950.000 with a small green outlined tag "AHORRAS $ 150.000"; each with feature list with green dashes, delivery time and "ENCARGAR ESTE PLAN" button.
6. "TRABAJO SELECCIONADO": 2-column project grid, each with 4:3 image, green Bodoni title, outlined category chip, "CLIENT · YEAR" label and one-line description.
7. Sobre mí: left a tall bordered card with big green italic monogram "LC"; right label "SOBRE MÍ", headline "Hago que un negocio se vea como lo que quiere ser." and a paragraph.
8. Contact form with underline-only inputs (Nombre, Negocio, Plan dropdown, Tu proyecto) and green button "ENVIAR POR WHATSAPP".
9. Footer with logo, links and copyright. Floating round green WhatsApp button bottom-right.
[PEGA AQUÍ LA GUÍA DE ESTILO]
Fully responsive: single column on mobile.
```

---

## 2. Por secciones (para ajustar una a una)

**Hero**
```
Editorial hero on black. Top: tiny uppercase gray label with a hairline below. Huge uppercase Bodoni Moda headline "DISEÑO MARCAS" filling the width, next line in green #00BD61 italic Bodoni "que se recuerdan.". Short Jost Light paragraph max 560px. Two sharp rectangular buttons side by side. Bottom: hairline, small green square and italic green text "Disponible para nuevos proyectos". Vertical stack, left aligned.
```

**Proyectos**
```
"TRABAJO SELECCIONADO" section: big uppercase Bodoni title left, short gray text right, hairline under. 2-column grid (1 on mobile) with 64px row gap. Each card: 4:3 image with 1px border that zooms slightly on hover, title in green Bodoni, outlined uppercase category chip aligned right, "CLIENTE · AÑO" label, description, and an underlined "VER PIEZA →" link that opens a lightbox gallery.
```

**Planes**
```
Pricing section with 4 equal cards side by side (2x2 on tablet, stacked on mobile), black #0B0B0B background, 1px hairline border, 0 radius. Plans: Plan Flyers (desde $ 80.000), Identidad de marca ($ 900.000), Sitio web ($ 1.200.000), Identidad + Sitio web combo ($ 1.950.000). The Identidad de marca card has green border and a green "MÁS PEDIDO" badge in the top-right corner. The combo card shows a small green outlined tag "AHORRAS $ 150.000" under the price. Card content: uppercase label, Bodoni plan name, big Bodoni price, "PAGO DEL 50 % PARA INICIAR" label, feature list with green em-dashes between hairlines, delivery label, full-width button pinned to the bottom.
```

---

## 3. Componentes de código con lógica

**Disponibilidad (variable booleana + condicional)**
```
Create a Framer code component with a boolean property control "available". If true show a green #00BD61 square and italic Bodoni Moda text "Disponible para nuevos proyectos" in green; if false show gray text "Agenda llena — escríbeme para la próxima fecha".
```

**Planes (bucle + condicional)**
```
Create a Framer code component that renders pricing cards from an array of plans (name, price number, features array, delivery, featured boolean) using map(). Format prices as Colombian pesos "$ 900.000" with toLocaleString("es-CO"). If featured, add green border and "MÁS PEDIDO" badge. If a plan has a "combines" array with other plan names, loop through it, sum those plans' prices and, if the sum is greater than the combo price, show "AHORRAS $ X" with the difference. Each button opens https://wa.me/<number>?text= with an encoded message including the plan name. Black background, hairline borders, 0 radius, Jost + Bodoni Moda.
```

**Galería (bucle + condicionales)**
```
Create a Framer code component: a fullscreen lightbox gallery that receives an array of images. Shows one image at a time with previous/next arrows and a counter "01 / 14". When it reaches the end it loops to the first image, and from the first back to the last. Hide arrows if there is only one image. Arrow keys navigate, Escape closes. Black background, thin white borders on buttons, green hover.
```

**Formulario → WhatsApp (variables + condicionales)**
```
Create a Framer code component: contact form with Name, Business (optional), Plan dropdown, Message. On submit validate: name and message required, message at least 15 characters, show error text in red. If valid, build the message "Hola BRIO_STUDIO, soy {name} de {business}. Me interesa: {plan}. {message}" (skip "de {business}" when empty) and open WhatsApp wa.me link in a new tab. Inputs with only a bottom border, green on focus, uppercase labels.
```

---

## 4. Efectos artísticos (versión "que cautiva")

**Portada ASCII interactiva**
```
Create a Framer code component: full-screen canvas hero on black. Draw the text "BRIO_STUDIO" (two lines "BRIO / STUDIO" on portrait screens) in Bodoni Moda into a tiny offscreen canvas where 1 pixel = 1 grid cell, then render every cell as an 8px dark square (#101010) and every bright cell as a random ASCII character from ".:+*#%@0369" in #DADADA, with 12% of them in green #00BD61. Characters reshuffle every 70ms. When the cursor or finger moves near, characters are pushed away with spring physics (radius 5 cells, spring 0.025, damping 0.5) and return to place. Pause when off-screen and respect prefers-reduced-motion.
```

**Storytelling con scroll**
```
Create a scroll-driven storytelling section 300vh tall with a sticky full-height panel. Three chapters ("El problema", "La idea", "La marca"), each a sentence in large Bodoni Moda. Every word starts at 12% white opacity and lights up to full white one by one as the user scrolls. A big green italic chapter number (01, 02, 03) and label change when the lit words enter a new chapter. A thin green progress line at the bottom grows with scroll.
```

**Catálogo con tipografía cinética**
```
Create a portfolio catalog: 5 portrait project cards in one row, each card positioned one step higher than the previous (staircase), grayscale until hover. Clicking a card: cards fade out moving up/down alternately, then a full-screen layer of 11 giant uppercase Bodoni lines repeating the project's keywords (e.g. "VIPER VENENO BELLEZA") in green scales to 2.7x, rotates -90° and the lines slide across the screen. Then the project story appears: image revealed from below, number, title and three acts "I — El reto / II — La idea / III — El resultado" stagger in. A "← Volver al catálogo" button reverses everything. Use GSAP-like timelines.
```

**Fly to cart (mi pedido)**
```
Add a "+" button to each catalog card. On click, clone the card image and animate it flying in an arc to the "Pedido" bag icon in the navbar (shrinking and rotating, 900ms), then bounce the icon and increment a green counter. Prevent duplicates with a toast "ya está en tu pedido". The bag opens a right side drawer listing chosen pieces with remove buttons and a "Enviar por WhatsApp" button that sends the list as a message.
```

**Botón animado (como VengeanceUI Animated Button)**
```
Style all buttons: a diagonal shine sweeps across the text every 2 seconds using a moving linear-gradient mask, and a second shine travels along the 1px border. On hover scale to 1.03 and on press 0.97 with a spring transition. Sharp corners, uppercase Jost with 0.2em letter-spacing.
```

---

## 5. Trucos

1. Pega siempre la **guía de estilo**: así todas las secciones combinan.
2. **Numera las secciones**; Framer respeta el orden.
3. Usa tus **textos reales**, no lorem ipsum.
4. Itera por partes: selecciona una sección y pide un cambio puntual (*"make the headline bigger and tighter"*).
5. En el panel derecho revisa que todo use **Stack** (el flexbox de Framer): dirección, gap y alineación.
6. Sube tus imágenes de la carpeta `img/` a *Assets* antes de generar la sección de proyectos.
