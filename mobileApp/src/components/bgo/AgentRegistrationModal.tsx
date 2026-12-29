import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BankIcon,
  CheckIcon,
  ChevronLeftIcon,
  DocIcon,
  UserBadgeIcon,
} from '@/components/bgo/Icons';
import { PrimaryButton } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { BgoImages, VEHICLE_TYPES } from '@/data/bgo';
import { Colors, Radii } from '@/theme/bgo';

function Stepper({ currentStep }: { currentStep: number }) {
  return (
    <View style={styles.stepper}>
      {[1, 2, 3, 4, 5].map((num, idx) => {
        const active = num <= currentStep;
        return (
          <React.Fragment key={num}>
            <View style={[styles.stepCircle, active && styles.stepCircleActive]}>
              <Text style={[styles.stepNum, active && styles.stepNumActive]}>{num}</Text>
            </View>
            {idx < 4 ? (
              <View style={[styles.stepLine, num < currentStep && styles.stepLineActive]} />
            ) : null}
          </React.Fragment>
        );
      })}
    </View>
  );
}

export function AgentRegistrationModal() {
  const {
    agentModalOpen,
    setAgentModalOpen,
    agentDraft,
    updateAgentDraft,
    showToast,
    setPhone,
  } = useApp();
  const [step, setStep] = useState(0);
  const insets = useSafeAreaInsets();

  const closeAndReset = () => {
    setAgentModalOpen(false);
    setStep(0);
  };

  const handleBack = () => {
    if (step === 0) {
      closeAndReset();
    } else {
      setStep((s) => s - 1);
    }
  };

  const handleStart = () => {
    const digits = agentDraft.mobile.replace(/\D/g, '');
    if (digits.length !== 10) {
      showToast('Please enter a valid 10-digit mobile number');
      return;
    }
    setPhone(digits);
    setStep(1);
  };

  const handlePersonalNext = () => {
    if (!agentDraft.fullName.trim() || !agentDraft.dob.trim()) {
      showToast('Please fill in required personal details');
      return;
    }
    setStep(2);
  };

  const handleVehicleNext = () => {
    if (!agentDraft.vehicleType || !agentDraft.vehicleNumber.trim()) {
      showToast('Please select vehicle type and enter vehicle number');
      return;
    }
    setStep(3);
  };

  const handleBankNext = () => {
    if (
      !agentDraft.accountHolder.trim() ||
      !agentDraft.accountNumber.trim() ||
      !agentDraft.ifsc.trim()
    ) {
      showToast('Please fill in all required bank details');
      return;
    }
    setStep(5);
  };

  const handlePickDocs = () => {
    const mockDocs = ['Aadhaar_Card.pdf', 'Driving_License.jpg', 'Vehicle_RC.pdf'];
    updateAgentDraft({ documents: mockDocs });
    showToast('3 documents attached (demo)');
  };

  const handleComplete = () => {
    closeAndReset();
    router.replace('/home');
    showToast('Delivery agent registration submitted (demo)');
  };

  return (
    <Modal visible={agentModalOpen} animationType="slide" onRequestClose={handleBack}>
      <LinearGradient colors={[Colors.white, Colors.canvasGreen]} style={styles.root}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flex}>
          <ScrollView
            contentContainerStyle={[
              styles.content,
              {
                paddingTop: Math.max(insets.top, 12) + 8,
                paddingBottom: Math.max(insets.bottom, 16) + 20,
              },
            ]}
            keyboardShouldPersistTaps="handled">
            {step > 0 && step < 5 ? (
              <Pressable onPress={handleBack} style={styles.inlineBack} hitSlop={8}>
                <ChevronLeftIcon size={20} color={Colors.deep} />
              </Pressable>
            ) : null}

            {step === 0 ? (
              <View style={styles.stepBlock}>
                <View style={styles.brandRow}>
                  <Image source={BgoImages.logo} style={styles.logo} resizeMode="contain" />
                  <Text style={styles.brandText}>Delivery Agent</Text>
                </View>

                <View style={styles.heroCard}>
                  <Image source={BgoImages.trackScooty} style={styles.heroImg} resizeMode="contain" />
                </View>

                <Text style={styles.title}>Welcome!</Text>
                <Text style={styles.subtitle}>
                  Join the B-GO delivery team. Complete these five quick steps to get started.
                </Text>

                <Text style={styles.label}>Mobile Number</Text>
                <TextInput
                  value={agentDraft.mobile}
                  onChangeText={(t) => updateAgentDraft({ mobile: t.replace(/\D/g, '').slice(0, 10) })}
                  placeholder="Enter mobile number"
                  placeholderTextColor={Colors.mutedLight}
                  keyboardType="phone-pad"
                  maxLength={10}
                  style={styles.input}
                />

                <PrimaryButton label="Start Registration" onPress={handleStart} style={styles.cta} />
                <Pressable onPress={closeAndReset} style={styles.textBtn}>
                  <Text style={styles.textBtnLabel}>Back</Text>
                </Pressable>
              </View>
            ) : null}

            {step === 1 ? (
              <View style={styles.stepBlock}>
                <Text style={styles.title}>Personal Details</Text>
                <Text style={styles.subtitle}>Tell us a little about yourself.</Text>
                <Stepper currentStep={2} />

                <LinearGradient colors={[Colors.tintGreen, Colors.tintGreenLight]} style={styles.iconBox}>
                  <UserBadgeIcon size={44} />
                </LinearGradient>

                <Text style={styles.label}>Full Name *</Text>
                <TextInput
                  value={agentDraft.fullName}
                  onChangeText={(fullName) => updateAgentDraft({ fullName })}
                  placeholder="Enter your name"
                  placeholderTextColor={Colors.mutedLight}
                  style={styles.input}
                />

                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  value={agentDraft.email}
                  onChangeText={(email) => updateAgentDraft({ email })}
                  placeholder="Enter your email (optional)"
                  placeholderTextColor={Colors.mutedLight}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                />

                <Text style={styles.label}>Date of Birth *</Text>
                <TextInput
                  value={agentDraft.dob}
                  onChangeText={(dob) => updateAgentDraft({ dob })}
                  placeholder="dd/mm/yyyy"
                  placeholderTextColor={Colors.mutedLight}
                  style={styles.input}
                />

                <PrimaryButton label="Next" onPress={handlePersonalNext} style={styles.cta} />
              </View>
            ) : null}

            {step === 2 ? (
              <View style={styles.stepBlock}>
                <Text style={styles.title}>Vehicle Details</Text>
                <Text style={styles.subtitle}>Add the vehicle you’ll use for deliveries.</Text>
                <Stepper currentStep={3} />

                <LinearGradient
                  colors={[Colors.tintGreen, Colors.tintGreenLight]}
                  style={styles.illustrationBox}>
                  <Image source={BgoImages.trackScooty} style={styles.smallHeroImg} resizeMode="contain" />
                </LinearGradient>

                <Text style={styles.label}>Vehicle Type *</Text>
                <View style={styles.chipRow}>
                  {VEHICLE_TYPES.map((vt) => {
                    const active = agentDraft.vehicleType === vt;
                    return (
                      <Pressable
                        key={vt}
                        onPress={() => updateAgentDraft({ vehicleType: vt })}
                        style={[styles.chip, active && styles.chipActive]}>
                        <Text style={[styles.chipText, active && styles.chipTextActive]}>{vt}</Text>
                      </Pressable>
                    );
                  })}
                </View>

                <Text style={styles.label}>Vehicle Number *</Text>
                <TextInput
                  value={agentDraft.vehicleNumber}
                  onChangeText={(vehicleNumber) => updateAgentDraft({ vehicleNumber: vehicleNumber.toUpperCase() })}
                  placeholder="Enter Vehicle Number"
                  placeholderTextColor={Colors.mutedLight}
                  autoCapitalize="characters"
                  style={styles.input}
                />

                <PrimaryButton label="Next" onPress={handleVehicleNext} style={styles.cta} />
              </View>
            ) : null}

            {step === 3 ? (
              <View style={styles.stepBlock}>
                <Text style={styles.title}>Documents</Text>
                <Text style={styles.subtitle}>Keep your required documents ready for verification.</Text>
                <Stepper currentStep={4} />

                <LinearGradient colors={[Colors.tintGreen, Colors.tintGreenLight]} style={styles.iconBox}>
                  <DocIcon size={36} color={Colors.green} />
                </LinearGradient>

                <View style={styles.docBox}>
                  <Text style={styles.docHeading}>Required documents</Text>
                  {[
                    'Government ID (Aadhaar / PAN)',
                    'Driving License',
                    'Vehicle RC',
                  ].map((item) => (
                    <View key={item} style={styles.docRow}>
                      <CheckIcon size={16} color={Colors.green} strokeWidth={2.5} />
                      <Text style={styles.docItem}>{item}</Text>
                    </View>
                  ))}
                </View>

                <Pressable onPress={handlePickDocs} style={styles.uploadBtn}>
                  <Text style={styles.uploadBtnText}>
                    {agentDraft.documents.length > 0
                      ? `${agentDraft.documents.length} documents selected`
                      : 'Choose documents'}
                  </Text>
                </Pressable>

                <PrimaryButton
                  label="Upload & Continue"
                  onPress={() => setStep(4)}
                  style={styles.cta}
                />
              </View>
            ) : null}

            {step === 4 ? (
              <View style={styles.stepBlock}>
                <Text style={styles.title}>Bank Details</Text>
                <Text style={styles.subtitle}>Add your payout account for weekly earnings.</Text>
                <Stepper currentStep={5} />

                <LinearGradient colors={[Colors.tintGreen, Colors.tintGreenLight]} style={styles.iconBox}>
                  <BankIcon size={44} />
                </LinearGradient>

                <Text style={styles.label}>Account Holder Name *</Text>
                <TextInput
                  value={agentDraft.accountHolder}
                  onChangeText={(accountHolder) => updateAgentDraft({ accountHolder })}
                  placeholder="Enter account holder name"
                  placeholderTextColor={Colors.mutedLight}
                  style={styles.input}
                />

                <Text style={styles.label}>Account Number *</Text>
                <TextInput
                  value={agentDraft.accountNumber}
                  onChangeText={(accountNumber) =>
                    updateAgentDraft({ accountNumber: accountNumber.replace(/\D/g, '') })
                  }
                  placeholder="Enter account number"
                  placeholderTextColor={Colors.mutedLight}
                  keyboardType="number-pad"
                  style={styles.input}
                />

                <Text style={styles.label}>IFSC Code *</Text>
                <TextInput
                  value={agentDraft.ifsc}
                  onChangeText={(ifsc) => updateAgentDraft({ ifsc: ifsc.toUpperCase() })}
                  placeholder="Enter IFSC code"
                  placeholderTextColor={Colors.mutedLight}
                  autoCapitalize="characters"
                  style={styles.input}
                />

                <PrimaryButton label="Next" onPress={handleBankNext} style={styles.cta} />
              </View>
            ) : null}

            {step === 5 ? (
              <View style={styles.successBlock}>
                <View style={styles.successCircle}>
                  <CheckIcon size={34} color={Colors.white} strokeWidth={3} />
                </View>
                <Text style={styles.successTitle}>Registration Completed!</Text>
                <Text style={styles.successCopy}>
                  You’re all set. Your delivery agent registration has been submitted.
                </Text>
                <PrimaryButton
                  label="Start Delivering"
                  onPress={handleComplete}
                  style={styles.successCta}
                />
              </View>
            ) : null}
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 20,
    flexGrow: 1,
  },
  inlineBack: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    marginLeft: -6,
  },
  stepBlock: {
    gap: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  brandText: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.ink,
  },
  heroCard: {
    height: 185,
    borderRadius: 18,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  heroImg: {
    width: '92%',
    height: 165,
  },
  illustrationBox: {
    height: 112,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
  smallHeroImg: {
    width: 140,
    height: 98,
  },
  iconBox: {
    height: 90,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13.5,
    color: Colors.muted,
    lineHeight: 19,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.pendingStep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    backgroundColor: Colors.green,
  },
  stepNum: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.pendingStepText,
  },
  stepNumActive: {
    color: Colors.white,
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.pendingStep,
  },
  stepLineActive: {
    backgroundColor: Colors.green,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.inkSoft,
    marginTop: 6,
  },
  input: {
    height: 48,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    fontSize: 14.5,
    color: Colors.ink,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    flex: 1,
    height: 42,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    borderColor: Colors.green,
    backgroundColor: Colors.tintGreenSelected,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.inkSoft,
  },
  chipTextActive: {
    color: Colors.greenDark,
  },
  docBox: {
    backgroundColor: Colors.tintGreenSelected,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderSelected,
    padding: 14,
    gap: 8,
  },
  docHeading: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
    marginBottom: 2,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  docItem: {
    fontSize: 13.5,
    color: Colors.textBody,
    fontWeight: '600',
  },
  uploadBtn: {
    height: 48,
    borderRadius: Radii.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.green,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  uploadBtnText: {
    color: Colors.green,
    fontSize: 14,
    fontWeight: '700',
  },
  cta: {
    marginTop: 14,
  },
  textBtn: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  textBtnLabel: {
    color: Colors.muted,
    fontSize: 14,
    fontWeight: '700',
  },
  successBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    gap: 14,
  },
  successCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: Colors.greenEnd,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.ink,
    textAlign: 'center',
  },
  successCopy: {
    fontSize: 14,
    color: Colors.muted,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 280,
  },
  successCta: {
    width: '100%',
    marginTop: 12,
  },
});
