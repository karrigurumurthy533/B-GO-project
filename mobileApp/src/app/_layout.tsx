import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AgentRegistrationModal } from '@/components/bgo/AgentRegistrationModal';
import { AppMenuDrawer, ToastOverlay } from '@/components/bgo/SharedUI';
import { AppProvider } from '@/context/AppContext';
import { PartnerProvider } from '@/context/PartnerContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <PartnerProvider>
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
            <Stack.Screen name="partner/welcome" />
            <Stack.Screen name="partner/signup-phone" />
            <Stack.Screen name="partner/otp" />
            <Stack.Screen name="partner/register-overview" />
            <Stack.Screen name="partner/register-personal" />
            <Stack.Screen name="partner/register-docs" />
            <Stack.Screen name="partner/register-vehicle" />
            <Stack.Screen name="partner/register-bank" />
            <Stack.Screen name="partner/verifying" />
            <Stack.Screen name="partner/register-success" />
            <Stack.Screen name="partner/login" />
            <Stack.Screen name="partner/dashboard" />
            <Stack.Screen name="partner/order-request" />
            <Stack.Screen name="partner/order-details" />
            <Stack.Screen name="partner/pickup-qr" />
            <Stack.Screen name="partner/order-items" />
            <Stack.Screen name="partner/navigate-customer" />
            <Stack.Screen name="partner/collect-payment" />
            <Stack.Screen name="partner/delivered" />
            <Stack.Screen name="partner/earnings" />
            <Stack.Screen name="partner/orders" />
            <Stack.Screen name="partner/profile" />
          </Stack>
          <AgentRegistrationModal />
          <AppMenuDrawer />
          <ToastOverlay />
        </View>
        </PartnerProvider>
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
