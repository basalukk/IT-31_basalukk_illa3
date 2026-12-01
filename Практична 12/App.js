import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Pressable,
  Alert,
  ScrollView,
  StatusBar,
} from "react-native";

export default function App() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F7FC" />

      <View style={styles.hero}>
        <ImageBackground
          source={require("./assets/workspace.jpg")}
          style={styles.heroImage}
          imageStyle={styles.heroImageStyle}
        >
          <View style={styles.overlay}>
            <Text style={styles.heroLabel}>MY DIGITAL SPACE</Text>
            <Text style={styles.heroTitle}>Привіт!</Text>
            <Text style={styles.heroSubtitle}>Ласкаво прошу до мого застосунку</Text>
          </View>
        </ImageBackground>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>IB</Text>
        </View>

        <Text style={styles.name}>Басалик Ілля Павлович</Text>
        <Text style={styles.group}>STUDENT • IT-31</Text>

        <View style={styles.line} />

        <Text style={styles.sectionTitle}>Про мене</Text>
        <Text style={styles.description}>
          Привіт! Я Ілля, студент групи IT-31. Вивчаю програмування,
          цікавлюся технологіями, створенням застосунків та сучасним дизайном.
        </Text>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>💻</Text>
            <Text style={styles.infoText}>Programming</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>🎨</Text>
            <Text style={styles.infoText}>Design</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>🎮</Text>
            <Text style={styles.infoText}>Games</Text>
          </View>
        </View>
      </View>

      <Text style={styles.footerTitle}>Знайомство із застосунком</Text>

      <Pressable
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
        onPress={() =>
          Alert.alert("Вітаю!", "Ви відкрили мій перший мобільний застосунок!")
        }
      >
        <Text style={styles.primaryButtonText}>👋  Привітатися</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
        onPress={() =>
          Alert.alert(
            "Про застосунок",
            "Застосунок створений за допомогою React Native та Expo для практичної роботи №12."
          )
        }
      >
        <Text style={styles.secondaryButtonText}>ℹ  Про застосунок</Text>
      </Pressable>

      <Text style={styles.footer}>Created by Illia Basalukk • IT-31</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F3F7FC",
  },
  container: {
    padding: 20,
    paddingTop: 35,
    paddingBottom: 35,
  },
  hero: {
    height: 220,
    borderRadius: 25,
    overflow: "hidden",
    marginBottom: 20,
    elevation: 5,
  },
  heroImage: {
    flex: 1,
    justifyContent: "flex-end",
  },
  heroImageStyle: {
    borderRadius: 25,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 22,
    backgroundColor: "rgba(10, 35, 65, 0.38)",
  },
  heroLabel: {
    color: "#A5F3FC",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 3,
    marginBottom: 8,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "bold",
  },
  heroSubtitle: {
    color: "#E2E8F0",
    fontSize: 15,
    marginTop: 5,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    padding: 22,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#64748B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "#DBEAFE",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -5,
    marginBottom: 12,
  },
  avatarText: {
    color: "#2563EB",
    fontSize: 28,
    fontWeight: "bold",
  },
  name: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#172554",
    textAlign: "center",
  },
  group: {
    color: "#2563EB",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
    marginTop: 7,
  },
  line: {
    height: 1,
    backgroundColor: "#E2E8F0",
    width: "100%",
    marginVertical: 22,
  },
  sectionTitle: {
    alignSelf: "flex-start",
    fontSize: 20,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#64748B",
    textAlign: "left",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 22,
  },
  infoItem: {
    backgroundColor: "#EFF6FF",
    borderRadius: 15,
    paddingVertical: 13,
    paddingHorizontal: 10,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 4,
  },
  infoIcon: {
    fontSize: 23,
    marginBottom: 5,
  },
  infoText: {
    fontSize: 11,
    color: "#1E40AF",
    fontWeight: "600",
  },
  footerTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 25,
    marginBottom: 13,
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 12,
    elevation: 3,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#2563EB",
    fontSize: 16,
    fontWeight: "bold",
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  footer: {
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 25,
  },
});
