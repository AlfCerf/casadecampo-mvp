# Casa de Campo Cusco: propuesta de rediseño (MVP v4)

Propuesta de rediseño, **no es el sitio oficial** del Hotel Casa de Campo Cusco. Los botones de reserva llevan al motor de reservas actual del hotel.

- Sitio estático: servir la carpeta (`python -m http.server 8765`) y abrir http://127.0.0.1:8765/.
- Movimiento: GSAP 3 + ScrollTrigger + SplitText + Flip, locales en `vendor/` (licencia estándar de GSAP, gratuita). Respeta `prefers-reduced-motion`; sin JS el contenido se ve igual.
- Tipografías locales: Fraunces e Inter (SIL Open Font License 1.1).
- Fotos: propias del hotel, de su web pública, en WebP ≤ 300 KB.
