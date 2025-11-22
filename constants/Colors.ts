/**
 * Paleta de colores institucional - Rimac APP
 * Colores oficiales de la identidad corporativa
 */

export const Colors = {
  // Colores principales institucionales
  primary: '#f7052d',      // Rojo institucional principal
  secondary: '#fd5a07',    // Naranja complementario
  accent: '#f93517',       // Rojo brillante para acentos
  tertiary: '#fc9506',     // Dorado para elementos destacados
  background: '#ffeff0',   // Fondo claro institucional

  // Escala de grises profesional
  white: '#FFFFFF',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  black: '#000000',

  // Estados y alertas médicas
  success: '#10B981',      // Verde para confirmaciones
  warning: '#F59E0B',      // Amarillo para advertencias
  error: '#EF4444',        // Rojo para errores
  info: '#3B82F6',         // Azul para información

  // Colores de texto
  text: {
    primary: '#111827',    // Texto principal
    secondary: '#6B7280',  // Texto secundario
    tertiary: '#9CA3AF',   // Texto terciario
    inverse: '#FFFFFF',    // Texto sobre fondos oscuros
    link: '#f7052d',       // Enlaces
  },

  // Fondos y superficies
  surface: {
    primary: '#FFFFFF',
    secondary: '#F9FAFB',
    tertiary: '#ffeff0',
    elevated: '#FFFFFF',
  },

  // Bordes
  border: {
    light: '#E5E7EB',
    medium: '#D1D5DB',
    dark: '#9CA3AF',
  },

  // Variaciones del color principal para diferentes estados
  primaryShades: {
    50: '#FEF2F3',
    100: '#FEE2E4',
    200: '#FECACA',
    300: '#FCA5A9',
    400: '#F87177',
    500: '#f7052d',       // Color principal
    600: '#DC042A',
    700: '#B91C27',
    800: '#991B23',
    900: '#7F1D21',
  },
};

// Tema claro (por defecto)
export const LightTheme = {
  primary: Colors.primary,
  background: Colors.white,
  card: Colors.surface.primary,
  text: Colors.text.primary,
  border: Colors.border.light,
  notification: Colors.accent,
};

// Tema oscuro (opcional)
export const DarkTheme = {
  primary: Colors.primary,
  background: Colors.gray900,
  card: Colors.gray800,
  text: Colors.white,
  border: Colors.gray700,
  notification: Colors.accent,
};
