import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>A quick guide to your campus essentials store.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Browse by category</Text>
          <Text style={styles.cardBody}>
            Pick a category on the Home tab to see what is available for your semester.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Campus pickup</Text>
          <Text style={styles.cardBody}>
            Items are collected from the student store near the main library.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Store hours</Text>
          <Text style={styles.cardBody}>
            Open 8 AM to 10 PM on weekdays, and 10 AM to 6 PM on weekends.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E3A5F',
  },
  subtitle: {
    fontSize: 15,
    color: '#4B5563',
    marginTop: 4,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F5B700',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E3A5F',
    marginBottom: 4,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
  },
});
