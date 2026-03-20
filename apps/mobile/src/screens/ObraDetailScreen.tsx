import React from 'react';
import { StyleSheet, View, Text, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { theme } from '../theme';
import { ChevronLeft, Camera, FileText, Calendar, Wallet } from 'lucide-react-native';

export function ObraDetailScreen({ route, navigation }: any) {
  const { obraId } = route.params;

  // Placeholder for real data
  const obra = {
    name: 'Residencial Bella Vista',
    address: 'Av. Brasil, 1500 - Itapetininga/SP',
    progress: 0.65,
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft color={theme.colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>{obra.name}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
           <Text style={styles.cardLabel}>Endereço</Text>
           <Text style={styles.cardValue}>{obra.address}</Text>
           
           <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={styles.cardLabel}>Progresso Geral</Text>
                <Text style={styles.progressText}>{Math.round(obra.progress * 100)}%</Text>
              </View>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: `${obra.progress * 100}%` }]} />
              </View>
           </View>
        </View>

        <Text style={styles.sectionTitle}>Ações Rápidas</Text>
        <View style={styles.grid}>
          <TouchableOpacity style={styles.gridItem}>
             <FileText color={theme.colors.primary} size={32} />
             <Text style={styles.gridLabel}>RDO</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gridItem}>
             <Camera color={theme.colors.primary} size={32} />
             <Text style={styles.gridLabel}>Fotos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gridItem}>
             <Calendar color={theme.colors.primary} size={32} />
             <Text style={styles.gridLabel}>Cronograma</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gridItem}>
             <Wallet color={theme.colors.primary} size={32} />
             <Text style={styles.gridLabel}>Financeiro</Text>
          </TouchableOpacity>
        </View>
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
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  content: {
    padding: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: theme.spacing.xl,
  },
  cardLabel: {
    fontSize: 12,
    color: theme.colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 16,
    color: theme.colors.text,
    fontWeight: '500',
    marginBottom: theme.spacing.md,
  },
  progressSection: {
    marginTop: theme.spacing.sm,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  progressBg: {
    height: 12,
    backgroundColor: theme.colors.border,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  gridItem: {
    width: '47%',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  gridLabel: {
    marginTop: 8,
    fontWeight: '600',
    color: theme.colors.text,
  },
});
