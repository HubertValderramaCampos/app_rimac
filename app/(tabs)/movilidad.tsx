import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Picker } from '@react-native-picker/picker';

interface RutaTransporte {
  tipo: string;
  precio: number;
  tiempo: string;
  distancia: number;
}

const LUGARES = [
  'Puente Piedra',
  'San Martin de Porres',
  'Lima Centro',
  'Miraflores',
  'San Isidro',
  'La Victoria',
  'Callao',
  'San Juan de Lurigancho',
  'Villa El Salvador',
  'Chorrillos',
];

export default function MovilidadScreen() {
  const [origen, setOrigen] = useState('Puente Piedra');
  const [destino, setDestino] = useState('Lima Centro');
  const [resultados, setResultados] = useState<RutaTransporte[]>([]);

  const calcularDistancia = (origen: string, destino: string): number => {
    const distancias: { [key: string]: number } = {
      'Puente Piedra-San Martin de Porres': 8,
      'Puente Piedra-Lima Centro': 18,
      'Puente Piedra-Miraflores': 25,
      'Puente Piedra-San Isidro': 22,
      'Puente Piedra-La Victoria': 20,
      'Puente Piedra-Callao': 15,
      'Puente Piedra-San Juan de Lurigancho': 22,
      'Puente Piedra-Villa El Salvador': 35,
      'Puente Piedra-Chorrillos': 30,
      'San Martin de Porres-Lima Centro': 10,
      'San Martin de Porres-Miraflores': 18,
      'Lima Centro-Miraflores': 10,
      'Lima Centro-San Isidro': 8,
      'Miraflores-San Isidro': 3,
      'Lima Centro-La Victoria': 5,
      'Lima Centro-Callao': 12,
    };

    const key1 = `${origen}-${destino}`;
    const key2 = `${destino}-${origen}`;

    if (distancias[key1]) return distancias[key1];
    if (distancias[key2]) return distancias[key2];

    return Math.floor(Math.random() * 20) + 10;
  };

  const calcularRutas = () => {
    if (origen === destino) {
      setResultados([]);
      return;
    }

    const distancia = calcularDistancia(origen, destino);

    const rutas: RutaTransporte[] = [
      {
        tipo: 'Combi',
        precio: Math.max(1.5, distancia * 0.15),
        tiempo: `${Math.floor(distancia * 3)} min`,
        distancia: distancia,
      },
      {
        tipo: 'Micro',
        precio: Math.max(2, distancia * 0.18),
        tiempo: `${Math.floor(distancia * 3.5)} min`,
        distancia: distancia,
      },
      {
        tipo: 'Metropolitano',
        precio: Math.max(2.5, distancia * 0.12),
        tiempo: `${Math.floor(distancia * 2)} min`,
        distancia: distancia,
      },
      {
        tipo: 'Taxi',
        precio: Math.max(8, distancia * 0.8),
        tiempo: `${Math.floor(distancia * 2.5)} min`,
        distancia: distancia,
      },
      {
        tipo: 'Taxi App',
        precio: Math.max(6, distancia * 0.6),
        tiempo: `${Math.floor(distancia * 2.2)} min`,
        distancia: distancia,
      },
    ];

    rutas.sort((a, b) => a.precio - b.precio);
    setResultados(rutas);
  };

  const getIcono = (tipo: string) => {
    const iconos: { [key: string]: string } = {
      'Combi': '🚐',
      'Micro': '🚌',
      'Metropolitano': '🚍',
      'Taxi': '🚕',
      'Taxi App': '📱🚗',
    };
    return iconos[tipo] || '🚗';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Buscar Movilidad</Text>
        <Text style={styles.subtitle}>Compara precios de transporte</Text>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Origen</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={origen}
                onValueChange={(value) => setOrigen(value)}
                style={styles.picker}
              >
                {LUGARES.map((lugar) => (
                  <Picker.Item key={lugar} label={lugar} value={lugar} />
                ))}
              </Picker>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Destino</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={destino}
                onValueChange={(value) => setDestino(value)}
                style={styles.picker}
              >
                {LUGARES.map((lugar) => (
                  <Picker.Item key={lugar} label={lugar} value={lugar} />
                ))}
              </Picker>
            </View>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={calcularRutas}
          >
            <Text style={styles.buttonText}>Buscar Rutas</Text>
          </TouchableOpacity>
        </View>

        {resultados.length > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              Opciones de transporte ({resultados.length})
            </Text>
            {resultados.map((ruta, index) => (
              <View key={index} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.tipoIcono}>{getIcono(ruta.tipo)}</Text>
                  <View style={styles.cardInfo}>
                    <Text style={styles.tipo}>{ruta.tipo}</Text>
                    <Text style={styles.distancia}>{ruta.distancia} km</Text>
                  </View>
                  <View style={styles.cardRight}>
                    <Text style={styles.precio}>S/ {ruta.precio.toFixed(2)}</Text>
                    <Text style={styles.tiempo}>{ruta.tiempo}</Text>
                  </View>
                </View>
                {index === 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>Mas economico</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {origen === destino && (
          <View style={styles.warningContainer}>
            <Text style={styles.warningText}>
              Selecciona un destino diferente al origen
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 24,
  },
  form: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsContainer: {
    marginBottom: 24,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipoIcono: {
    fontSize: 32,
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  tipo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 2,
  },
  distancia: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  cardRight: {
    alignItems: 'flex-end',
  },
  precio: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.success,
    marginBottom: 2,
  },
  tiempo: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  badge: {
    backgroundColor: Colors.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  warningContainer: {
    backgroundColor: '#fff3cd',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  warningText: {
    color: '#856404',
    fontSize: 14,
    textAlign: 'center',
  },
});
