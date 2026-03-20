import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/auth';
import { LoginScreen } from '../screens/LoginScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ObrasListScreen } from '../screens/ObrasListScreen';
import { ObraDetailScreen } from '../screens/ObraDetailScreen';
import { CreateObraScreen } from '../screens/CreateObraScreen';

const Stack = createNativeStackNavigator();

export function Navigation() {
  const { signed, loading } = useAuth();

  if (loading) {
    return null; // or Splash Screen
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!signed ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <>
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="ObrasList" component={ObrasListScreen} />
          <Stack.Screen name="ObraDetail" component={ObraDetailScreen} />
          <Stack.Screen name="CreateObra" component={CreateObraScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
