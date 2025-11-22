# 🐷 RIMAC AHORRO APP

**Aplicación de ahorro gamificada con chanchito 3D interactivo**

## 🎯 Concepto

Rimac Ahorro es una aplicación innovadora que transforma el ahorro en una experiencia visual y divertida. A medida que ahorras más dinero, un chanchito 3D animado va engordando, proporcionando una representación visual inmediata de tu progreso.

## ✨ Características Principales

### 🐷 Chanchito 3D Interactivo
- **Animación en tiempo real**: El chanchito crece proporcionalmente a tus ahorros
- **Estados visuales**:
  - 0-25%: Chanchito flaco (rosa claro)
  - 25-50%: Chanchito medio (rosa medio)
  - 50-75%: Chanchito gordito (rosa fuerte)
  - 75-100%: Chanchito feliz y lleno
- **Efectos 3D profesionales**:
  - Sombras dinámicas
  - Gradientes realistas
  - Animación de respiración
  - Rotación sutil
  - Monedas flotantes decorativas

### 💰 Sistema de Ahorro

#### Pantalla Principal ([app/(tabs)/savings.tsx](app/(tabs)/savings.tsx))
- Chanchito 3D como elemento central
- Barra de progreso visual
- Resumen de ahorro total vs meta
- Botones de acción rápida (+100, +500, +1000)
- Modal para agregar montos personalizados
- Historial de transacciones recientes
- Consejos de ahorro del día

#### Pantalla de Metas ([app/(tabs)/goals.tsx](app/(tabs)/goals.tsx))
- Múltiples metas simultáneas
- Progreso individual por meta
- Iconos y colores personalizados
- Fechas límite
- Resumen general de todas las metas
- Badges de estado (Iniciando, En progreso, Casi lista, Completada)

## 🎨 Diseño Visual

### Paleta de Colores

```typescript
// Colores Principales Rimac
primary: '#f7052d'      // Rojo Rimac institucional
secondary: '#fd5a07'    // Naranja para metas
accent: '#f93517'       // Rojo brillante
tertiary: '#fc9506'     // Dorado para logros

// Colores del Chanchito
piggyPink: '#FF69B4'    // Rosa principal
piggyDark: '#FF1493'    // Rosa oscuro
savings: '#4CAF50'      // Verde ahorro
gold: '#FFD700'         // Dorado monedas
coin: '#FFA500'         // Naranja monedas
```

### Componente Principal: PiggyBank3D

**Ubicación**: [components/PiggyBank3D.tsx](components/PiggyBank3D.tsx)

**Tecnología**:
- React Native SVG para dibujo vectorial
- React Native Reanimated para animaciones fluidas
- Gradientes lineales para efectos 3D
- Componentes separados para modularidad

**Características técnicas**:
```typescript
interface PiggyBank3DProps {
  savingsPercentage: number; // 0-100
  totalSavings: number;      // Monto ahorrado
  goal: number;              // Meta objetivo
}
```

**Animaciones**:
- Escala del chanchito (0.7x a 1.3x)
- Respiración suave (movimiento vertical)
- Rotación sutil (±2 grados)
- Transiciones con spring physics
- Monedas flotantes decorativas

## 📱 Estructura de la App

```
app/
├── index.tsx                    # Pantalla de bienvenida (con gradientes)
├── login.tsx                    # Inicio de sesión
├── welcome.tsx                  # Bienvenida alternativa
└── (tabs)/
    ├── savings.tsx              # ⭐ Pantalla principal (Chanchito 3D)
    ├── goals.tsx                # Metas de ahorro
    ├── index.tsx                # Historial/Estadísticas
    ├── explore.tsx              # Perfil de usuario
    └── _layout.tsx              # Navegación actualizada

components/
├── PiggyBank3D.tsx              # ⭐ Componente del chanchito 3D
├── Button.tsx                   # Botones institucionales
├── Card.tsx                     # Tarjetas
├── Icon.tsx                     # Iconos profesionales
├── Badge.tsx                    # Estados
├── Input.tsx                    # Inputs con validación
└── Header.tsx                   # Encabezado

constants/
├── Colors.ts                    # ⭐ Paleta actualizada para ahorro
└── Styles.ts                    # Estilos globales
```

## 🚀 Instalación

### Dependencias Necesarias

```bash
# Instalar dependencias
npm install

# Dependencias específicas de ahorro
npm install expo-linear-gradient react-native-svg
```

**Ya instaladas**:
- `react-native-reanimated` - Animaciones fluidas
- `expo-linear-gradient` - Gradientes
- `react-native-svg` - Gráficos vectoriales
- `@expo/vector-icons` - Iconos

### Ejecutar la App

```bash
# Iniciar el servidor
npm start

# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

## 📊 Navegación

### Tabs Principales

1. **💰 Ahorro** (`savings`) - Pantalla principal con chanchito 3D
2. **🎯 Metas** (`goals`) - Administración de metas
3. **📊 Historial** (`index`) - Estadísticas y transacciones
4. **👤 Perfil** (`explore`) - Configuración del usuario

### Flujo de Usuario

```
Inicio (Bienvenida)
    ↓
