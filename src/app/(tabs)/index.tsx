import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header: app identity */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoText}>CS</Text>
            </View>
            <View style={styles.headerTextBlock}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>Delivering to</Text>
            <Text style={styles.locationValue}>Hostel Block C, North Campus</Text>
          </View>
        </View>

        {/* Search area (uncontrolled in A1) */}
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#6B7280"
            accessibilityLabel="Search campus essentials"
          />
        </View>

        {/* Category section intro */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionText}>
            Everything a student needs between lectures, labs and late-night study
            sessions: stationery, snacks, study gear, bottles and room essentials.
          </Text>
          <Text style={styles.sectionText}>
            Category cards are coming in the next update.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1E3A5F',
  },
  content: {
    flexGrow: 1,
    backgroundColor: '#F4F6FA',
    paddingBottom: 32,
  },
  header: {
    backgroundColor: '#1E3A5F',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5B700',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logoText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E3A5F',
  },
  headerTextBlock: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 14,
    color: '#C9D6E8',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  locationLabel: {
    fontSize: 13,
    color: '#C9D6E8',
    marginRight: 6,
  },
  locationValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F5B700',
  },
  searchBox: {
    marginHorizontal: 20,
    marginTop: -20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D6DCE5',
    paddingHorizontal: 14,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  searchInput: {
    fontSize: 16,
    paddingVertical: 12,
    color: '#111827',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E3A5F',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
    marginBottom: 8,
  },
});
