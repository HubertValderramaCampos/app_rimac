# 🏥 RIMAC APP - Plantilla Institucional

Aplicación médica institucional y formal para la gestión integral de servicios de salud.

## 🎨 Colores Institucionales

La aplicación utiliza una paleta de colores corporativa profesional:

- **Primary**: `#f7052d` - Rojo institucional principal
- **Secondary**: `#fd5a07` - Naranja complementario
- **Accent**: `#f93517` - Rojo brillante para acentos
- **Tertiary**: `#fc9506` - Dorado para elementos destacados
- **Background**: `#ffeff0` - Fondo claro institucional

## 📁 Estructura del Proyecto

```
app_rimac/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Pantalla de inicio (Home)
│   │   ├── explore.tsx        # Pantalla de servicios
│   │   └── _layout.tsx        # Layout de navegación por tabs
│   ├── index.tsx              # Pantalla de bienvenida
│   └── _layout.tsx
├── components/
│   ├── Button.tsx             # Botón institucional reutilizable
│   ├── Card.tsx               # Tarjeta para contenido
│   ├── Header.tsx             # Encabezado con navegación
│   ├── Input.tsx              # Campo de entrada de texto
│   └── Badge.tsx              # Etiqueta de estado
├── constants/
│   ├── Colors.ts              # Paleta de colores institucional
│   └── Styles.ts              # Estilos globales y sistema de diseño
└── assets/
```

## 🎯 Características Principales

### Sistema de Diseño Institucional

#### 1. Componentes Reutilizables

**Button** - Botón institucional con variantes:
```tsx
<Button
  title="Iniciar Sesión"
  onPress={() => {}}
  variant="primary"     // primary | secondary | outline
  size="large"          // small | medium | large
  loading={false}
  disabled={false}
/>
```

**Card** - Tarjeta para contenido:
```tsx
<Card elevated={true}>
  <Text>Contenido de la tarjeta</Text>
</Card>
```

**Input** - Campo de entrada con validación:
```tsx
<Input
  label="Email"
  placeholder="correo@ejemplo.com"
  error="Campo requerido"
  icon={<Icon />}
/>
```

**Badge** - Etiqueta de estado:
```tsx
<Badge
  text="Activo"
  variant="success"    // success | warning | error | info | default
/>
```

#### 2. Sistema de Colores

Los colores están centralizados en [constants/Colors.ts](constants/Colors.ts):

```typescript
import { Colors } from '@/constants/Colors';

// Colores principales
Colors.primary
Colors.secondary
Colors.accent
Colors.tertiary

// Texto
Colors.text.primary
Colors.text.secondary
Colors.text.link

// Estados
Colors.success
Colors.warning
Colors.error
Colors.info
```

#### 3. Estilos Globales

Sistema de diseño completo en [constants/Styles.ts](constants/Styles.ts):

```typescript
import { GlobalStyles, Spacing, Typography } from '@/constants/Styles';

// Estilos predefinidos
<Text style={GlobalStyles.heading1}>Título</Text>
<View style={GlobalStyles.card}>...</View>

// Espaciado consistente
paddingHorizontal: Spacing.md    // 4, 8, 16, 24, 32, 48

// Tipografía
fontSize: Typography.fontSize.lg
fontWeight: Typography.fontWeight.bold
```

## 📱 Pantallas Incluidas

### 1. Pantalla de Bienvenida
- Logo institucional RIMAC
- Descripción de servicios
- Características principales
- Botones de inicio de sesión y registro

### 2. Pantalla de Inicio (Home)
- Saludo personalizado
- Tarjeta de información del seguro
- Próximas citas médicas
- Accesos rápidos a servicios
- Recordatorios médicos

### 3. Pantalla de Servicios
- Catálogo completo de servicios médicos
- Categorías organizadas:
  - Atención Médica
  - Laboratorio y Diagnóstico
  - Farmacia y Tratamiento
  - Programas de Salud

## 🚀 Instalación y Uso

### Instalación
```bash
npm install
```

### Desarrollo
```bash
# Iniciar el servidor de desarrollo
npm start

# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

## 🎨 Guía de Estilo

### Principios de Diseño

1. **Profesionalismo**: Diseño limpio y formal apropiado para una institución médica
2. **Accesibilidad**: Colores con buen contraste y tipografía legible
3. **Consistencia**: Uso de componentes estandarizados
4. **Claridad**: Jerarquía visual clara y organización intuitiva

### Tipografía

- **Heading 1**: 28px, Bold - Títulos principales
- **Heading 2**: 24px, Bold - Subtítulos
- **Heading 3**: 20px, Semibold - Secciones
- **Body Large**: 16px, Regular - Texto principal
- **Body Medium**: 14px, Regular - Texto secundario
- **Body Small**: 12px, Regular - Texto terciario

### Espaciado

El sistema usa espaciado consistente:
- **xs**: 4px
- **sm**: 8px
- **md**: 16px (estándar)
- **lg**: 24px
- **xl**: 32px
- **xxl**: 48px

### Bordes Redondeados

- **sm**: 4px - Elementos pequeños
- **md**: 8px - Botones, inputs (estándar)
- **lg**: 12px - Tarjetas
- **xl**: 16px - Elementos grandes
- **round**: Completamente redondo

## 🔧 Personalización

### Cambiar Colores

Editar [constants/Colors.ts](constants/Colors.ts):
```typescript
export const Colors = {
  primary: '#TU_COLOR',
  // ...
};
```

### Agregar Nuevos Componentes

1. Crear archivo en `components/NuevoComponente.tsx`
2. Usar los colores y estilos del sistema de diseño
3. Exportar el componente

### Agregar Nuevas Pantallas

1. Crear archivo en `app/nueva-pantalla.tsx`
2. Importar componentes reutilizables
3. Seguir la estructura de pantallas existentes

## 📚 Funcionalidades Médicas Incluidas

- ✅ Gestión de citas médicas
- ✅ Información del plan de seguro
- ✅ Catálogo de servicios médicos
- ✅ Recordatorios médicos
- ✅ Accesos rápidos a servicios
- ✅ Sistema de notificaciones
- ✅ Navegación por tabs institucional

## 🎯 Próximos Pasos Sugeridos

1. **Integrar autenticación**: Firebase Auth o backend propio
2. **Conectar a API**: Integrar servicios backend
3. **Agregar más pantallas**:
   - Perfil de usuario
   - Historial médico
   - Chat con doctores
   - Calendario de citas
4. **Implementar estado global**: Context API o Redux
5. **Agregar notificaciones push**: Expo Notifications
6. **Integrar mapas**: Ubicación de clínicas

## 📄 Licencia

Proyecto privado - Rimac Seguros

---

**Desarrollado con**: React Native + Expo Router
**Framework**: Expo SDK ~54
**Navegación**: Expo Router (File-based routing)
**Tipado**: TypeScript