Comenzar a Ahorrar → Tab: Ahorro (Chanchito 3D)
    ├→ Agregar Ahorro (Modal)
    ├→ Acciones Rápidas (+100, +500, +1000)
    └→ Ver Historial

Tab: Metas
    ├→ Ver Metas Activas
    ├→ Progreso por Meta
    └→ Agregar Nueva Meta
```

## 🎮 Funcionalidades Interactivas

### Agregar Ahorro

```typescript
// Modal de cantidad personalizada
<Button
  title="Agregar Ahorro"
  onPress={() => setShowAddModal(true)}
/>

// Botones de acción rápida
<QuickActionButton
  amount="+100"
  onPress={() => setTotalSavings(prev => prev + 100)}
/>
```

### Visualización Dinámica

```typescript
// El chanchito responde al porcentaje de ahorro
const savingsPercentage = (totalSavings / savingsGoal) * 100;
const piggySize = 0.7 + (savingsPercentage / 100) * 0.6;

// Estados visuales
- savingsPercentage < 25  → Chanchito flaco
- savingsPercentage < 50  → Medio
- savingsPercentage < 75  → Gordito
- savingsPercentage ≥ 100 → ¡Meta cumplida!
```

## 🎨 Personalización

### Cambiar Color del Chanchito

```typescript
// En components/PiggyBank3D.tsx
const getPiggyColor = () => {
  if (savingsPercentage < 25) return '#FFB6C1'; // Tu color aquí
  if (savingsPercentage < 50) return '#FF69B4';
  // ...
}
```

### Agregar Nueva Meta

```typescript
const newGoal: Goal = {
  id: '4',
  title: 'Nuevo Auto',
  target: 30000,
  current: 0,
  deadline: '31 Dic 2025',
  icon: 'medical', // Cambiar icono
  color: Colors.primary, // Cambiar color
};
```

## 🔧 Ejemplos de Uso

### Actualizar Ahorro

```typescript
// Agregar S/. 500
setTotalSavings(prev => prev + 500);

// El chanchito se actualiza automáticamente
<PiggyBank3D
  savingsPercentage={(totalSavings / goal) * 100}
  totalSavings={totalSavings}
  goal={goal}
/>
```

### Crear Meta Personalizada

```typescript
const goals = [
  {
    id: '1',
    title: 'Casa Nueva',
    target: 100000,
    current: 25000,
    deadline: '31 Dic 2026',
    icon: 'home',
    color: Colors.savings,
  }
];
```

## 📈 Próximas Mejoras Sugeridas

### Funcionalidades
- [ ] Sincronización con backend
- [ ] Notificaciones de progreso
- [ ] Gráficos de tendencias
- [ ] Exportación de reportes
- [ ] Modo oscuro
- [ ] Compartir logros en redes sociales

### Gamificación
- [ ] Logros y medallas
- [ ] Rachas de ahorro diario
- [ ] Desafíos mensuales
- [ ] Ranking con amigos
- [ ] Recompensas por metas cumplidas

### Visualización
- [ ] Más estados del chanchito
- [ ] Accesorios desbloqueables
- [ ] Efectos de partículas
- [ ] Sonidos de monedas
- [ ] Celebración al alcanzar metas

## 💡 Consejos de Implementación

### Performance
```typescript
// Usar useMemo para cálculos costosos
const savingsPercentage = useMemo(() =>
  (totalSavings / savingsGoal) * 100,
  [totalSavings, savingsGoal]
);
```

### Animaciones Suaves
```typescript
// Configurar spring para transiciones naturales
scale.value = withSpring(newSize, {
  damping: 8,
  stiffness: 100,
});
```

### Estado Global (Opcional)
```typescript
// Implementar Context para compartir estado
const SavingsContext = createContext();

// O usar Redux/Zustand para estado complejo
```

## 📚 Documentación Adicional

- [DESIGN_GUIDE.md](DESIGN_GUIDE.md) - Guía de diseño completa
- [COMPONENTS_USAGE.md](COMPONENTS_USAGE.md) - Uso de componentes
- [Colors.ts](constants/Colors.ts) - Paleta de colores

## 🎯 Objetivos de la App

1. **Gamificación efectiva**: Hacer el ahorro divertido y visual
2. **Motivación constante**: El chanchito como recompensa visual
3. **Metas claras**: Sistema de objetivos bien definidos
4. **Experiencia fluida**: Animaciones suaves y profesionales
5. **Diseño institucional**: Mantener identidad Rimac

## 📞 Soporte

Para preguntas técnicas:
- Revisar documentación en archivos `.md`
- Consultar ejemplos en código fuente
- Verificar tipos en TypeScript

---

**Versión**: 2.0.0 (Ahorro Gamificado)
**Framework**: React Native + Expo
**Animaciones**: React Native Reanimated
**Gráficos**: React Native SVG
**Licencia**: Privado - Rimac Seguros

**¡Empieza a ahorrar y ve crecer tu chanchito! 🐷💰**