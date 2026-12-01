import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';

export default function CategoryScreen() {
  const router = useRouter();

  // Read the [id] part of the URL, e.g. /category/snacks -> id = 'snacks'.
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns ONE matching category, or undefined if the id is unknown.
  const category = categories.find((item) => item.id === id);

  // filter returns EVERY product whose categoryId matches (can be an empty array).
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // Placeholder only: there is no real cart in this project.
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} (₹${product.price}) can be added once the cart is ready.`);
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      {/* Header title: category name, or a fallback when it is not found */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.meta}>
            {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} available
          </Text>

          {categoryProducts.length > 0 ? (
            <View style={styles.grid}>
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={handleAdd} />
              ))}
            </View>
          ) : (
            <View style={styles.placeholderBox}>
              <Text style={styles.placeholderTitle}>No products yet</Text>
              <Text style={styles.placeholderText}>
                {category.name} is being restocked. Please check again soon.
              </Text>
            </View>
          )}
        </ScrollView>
      ) : (
        <View style={styles.centered}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            No category matches the ID "{id ?? ''}". It may have been removed or the link is wrong.
          </Text>
          <Pressable
            style={styles.button}
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel="Go back to Home"
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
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
  meta: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  placeholderBox: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E8EF',
  },
  placeholderTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E3A5F',
    marginBottom: 6,
  },
  placeholderText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#BE123C',
    marginBottom: 8,
  },
  notFoundText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#1E3A5F',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
