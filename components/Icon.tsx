import React from 'react';
import { Ionicons, MaterialCommunityIcons, FontAwesome5, Feather } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export type IconName =
  | 'calendar'
  | 'medical'
  | 'pill'
  | 'phone'
  | 'shield-check'
  | 'heart'
  | 'flask'
  | 'x-ray'
  | 'stethoscope'
  | 'pharmacy'
  | 'document'
  | 'activity'
  | 'user'
  | 'bell'
  | 'check-circle'
  | 'alert-circle'
  | 'info-circle'
  | 'close-circle'
  | 'home'
  | 'grid'
  | 'search'
  | 'settings'
  | 'logout'
  | 'arrow-left'
  | 'arrow-right'
  | 'fingerprint';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 24, color = Colors.text.primary }) => {
  const iconProps = { size, color };

  switch (name) {
    // Calendario
    case 'calendar':
      return <Ionicons name="calendar-outline" {...iconProps} />;

    // Médicos
    case 'medical':
      return <FontAwesome5 name="hospital" {...iconProps} />;

    case 'stethoscope':
      return <FontAwesome5 name="stethoscope" {...iconProps} />;

    // Medicamentos
    case 'pill':
      return <FontAwesome5 name="pills" {...iconProps} />;

    case 'pharmacy':
      return <MaterialCommunityIcons name="pharmacy" {...iconProps} />;

    // Telemedicina
    case 'phone':
      return <Feather name="smartphone" {...iconProps} />;

    // Seguro
    case 'shield-check':
      return <Ionicons name="shield-checkmark-outline" {...iconProps} />;

    // Salud
    case 'heart':
      return <Ionicons name="heart-outline" {...iconProps} />;

    case 'activity':
      return <Feather name="activity" {...iconProps} />;

    // Laboratorio
    case 'flask':
      return <MaterialCommunityIcons name="flask-outline" {...iconProps} />;

    case 'x-ray':
      return <MaterialCommunityIcons name="image-outline" {...iconProps} />;

    // Documentos
    case 'document':
      return <Ionicons name="document-text-outline" {...iconProps} />;

    // Usuario
    case 'user':
      return <Feather name="user" {...iconProps} />;

    // Notificaciones
    case 'bell':
      return <Ionicons name="notifications-outline" {...iconProps} />;

    // Estados
    case 'check-circle':
      return <Ionicons name="checkmark-circle-outline" {...iconProps} />;

    case 'alert-circle':
      return <Ionicons name="alert-circle-outline" {...iconProps} />;

    case 'info-circle':
      return <Ionicons name="information-circle-outline" {...iconProps} />;

    case 'close-circle':
      return <Ionicons name="close-circle-outline" {...iconProps} />;

    // Navegación
    case 'home':
      return <Ionicons name="home-outline" {...iconProps} />;

    case 'grid':
      return <Ionicons name="grid-outline" {...iconProps} />;

    case 'search':
      return <Feather name="search" {...iconProps} />;

    case 'settings':
      return <Ionicons name="settings-outline" {...iconProps} />;

    case 'logout':
      return <Ionicons name="log-out-outline" {...iconProps} />;

    case 'arrow-left':
      return <Feather name="arrow-left" {...iconProps} />;

    case 'arrow-right':
      return <Feather name="arrow-right" {...iconProps} />;

    // Biométrico
    case 'fingerprint':
      return <MaterialCommunityIcons name="fingerprint" {...iconProps} />;

    default:
      return <Ionicons name="help-circle-outline" {...iconProps} />;
  }
};