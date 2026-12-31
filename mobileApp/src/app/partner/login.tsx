import { Redirect } from 'expo-router';
import React from 'react';

/** Unified single login flow across all B-GO roles */
export default function PartnerLoginRedirect() {
  return <Redirect href="/login" />;
}
