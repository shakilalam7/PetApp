"use client"

import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Platform } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { useNavigation } from "@react-navigation/native"
import Slider from "@react-native-community/slider"

// Language options for multi-select
const languageOptions = [
  { id: "en", name: "English", selected: true },
  { id: "es", name: "Spanish", selected: false },
  { id: "fr", name: "French", selected: false },
  { id: "de", name: "German", selected: false },
  { id: "it", name: "Italian", selected: false },
  { id: "zh", name: "Chinese", selected: false },
  { id: "ja", name: "Japanese", selected: false },
  { id: "ko", name: "Korean", selected: false },
]

// Security policy options
const securityPolicies = [
  { id: "basic", name: "Basic" },
  { id: "standard", name: "Standard" },
  { id: "strict", name: "Strict" },
]

// Backup frequency options
const backupFrequencies = [
  { id: "daily", name: "Daily" },
  { id: "weekly", name: "Weekly" },
  { id: "monthly", name: "Monthly" },
]

export default function SettingsScreens() {
  const navigation = useNavigation()
  const { isDarkmode, toggleTheme } = useTheme()

  // Language state
  const [languages, setLanguages] = useState(languageOptions)
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)

  // Backup settings state
  const [autoBackupEnabled, setAutoBackupEnabled] = useState(true)
  const [backupFrequency, setBackupFrequency] = useState("weekly")
  const [showBackupFrequencyDropdown, setShowBackupFrequencyDropdown] = useState(false)

  // Security settings state
  const [securityPolicy, setSecurityPolicy] = useState("standard")
  const [showSecurityPolicyDropdown, setShowSecurityPolicyDropdown] = useState(false)
  const [biometricEnabled, setBiometricEnabled] = useState(true)

  // Performance settings state
  const [performanceThreshold, setPerformanceThreshold] = useState(75)
  const [batterySaverEnabled, setBatterySaverEnabled] = useState(false)
  const [dataSaverEnabled, setDataSaverEnabled] = useState(false)

  // Toggle language selection
  const toggleLanguage = (id) => {
    const updatedLanguages = languages.map((lang) => (lang.id === id ? { ...lang, selected: !lang.selected } : lang))
    setLanguages(updatedLanguages)
  }

  // Apply language settings
  const enableMultiLanguage = () => {
    const selectedLanguages = languages.filter((lang) => lang.selected)
    console.log("Applying languages:", selectedLanguages)
    // Implementation would connect to your language system
    setShowLanguageDropdown(false)
  }

  // Backup now function
  const backupNow = () => {
    console.log("Manual backup initiated")
    // Implementation would connect to your backup system
  }

  // Navigate to change password/PIN screen
  const navigateToChangePassword = () => {
    console.log("Navigate to change password/PIN")
    // Implementation would navigate to password change screen
  }

  return (
    <ScrollView
      style={[styles.container, isDarkmode && styles.darkContainer]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Advanced Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Language Selection Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Language Settings</Text>

        <TouchableOpacity
          style={[styles.dropdownHeader, isDarkmode && styles.darkDropdownHeader]}
          onPress={() => setShowLanguageDropdown(!showLanguageDropdown)}
        >
          <View style={styles.dropdownTitleContainer}>
            <Ionicons name="language" size={22} color={isDarkmode ? "white" : "black"} />
            <Text style={[styles.dropdownTitle, isDarkmode && styles.darkText]}>Language Options</Text>
          </View>
          <Ionicons
            name={showLanguageDropdown ? "chevron-up" : "chevron-down"}
            size={22}
            color={isDarkmode ? "white" : "black"}
          />
        </TouchableOpacity>

        {showLanguageDropdown && (
          <View style={[styles.dropdownContent, isDarkmode && styles.darkDropdownContent]}>
            {languages.map((lang) => (
              <TouchableOpacity key={lang.id} style={styles.languageOption} onPress={() => toggleLanguage(lang.id)}>
                <Text style={[styles.languageText, isDarkmode && styles.darkText]}>{lang.name}</Text>
                <View
                  style={[styles.checkbox, isDarkmode && styles.darkCheckbox, lang.selected && styles.checkboxSelected]}
                >
                  {lang.selected && <Ionicons name="checkmark" size={16} color="white" />}
                </View>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={[styles.applyButton, { marginTop: 15 }]} onPress={enableMultiLanguage}>
              <Text style={styles.applyButtonText}>Apply Language</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Backup Settings Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Backup Settings</Text>

        <View style={[styles.settingRow, isDarkmode && styles.darkSettingRow]}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="cloud-upload" size={22} color={isDarkmode ? "white" : "black"} />
            <Text style={[styles.settingLabel, isDarkmode && styles.darkText]}>Auto Backup</Text>
          </View>
          <Switch
            value={autoBackupEnabled}
            onValueChange={setAutoBackupEnabled}
            trackColor={{ false: "#767577", true: "#1E90FF" }}
            thumbColor={autoBackupEnabled ? "#fff" : "#f4f3f4"}
          />
        </View>

        {autoBackupEnabled && (
          <TouchableOpacity
            style={[styles.dropdownHeader, isDarkmode && styles.darkDropdownHeader]}
            onPress={() => setShowBackupFrequencyDropdown(!showBackupFrequencyDropdown)}
          >
            <View style={styles.dropdownTitleContainer}>
              <Ionicons name="time" size={22} color={isDarkmode ? "white" : "black"} />
              <Text style={[styles.dropdownTitle, isDarkmode && styles.darkText]}>
                Backup Frequency: {backupFrequencies.find((f) => f.id === backupFrequency)?.name}
              </Text>
            </View>
            <Ionicons
              name={showBackupFrequencyDropdown ? "chevron-up" : "chevron-down"}
              size={22}
              color={isDarkmode ? "white" : "black"}
            />
          </TouchableOpacity>
        )}

        {autoBackupEnabled && showBackupFrequencyDropdown && (
          <View style={[styles.dropdownContent, isDarkmode && styles.darkDropdownContent]}>
            {backupFrequencies.map((freq) => (
              <TouchableOpacity
                key={freq.id}
                style={[styles.dropdownItem, backupFrequency === freq.id && styles.selectedDropdownItem]}
                onPress={() => {
                  setBackupFrequency(freq.id)
                  setShowBackupFrequencyDropdown(false)
                }}
              >
                <Text
                  style={[
                    styles.dropdownItemText,
                    isDarkmode && styles.darkText,
                    backupFrequency === freq.id && styles.selectedDropdownItemText,
                  ]}
                >
                  {freq.name}
                </Text>
                {backupFrequency === freq.id && <Ionicons name="checkmark" size={18} color="#A855F7" />}
              </TouchableOpacity>
            ))}
          </View>
        )}

        <TouchableOpacity style={[styles.actionButton, isDarkmode && styles.darkActionButton]} onPress={backupNow}>
          <Ionicons name="save" size={18} color="white" />
          <Text style={styles.actionButtonText}>Backup Now</Text>
        </TouchableOpacity>
      </View>

      {/* Security Settings Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Security Settings</Text>

        <TouchableOpacity
          style={[styles.dropdownHeader, isDarkmode && styles.darkDropdownHeader]}
          onPress={() => setShowSecurityPolicyDropdown(!showSecurityPolicyDropdown)}
        >
          <View style={styles.dropdownTitleContainer}>
            <Ionicons name="shield" size={22} color={isDarkmode ? "white" : "black"} />
            <Text style={[styles.dropdownTitle, isDarkmode && styles.darkText]}>
              Security Policy: {securityPolicies.find((p) => p.id === securityPolicy)?.name}
            </Text>
          </View>
          <Ionicons
            name={showSecurityPolicyDropdown ? "chevron-up" : "chevron-down"}
            size={22}
            color={isDarkmode ? "white" : "black"}
          />
        </TouchableOpacity>

        {showSecurityPolicyDropdown && (
          <View style={[styles.dropdownContent, isDarkmode && styles.darkDropdownContent]}>
            {securityPolicies.map((policy) => (
              <TouchableOpacity
                key={policy.id}
                style={[styles.dropdownItem, securityPolicy === policy.id && styles.selectedDropdownItem]}
                onPress={() => {
                  setSecurityPolicy(policy.id)
                  setShowSecurityPolicyDropdown(false)
                }}
              >
                <Text
                  style={[
                    styles.dropdownItemText,
                    isDarkmode && styles.darkText,
                    securityPolicy === policy.id && styles.selectedDropdownItemText,
                  ]}
                >
                  {policy.name}
                </Text>
                {securityPolicy === policy.id && <Ionicons name="checkmark" size={18} color="#A855F7" />}
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={[styles.settingRow, isDarkmode && styles.darkSettingRow]}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="finger-print" size={22} color={isDarkmode ? "white" : "black"} />
            <Text style={[styles.settingLabel, isDarkmode && styles.darkText]}>Biometric Authentication</Text>
          </View>
          <Switch
            value={biometricEnabled}
            onValueChange={setBiometricEnabled}
            trackColor={{ false: "#767577", true: "#1E90FF" }}
            thumbColor={biometricEnabled ? "#fff" : "#f4f3f4"}
          />
        </View>

        <TouchableOpacity
          style={[styles.actionButton, isDarkmode && styles.darkActionButton]}
          onPress={navigateToChangePassword}
        >
          <Ionicons name="key" size={18} color="white" />
          <Text style={styles.actionButtonText}>Change Password/PIN</Text>
        </TouchableOpacity>
      </View>

      {/* Performance Controls Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Performance Controls</Text>

        <View style={[styles.sliderContainer, isDarkmode && styles.darkSettingRow]}>
          <View style={styles.sliderLabelContainer}>
            <Ionicons name="speedometer" size={22} color={isDarkmode ? "white" : "black"} />
            <Text style={[styles.settingLabel, isDarkmode && styles.darkText]}>
              Performance Threshold: {performanceThreshold}%
            </Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={100}
            step={1}
            value={performanceThreshold}
            onValueChange={setPerformanceThreshold}
            minimumTrackTintColor="#1E90FF"
            maximumTrackTintColor={isDarkmode ? "#555" : "#D9D9D9"}
            thumbTintColor="#1E90FF"
          />
        </View>

        <View style={[styles.settingRow, isDarkmode && styles.darkSettingRow]}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="battery-charging" size={22} color={isDarkmode ? "white" : "black"} />
            <Text style={[styles.settingLabel, isDarkmode && styles.darkText]}>Battery Saver Mode</Text>
          </View>
          <Switch
            value={batterySaverEnabled}
            onValueChange={setBatterySaverEnabled}
            trackColor={{ false: "#767577", true: "#1E90FF" }}
            thumbColor={batterySaverEnabled ? "#fff" : "#f4f3f4"}
          />
        </View>

        <View style={[styles.settingRow, isDarkmode && styles.darkSettingRow]}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="cellular" size={22} color={isDarkmode ? "white" : "black"} />
            <Text style={[styles.settingLabel, isDarkmode && styles.darkText]}>Data Saver Mode</Text>
          </View>
          <Switch
            value={dataSaverEnabled}
            onValueChange={setDataSaverEnabled}
            trackColor={{ false: "#767577", true: "#1E90FF" }}
            thumbColor={dataSaverEnabled ? "#fff" : "#f4f3f4"}
          />
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  darkContainer: {
    backgroundColor: "#121212",
  },
  contentContainer: {
    padding: 16,
    paddingTop: Platform.OS === "ios" ? 60 : 30,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  darkText: {
    color: "#fff",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#333",
  },
  dropdownHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  darkDropdownHeader: {
    backgroundColor: "#2A2A2A",
  },
  dropdownTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  dropdownTitle: {
    fontSize: 16,
    marginLeft: 10,
    color: "#333",
  },
  dropdownContent: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  darkDropdownContent: {
    backgroundColor: "#2A2A2A",
  },
  languageOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  languageText: {
    fontSize: 16,
    color: "#333",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#1E90FF",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  darkCheckbox: {
    backgroundColor: "#2A2A2A",
  },
  checkboxSelected: {
    backgroundColor: "#1E90FF",
  },
  applyButton: {
    backgroundColor: "#1E90FF",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  applyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  darkSettingRow: {
    backgroundColor: "#2A2A2A",
  },
  settingLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingLabel: {
    fontSize: 16,
    marginLeft: 10,
    color: "#333",
  },
  actionButton: {
    backgroundColor: "#1E90FF",
    borderRadius: 8,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  darkActionButton: {
    backgroundColor: "#7C3AED",
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  dropdownItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  selectedDropdownItem: {
    backgroundColor: "rgba(168, 85, 247, 0.1)",
  },
  dropdownItemText: {
    fontSize: 16,
    color: "#333",
  },
  selectedDropdownItemText: {
    color: "#1E90FF",
    fontWeight: "600",
  },
  sliderContainer: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sliderLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  slider: {
    width: "100%",
    height: 40,
  },
})
