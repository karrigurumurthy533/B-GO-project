import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AgentRegistrationModal } from '@/components/bgo/AgentRegistrationModal';
import { AppMenuDrawer, ToastOverlay } from '@/components/bgo/SharedUI';
import { AppProvider } from '@/context/AppContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <View style={styles.root}>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'fade',
              contentStyle: { backgroundColor: '#ffffff' },
            }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="choose-service" />
            <Stack.Screen name="login" />
            <Stack.Screen name="otp" />
            <Stack.Screen name="home" />
            <Stack.Screen name="categories" />
            <Stack.Screen name="products" />
            <Stack.Screen name="product-detail" />
            <Stack.Screen name="cart" />
            <Stack.Screen name="checkout" />
            <Stack.Screen name="confirm-order" />
            <Stack.Screen name="tracking" />
            <Stack.Screen name="orders" />
            <Stack.Screen name="order-details" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="edit-profile" />
            <Stack.Screen name="help" />
            <Stack.Screen name="notifications" />
          </Stack>
          <AgentRegistrationModal />
          <AppMenuDrawer />
          <ToastOverlay />
        </View>
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
