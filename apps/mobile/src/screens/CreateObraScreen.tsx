import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { theme } from '../theme';
import api from '../api';
import { ChevronLeft } from 'lucide-react-native';

export function CreateObraScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [budget, setBudget] = useState('');
  const [expectedEndDate, setExpectedEndDate] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!name || !address) {
      Alert.alert('Erro', 'Nome e endereço são obrigatórios.');
      return;
    }

    try {
      setLoading(true);
      await api.post('/obras', {
        name,
        address,
        budget: budget ? parseFloat(budget) : undefined,
        expected_end_date: expectedEndDate || undefined,
      });
      Alert.alert('Sucesso', 'Obra cadastrada com sucesso!');
      navigation.navigate('ObrasList');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível cadastrar a obra.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft color={theme.colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>Nova Obra</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nome da Obra *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Edifício Horizonte"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Endereço Completo *</Text>
          <TextInput
            style={styles.input}
            placeholder="Rua, número, cidade..."
            value={address}
            onChangeText={setAddress}
            multiline
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Orçamento Estimado (R$)</Text>
          <TextInput
            style={styles.input}
            placeholder="0,00"
            keyboardType="numeric"
            value={budget}
            onChangeText={setBudget}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Data Prevista de Término (AAAA-MM-DD)</Text>
          <TextInput
            style={styles.input}
            placeholder="2026-12-31"
            value={expectedEndDate}
            onChangeText={setExpectedEndDate}
          />
        </View>

        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleCreate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>Cadastrar Obra</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  form: {
    padding: theme.spacing.lg,
  },
  inputGroup: {
    marginBottom: theme.spacing.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginTop: theme.spacing.xl,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
