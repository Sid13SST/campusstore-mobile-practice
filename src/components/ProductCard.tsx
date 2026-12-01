import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  // Text fallback if the remote image cannot load.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View
          style={[styles.image, styles.fallback]}
          accessible
          accessibilityRole="image"
          accessibilityLabel={`${product.name} image unavailable`}
        >
          <Text style={styles.fallbackText} numberOfLines={2}>
            {product.name}
          </Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={`${product.name} image`}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity} numberOfLines={1}>
          {product.quantity}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E3E8EF',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#E3E8EF',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: '#C9D6E8',
  },
  fallbackText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A5F',
    textAlign: 'center',
  },
  body: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    minHeight: 38,
  },
  quantity: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E3A5F',
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: '#0F766E',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    backgroundColor: '#ECFDF5',
  },
  addButtonPressed: {
    backgroundColor: '#CCFBF1',
  },
  addText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F766E',
  },
});
