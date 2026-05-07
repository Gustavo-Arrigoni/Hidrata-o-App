import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

export default function App() {
  const [agua, setAgua] = useState<number>(0);
  const [meta] = useState<number>(2000);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  function adicionarAgua(): void{ 
    setAgua(agua + 250); 
  } 

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  function resetar(): void {
    setAgua(0);
  }

  const progresso = (agua / meta) * 100;

  const tema = {
    background: darkMode ? '#0F172A' : '#E0F7FA',
    card: darkMode ? '#1E293B' : '#FFFFFF',
    text: darkMode ? '#FFFFFF' : '#111827',
    subText: darkMode ? '#CBD5E1' : '#4B5563',
    primary: '#2563EB',
  };

  return (
    <View style={[styles.container, { backgroundColor: tema.background }]}>
      <StatusBar
        barStyle={darkMode ? 'light-content' : 'dark-content'}
      />

      <View style={[styles.card, { backgroundColor: tema.card }]}>
        <Text style={[styles.title, { color: tema.text }]}>
           Controle de Água
        </Text>

        <Text style={[styles.value, { color: tema.primary }]}>
          {agua} ml
        </Text>

        <Text style={[styles.goal, { color: tema.subText }]}>
          Meta diária: {meta} ml
        </Text>

        <View style={styles.progressContainer}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${progresso}%`,
                backgroundColor:
                  agua >= meta ? '#22C55E' : tema.primary,
              },
            ]}
          />
        </View>

        <Text style={[styles.percent, { color: tema.subText }]}>
          {Math.floor(progresso)}%
        </Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: tema.primary }]}
          onPress={adicionarAgua}
        >
          <Text style={styles.buttonText}>+ Beber Água</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={removerAgua}
        >
          <Text style={styles.buttonText}>- Remover Água</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.darkButton]}
          onPress={() => setDarkMode(!darkMode)}
        >
          <Text style={styles.buttonText}>
            {darkMode ? 'Tema Claro' : ' Tema Escuro'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={resetar}
        >
          <Text style={styles.buttonText}>Resetar</Text>
        </TouchableOpacity>

        {agua >= meta && (
          <Text style={styles.successText}>
             Meta atingida!
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    borderRadius: 25,
    padding: 25,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,

    elevation: 8,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  value: {
    fontSize: 48,
    fontWeight: 'bold',
  },

  goal: {
    fontSize: 18,
    marginTop: 8,
    marginBottom: 20,
  },

  progressContainer: {
    width: '100%',
    height: 18,
    backgroundColor: '#D1D5DB',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 10,
  },

  progressBar: {
    height: '100%',
    borderRadius: 20,
  },

  percent: {
    marginBottom: 25,
    fontSize: 16,
  },

  button: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 15,
  },

  secondaryButton: {
    backgroundColor: '#EF4444',
  },

  darkButton: {
    backgroundColor: '#111827',
  },

  resetButton: {
    backgroundColor: '#6B7280',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  successText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22C55E',
  },
});