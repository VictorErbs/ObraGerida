import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { theme } from '../theme';
import { useAuth } from '../context/auth';
import { LayoutDashboard, HardHat, FileText, BarChart3, Settings, LogOut } from 'lucide-react-native';

export function DashboardScreen({ navigation }: any) {
  const { signOut } = useAuth();
  const stats = [
    { label: 'Obras Ativas', value: '12', color: theme.colors.primary },
    { label: 'RDOs Pendentes', value: '3', color: theme.colors.accent },
    { label: 'Alertas', value: '5', color: theme.colors.error },
  ];

  const recentObras = [
    { id: '1', name: 'Residencial Bella Vista', progress: 0.65, status: 'Em andamento' },
    { id: '2', name: 'Edifício Horizonte', progress: 0.30, status: 'Terraplanagem' },
    { id: '3', name: 'Condomínio Solar', progress: 0.95, status: 'Acabamento' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Olá, Engenheiro</Text>
            <Text style={styles.date}>19 de Março de 2026</Text>
          </View>
          <TouchableOpacity style={styles.profileButton} onPress={signOut}>
             <LogOut color={theme.colors.error} size={24} />
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Minhas Obras</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ObrasList')}>
            <Text style={styles.seeAll}>Ver todas</Text>
          </TouchableOpacity>
        </View>
        {recentObras.map((obra) => (
          <TouchableOpacity key={obra.id} style={styles.obraCard}>
            <View style={styles.obraInfo}>
              <Text style={styles.obraName}>{obra.name}</Text>
              <Text style={styles.obraStatus}>{obra.status}</Text>
            </View>
            <View style={styles.progressContainer}>
              <View style={[styles.progressBar, { width: `${obra.progress * 100}%` }]} />
              <Text style={styles.progressText}>{Math.round(obra.progress * 100)}%</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.quickActions}>
           <TouchableOpacity style={styles.actionButton}>
              <FileText color="#fff" size={24} />
              <Text style={styles.actionText}>Novo RDO</Text>
           </TouchableOpacity>
           <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.secondary }]}>
              <HardHat color="#fff" size={24} />
              <Text style={styles.actionText}>Medição</Text>
           </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
         <TouchableOpacity style={styles.tabItem}>
            <LayoutDashboard color={theme.colors.primary} size={24} />
            <Text style={[styles.tabLabel, { color: theme.colors.primary }]}>Home</Text>
         </TouchableOpacity>
         <TouchableOpacity style={styles.tabItem}>
            <HardHat color={theme.colors.textLight} size={24} />
            <Text style={styles.tabLabel}>Obras</Text>
         </TouchableOpacity>
         <TouchableOpacity style={styles.tabItem}>
            <BarChart3 color={theme.colors.textLight} size={24} />
            <Text style={styles.tabLabel}>Indicadores</Text>
         </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.md,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    marginTop: theme.spacing.sm,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  date: {
    fontSize: 14,
    color: theme.colors.textLight,
  },
  profileButton: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  statCard: {
    backgroundColor: theme.colors.surface,
    flex: 1,
    marginHorizontal: 4,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.textLight,
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  seeAll: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  obraCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  obraInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  obraName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  obraStatus: {
    fontSize: 12,
    color: theme.colors.secondary,
    backgroundColor: '#eff6ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
    position: 'relative',
    // We'll need another View for the filled part
  },
  progressText: {
    fontSize: 12,
    color: theme.colors.textLight,
    width: 30,
  },
  quickActions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  actionButton: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: theme.colors.surface,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingBottom: 10,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 10,
    color: theme.colors.textLight,
    marginTop: 4,
  },
});
