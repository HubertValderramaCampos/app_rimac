# 📦 Guía de Uso de Componentes - RIMAC APP

## Índice
1. [Button](#button)
2. [Card](#card)
3. [Header](#header)
4. [Input](#input)
5. [Badge](#badge)

---

## Button

Botón institucional con múltiples variantes y tamaños.

### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| title | string | requerido | Texto del botón |
| onPress | function | requerido | Función al presionar |
| variant | 'primary' \| 'secondary' \| 'outline' | 'primary' | Estilo del botón |
| size | 'small' \| 'medium' \| 'large' | 'medium' | Tamaño del botón |
| disabled | boolean | false | Deshabilitar botón |
| loading | boolean | false | Mostrar indicador de carga |
| icon | React.ReactNode | undefined | Icono opcional |
| style | ViewStyle | undefined | Estilos adicionales |
| textStyle | TextStyle | undefined | Estilos del texto |

### Ejemplos

```tsx
import { Button } from '@/components/Button';

// Botón primario (estándar)
<Button
  title="Iniciar Sesión"
  onPress={() => handleLogin()}
/>

// Botón con variante y tamaño
<Button
  title="Cancelar"
  onPress={() => handleCancel()}
  variant="outline"
  size="small"
/>

// Botón con estado de carga
<Button
  title="Guardando..."
  onPress={() => handleSave()}
  loading={true}
  disabled={true}
/>

// Botón secundario grande
<Button
  title="Agendar Cita"
  onPress={() => navigate('/appointment')}
  variant="secondary"
  size="large"
/>

// Botón con icono
<Button
  title="Descargar"
  onPress={() => download()}
  icon={<DownloadIcon />}
/>
```

### Variantes Visuales

**Primary** - Fondo rojo institucional, texto blanco
- Uso: Acciones principales (guardar, confirmar, enviar)

**Secondary** - Fondo naranja, texto blanco
- Uso: Acciones secundarias importantes

**Outline** - Borde rojo, fondo blanco, texto rojo
- Uso: Acciones terciarias (cancelar, volver)

---

## Card

Contenedor con elevación para agrupar contenido relacionado.

### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| children | React.ReactNode | requerido | Contenido de la tarjeta |
| style | ViewStyle | undefined | Estilos adicionales |
| elevated | boolean | true | Mostrar sombra |

### Ejemplos

```tsx
import { Card } from '@/components/Card';

// Card básica
<Card>
  <Text>Contenido de la tarjeta</Text>
</Card>

// Card sin elevación
<Card elevated={false}>
  <Text>Tarjeta plana</Text>
</Card>

// Card con estilos personalizados
<Card style={{ backgroundColor: Colors.primary }}>
  <Text style={{ color: Colors.white }}>
    Tarjeta con fondo personalizado
  </Text>
</Card>

// Card para información de seguro
<Card style={{ marginVertical: 16 }}>
  <View style={styles.cardHeader}>
    <Text style={styles.title}>Mi Seguro</Text>
    <Badge text="Activo" variant="success" />
  </View>
  <View>
    <Text>Plan: Salud Plus</Text>
    <Text>Póliza: PS-2024-001234</Text>
  </View>
</Card>
```

---

## Header

Encabezado institucional con navegación y acciones.

### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| title | string | requerido | Título del header |
| subtitle | string | undefined | Subtítulo opcional |
| onBackPress | function | undefined | Función para botón de retroceso |
| rightAction | React.ReactNode | undefined | Elemento a la derecha |

### Ejemplos

```tsx
import { Header } from '@/components/Header';

// Header simple
<Header title="Mi Perfil" />

// Header con subtítulo
<Header
  title="Citas Médicas"
  subtitle="Gestiona tus consultas"
/>

// Header con navegación
<Header
  title="Detalles de la Cita"
  onBackPress={() => router.back()}
/>

// Header completo
<Header
  title="Notificaciones"
  subtitle="3 nuevas"
  onBackPress={() => router.back()}
  rightAction={
    <TouchableOpacity>
      <Text style={{ color: Colors.white }}>Limpiar</Text>
    </TouchableOpacity>
  }
/>
```

---

## Input

Campo de entrada con validación y estados.

### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| label | string | undefined | Etiqueta del campo |
| error | string | undefined | Mensaje de error |
| containerStyle | ViewStyle | undefined | Estilos del contenedor |
| icon | React.ReactNode | undefined | Icono opcional |
| ...TextInputProps | - | - | Props de TextInput de RN |

### Ejemplos

```tsx
import { Input } from '@/components/Input';

// Input básico
<Input
  placeholder="Ingrese su nombre"
  value={name}
  onChangeText={setName}
/>

// Input con label
<Input
  label="Correo Electrónico"
  placeholder="correo@ejemplo.com"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
/>

// Input con validación de error
<Input
  label="Contraseña"
  placeholder="Ingrese su contraseña"
  value={password}
  onChangeText={setPassword}
  error={passwordError}
  secureTextEntry
/>

// Input con icono
<Input
  label="Buscar"
  placeholder="Buscar médicos..."
  value={search}
  onChangeText={setSearch}
  icon={<SearchIcon />}
/>

// Formulario completo
const [form, setForm] = useState({
  name: '',
  email: '',
  phone: ''
});
const [errors, setErrors] = useState({});

<View>
  <Input
    label="Nombre Completo"
    value={form.name}
    onChangeText={(text) => setForm({ ...form, name: text })}
    error={errors.name}
  />

  <Input
    label="Email"
    value={form.email}
    onChangeText={(text) => setForm({ ...form, email: text })}
    error={errors.email}
    keyboardType="email-address"
  />

  <Input
    label="Teléfono"
    value={form.phone}
    onChangeText={(text) => setForm({ ...form, phone: text })}
    error={errors.phone}
    keyboardType="phone-pad"
  />
</View>
```

---

## Badge

Etiqueta de estado o categoría.

### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| text | string | requerido | Texto del badge |
| variant | 'success' \| 'warning' \| 'error' \| 'info' \| 'default' | 'default' | Variante de color |
| style | ViewStyle | undefined | Estilos adicionales |

### Ejemplos

```tsx
import { Badge } from '@/components/Badge';

// Badge de éxito
<Badge text="Activo" variant="success" />

// Badge de advertencia
<Badge text="Pendiente" variant="warning" />

// Badge de error
<Badge text="Vencido" variant="error" />

// Badge de información
<Badge text="Confirmada" variant="info" />

// Badge por defecto
<Badge text="Normal" variant="default" />

// Uso en tarjeta de seguro
<Card>
  <View style={styles.header}>
    <Text style={styles.title}>Plan de Salud</Text>
    <Badge text="Activo" variant="success" />
  </View>
  <Text>Vigencia: 31/12/2024</Text>
</Card>

// Uso en lista de citas
<View style={styles.appointment}>
  <Text>Dr. Juan Pérez</Text>
  <Badge text="Confirmada" variant="info" />
</View>

<View style={styles.appointment}>
  <Text>Dr. María González</Text>
  <Badge text="Pendiente" variant="warning" />
</View>

<View style={styles.appointment}>
  <Text>Dr. Carlos Ruiz</Text>
  <Badge text="Cancelada" variant="error" />
</View>
```

### Variantes de Color

| Variant | Background | Text Color | Uso |
|---------|-----------|------------|-----|
| success | Verde claro | Verde oscuro | Estados activos, confirmaciones |
| warning | Amarillo claro | Amarillo oscuro | Advertencias, pendientes |
| error | Rojo claro | Rojo oscuro | Errores, cancelaciones |
| info | Azul claro | Azul oscuro | Información, confirmaciones |
| default | Gris claro | Gris oscuro | Estados neutros |

---

## Importación Centralizada

Puedes importar todos los componentes desde un solo lugar:

```tsx
import {
  Button,
  Card,
  Header,
  Input,
  Badge
} from '@/components';
```

O importarlos individualmente:

```tsx
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
```

---

## Ejemplo Completo: Pantalla de Perfil

```tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Header, Input, Badge } from '@/components';
import { Colors } from '@/constants/Colors';

export default function ProfileScreen() {
  const [name, setName] = useState('Juan Pérez');
  const [email, setEmail] = useState('juan.perez@ejemplo.com');
  const [phone, setPhone] = useState('+51 999 888 777');

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Mi Perfil"
        subtitle="Gestiona tu información personal"
        onBackPress={() => router.back()}
      />

      <ScrollView style={styles.content}>
        {/* Tarjeta de estado */}
        <Card>
          <View style={styles.statusHeader}>
            <Text style={styles.statusTitle}>Estado de la Cuenta</Text>
            <Badge text="Verificado" variant="success" />
          </View>
        </Card>

        {/* Formulario */}
        <Card>
          <Text style={styles.sectionTitle}>Información Personal</Text>

          <Input
            label="Nombre Completo"
            value={name}
            onChangeText={setName}
          />

          <Input
            label="Correo Electrónico"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <Input
            label="Teléfono"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Button
            title="Guardar Cambios"
            onPress={() => {}}
            variant="primary"
            size="large"
            style={styles.saveButton}
          />

          <Button
            title="Cancelar"
            onPress={() => router.back()}
            variant="outline"
            size="medium"
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 16,
  },
  saveButton: {
    marginTop: 8,
    marginBottom: 12,
  },
});
```

---

## Tips de Uso

### 1. Consistencia
Usa siempre los componentes del sistema en lugar de crear nuevos para mantener consistencia visual.

### 2. Validación
Combina Input con estados de error para mejor UX:
```tsx
const [email, setEmail] = useState('');
const [emailError, setEmailError] = useState('');

const validateEmail = (text) => {
  setEmail(text);
  if (!text.includes('@')) {
    setEmailError('Email inválido');
  } else {
    setEmailError('');
  }
};

<Input
  label="Email"
  value={email}
  onChangeText={validateEmail}
  error={emailError}
/>
```

### 3. Loading States
Usa el estado loading en botones durante operaciones asíncronas:
```tsx
const [loading, setLoading] = useState(false);

const handleSubmit = async () => {
  setLoading(true);
  await api.submit();
  setLoading(false);
};

<Button title="Enviar" onPress={handleSubmit} loading={loading} />
```

### 4. Accesibilidad
Siempre incluye labels en los Inputs y textos descriptivos en los Buttons.

---

**Última actualización**: 2024
**Versión**: 1.0.0