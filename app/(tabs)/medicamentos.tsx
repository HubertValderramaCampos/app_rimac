import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';

interface MedicineResult {
  farmacia_botica: string;
  fecha_actualizacion: string;
  laboratorio: string;
  precio_unitario: number;
  producto: string;
  tipo_establecimiento: string;
}

interface SearchResponse {
  message: string;
  resultados: MedicineResult[];
  success: boolean;
  total_encontrados: number;
}

export default function MedicamentosScreen() {
  const [nombreMedicamento, setNombreMedicamento] = useState('');
  const [departamento, setDepartamento] = useState('LIMA');
  const [provincia, setProvincia] = useState('LIMA');
  const [distrito, setDistrito] = useState('');
  const [resultados, setResultados] = useState<MedicineResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const buscarMedicamentos = async () => {
    if (!nombreMedicamento.trim() || !distrito.trim()) {
      setError('Por favor ingresa el nombre del medicamento y el distrito');
      return;
    }

    setLoading(true);
    setError('');
    setResultados([]);

    try {
      const apiUrl = process.env.EXPO_PUBLIC_API_URL || 'http://100.29.221.99:8000/';
      const response = await fetch(`${apiUrl}/api/v1/medicines/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          departamento: departamento,
          distrito: distrito.toUpperCase(),
          limite_resultados: 4,
          nombre_medicamento: nombreMedicamento.toUpperCase(),
          provincia: provincia,
        }),
      });

      const data: SearchResponse = await response.json();

      if (data.success) {
        setResultados(data.resultados);
      } else {
        setError(data.message || 'No se encontraron resultados');
      }
    } catch (err) {
      setError('Error al conectar con el servidor. Verifica que este activo en localhost:8000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Buscar Medicamentos</Text>
        <Text style={styles.subtitle}>Encuentra los mejores precios</Text>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Medicamento</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: APRONAX"
              value={nombreMedicamento}
              onChangeText={setNombreMedicamento}
              autoCapitalize="characters"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Distrito</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: PUENTE PIEDRA"
              value={distrito}
              onChangeText={setDistrito}
              autoCapitalize="characters"
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.label}>Departamento</Text>
              <TextInput
                style={styles.input}
                value={departamento}
                onChangeText={setDepartamento}
                autoCapitalize="characters"
              />
            </View>

            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.label}>Provincia</Text>
              <TextInput
                style={styles.input}
                value={provincia}
                onChangeText={setProvincia}
                autoCapitalize="characters"
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={buscarMedicamentos}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Buscar</Text>
            )}
          </TouchableOpacity>
        </View>

        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {resultados.length > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              Resultados: {resultados.length} encontrados
            </Text>
            {resultados.map((item, index) => (
              <View key={index} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.farmacia}>{item.farmacia_botica}</Text>
                  <Text style={styles.precio}>S/ {item.precio_unitario.toFixed(2)}</Text>
                </View>
                <Text style={styles.producto}>{item.producto}</Text>
                <Text style={styles.laboratorio}>{item.laboratorio}</Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.tipo}>{item.tipo_establecimiento}</Text>
                  <Text style={styles.fecha}>{item.fecha_actualizacion}</Text>
                </View>
              </View>
            ))}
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
    color: Colors.text.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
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
    color: Colors.text.primary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border.light,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: Colors.text.primary,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorContainer: {
    backgroundColor: '#ffe6e6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 14,
  },
  resultsContainer: {
    marginBottom: 24,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  farmacia: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    flex: 1,
  },
  precio: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.success,
  },
  producto: {
    fontSize: 14,
    color: Colors.text.primary,
    marginBottom: 4,
  },
  laboratorio: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
  },
  tipo: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  fecha: {
    fontSize: 11,
    color: Colors.text.secondary,
  },
});
