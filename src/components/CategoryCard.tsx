import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Category } from '../data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  // If the remote image fails (for example, no network), show a text fallback instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}
    >
      {imageFailed ? (
        <View
          style={[styles.image, styles.fallback]}
          accessible
          accessibilityRole="image"
          accessibilityLabel={`${category.name} image unavailable`}
        >
          <Text style={styles.fallbackLetter}>{category.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={`${category.name} category image`}
          onError={() => setImageFailed(true)}
        />
      )}
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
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
  cardPressed: {
    opacity: 0.75,
  },
  image: {
    width: '100%',
    height: 96,
    backgroundColor: '#E3E8EF',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C9D6E8',
  },
  fallbackLetter: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E3A5F',
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E3A5F',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
});
