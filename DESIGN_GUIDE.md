# 🎨 Guía de Diseño - RIMAC APP

## Paleta de Colores Institucional

### Colores Principales

| Color | Hex | Uso |
|-------|-----|-----|
| **Primary Red** | `#f7052d` | Botones principales, headers, elementos de marca |
| **Secondary Orange** | `#fd5a07` | Botones secundarios, acentos |
| **Accent Red** | `#f93517` | Alertas importantes, CTAs destacados |
| **Tertiary Gold** | `#fc9506` | Elementos premium, destacados especiales |
| **Background Light** | `#ffeff0` | Fondo general de la aplicación |

### Colores de Sistema

| Categoría | Color | Hex | Uso |
|-----------|-------|-----|-----|
| **Success** | Verde | `#10B981` | Confirmaciones, estados activos |
| **Warning** | Amarillo | `#F59E0B` | Advertencias, estados pendientes |
| **Error** | Rojo | `#EF4444` | Errores, estados críticos |
| **Info** | Azul | `#3B82F6` | Información general, tooltips |

### Escala de Grises

```
White:   #FFFFFF
Gray50:  #F9FAFB  (Fondos sutiles)
Gray100: #F3F4F6  (Fondos secundarios)
Gray200: #E5E7EB  (Bordes suaves)
Gray300: #D1D5DB  (Bordes normales)
Gray400: #9CA3AF  (Texto terciario)
Gray500: #6B7280  (Texto secundario)
Gray600: #4B5563
Gray700: #374151
Gray800: #1F2937
Gray900: #111827  (Texto principal)
Black:   #000000
```

## Tipografía

### Jerarquía de Texto

#### Headings
```
H1: 28px / Bold / -0.5 spacing
H2: 24px / Bold / -0.3 spacing
H3: 20px / Semibold / -0.2 spacing
H4: 18px / Semibold
```

#### Body
```
Body Large:  16px / Regular / 24px line-height
Body Medium: 14px / Regular / 20px line-height
Body Small:  12px / Regular / 16px line-height
```

#### Special
```
Caption: 12px / Medium / 0.3 spacing / UPPERCASE
Button:  16px / Semibold / 0.3 spacing
```

### Pesos de Fuente
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

## Componentes

### Botones

#### Variantes

**Primary** - Acciones principales
```
Background: #f7052d (Primary Red)
Text: #FFFFFF (White)
Padding: 14px vertical, 24px horizontal
Border Radius: 8px
Shadow: 0px 3px 4px rgba(247, 5, 45, 0.3)
```

**Secondary** - Acciones secundarias
```
Background: #fd5a07 (Secondary Orange)
Text: #FFFFFF (White)
Padding: 14px vertical, 24px horizontal
Border Radius: 8px
Shadow: 0px 3px 4px rgba(253, 90, 7, 0.3)
```

**Outline** - Acciones terciarias
```
Background: #FFFFFF (White)
Border: 1.5px solid #f7052d
Text: #f7052d (Primary Red)
Padding: 14px vertical, 24px horizontal
Border Radius: 8px
```

#### Tamaños
- Small: 8px/16px padding
- Medium: 14px/24px padding (estándar)
- Large: 16px/32px padding

#### Estados
- Normal: Opacity 1.0
- Hover: Opacity 0.9
- Active: Opacity 0.7
- Disabled: Opacity 0.5

### Cards (Tarjetas)

```
Background: #FFFFFF
Border Radius: 12px
Padding: 16px
Margin Vertical: 8px
Shadow: 0px 2px 4px rgba(0, 0, 0, 0.1)
Elevation: 3
```

### Inputs (Campos de Entrada)

```
Background: #FFFFFF
Border: 1px solid #D1D5DB (Gray300)
Border Radius: 8px
Padding: 12px vertical, 16px horizontal
Font Size: 16px
```

**Estado Focus**
```
Border: 2px solid #f7052d (Primary)
```

**Estado Error**
```
Border: 1px solid #EF4444 (Error)
Error Text: #EF4444, 12px
```

### Badges (Etiquetas)

#### Variantes
```
Success: Background #D1FAE5, Text #065F46
Warning: Background #FEF3C7, Text #92400E
Error:   Background #FEE2E2, Text #991B1B
Info:    Background #DBEAFE, Text #1E40AF
Default: Background #F3F4F6, Text #374151
```

```
Padding: 4px vertical, 10px horizontal
Border Radius: 12px
Font Size: 12px
Font Weight: 600
Letter Spacing: 0.2px
```

## Espaciado

### Sistema de Espaciado

```
xs:  4px   - Espaciado mínimo
sm:  8px   - Espaciado pequeño
md:  16px  - Espaciado estándar
lg:  24px  - Espaciado grande
xl:  32px  - Espaciado extra grande
xxl: 48px  - Espaciado máximo
```

### Aplicación
- Padding de contenedores: 20px (md)
- Margin entre secciones: 24px (lg)
- Gap entre elementos: 12px
- Padding de cards: 16px (md)

## Bordes Redondeados

```
sm:    4px   - Elementos pequeños (badges)
md:    8px   - Botones, inputs
lg:    12px  - Cards
xl:    16px  - Elementos grandes
round: 9999px - Completamente redondo (avatares)
```

## Sombras

### Card Shadow (Estándar)
```
shadowColor: #000000
shadowOffset: { width: 0, height: 2 }
shadowOpacity: 0.1
shadowRadius: 4
elevation: 3 (Android)
```

### Large Shadow
```
shadowColor: #000000
shadowOffset: { width: 0, height: 4 }
shadowOpacity: 0.15
shadowRadius: 8
elevation: 6 (Android)
```

### Button Shadow
```
shadowColor: #f7052d (Primary)
shadowOffset: { width: 0, height: 3 }
shadowOpacity: 0.3
shadowRadius: 4
elevation: 4 (Android)
```

## Iconografía

### Tamaños de Iconos
- Small: 16px
- Medium: 24px (estándar)
- Large: 32px
- XLarge: 48px

### Uso de Emojis
La plantilla usa emojis para iconografía rápida:
- 🏥 Servicios médicos
- 📅 Citas
- 💊 Medicamentos
- 📋 Documentos
- 📱 Telemedicina
- 🔔 Notificaciones
- ❤️ Salud

## Layout y Navegación

### Tab Bar
```
Height: 60px
Background: #FFFFFF
Border Top: 1px solid #E5E7EB
Padding: 8px vertical
Active Color: #f7052d (Primary)
Inactive Color: #9CA3AF (Gray400)
Label Font Size: 12px
Label Font Weight: 600
Icon Size: 24px
```

### Header
```
Background: #f7052d (Primary)
Padding Top: 50px (Safe Area)
Padding Bottom: 20px
Padding Horizontal: 20px
Title Font Size: 24px
Title Color: #FFFFFF
Subtitle Font Size: 14px
Subtitle Opacity: 0.9
```

## Pantallas

### 1. Welcome Screen (Bienvenida)
- Hero section con logo RIMAC
- Título institucional
- 4 cards de características
- 2 CTAs (Iniciar Sesión / Registrarse)
- Footer con copyright

### 2. Home Screen (Inicio)
- Header con saludo personalizado
- Tarjeta de seguro (background primary)
- Próxima cita con detalles
- Grid de accesos rápidos (2x2)
- Lista de recordatorios

### 3. Services Screen (Servicios)
- Header con título y descripción
- Cards de servicios categorizados
- Iconografía consistente
- Navegación intuitiva

### 4. Login Screen (Iniciar Sesión)
- Logo centrado
- Formulario con validación
- Opción de recuperar contraseña
- Botón biométrico
- Link de registro
- Información legal

## Mejores Prácticas

### Accesibilidad
- Contraste mínimo WCAG AA: 4.5:1 para texto normal
- Contraste mínimo WCAG AA: 3:1 para texto grande
- Áreas táctiles mínimas: 44x44px
- Textos legibles: Mínimo 14px para body

### Consistencia
- Usar componentes del sistema de diseño
- Mantener espaciado consistente
- Aplicar colores de la paleta institucional
- Seguir jerarquía tipográfica

### Performance
- Optimizar imágenes
- Lazy loading cuando sea apropiado
- Minimizar re-renders
- Usar memoization en componentes pesados

### Responsive
- Mobile first approach
- Breakpoints estándar
- Flexbox para layouts
- SafeAreaView para zonas seguras

## Checklist de Diseño

Antes de implementar una nueva pantalla:

- [ ] ¿Usa los colores de la paleta institucional?
- [ ] ¿Sigue la jerarquía tipográfica?
- [ ] ¿Mantiene el espaciado consistente?
- [ ] ¿Usa componentes reutilizables?
- [ ] ¿Tiene buen contraste de colores?
- [ ] ¿Es accesible (áreas táctiles, textos)?
- [ ] ¿Funciona en diferentes tamaños de pantalla?
- [ ] ¿Sigue los principios de diseño institucional?

---

**Última actualización**: 2024
**Versión**: 1.0.0
