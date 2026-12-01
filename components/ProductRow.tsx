import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Product } from '../types/product';

type Props = {
  product: Product;
  onPress: () => void;
};

export function ProductRow({ product, onPress }: Props) {
  const formattedPrice = typeof product.price === 'number'
    ? '£' + product.price.toFixed(2)
    : '£' + parseFloat(product.price).toFixed(2);

  const categoryLabel = product.category
    ? product.category.toString().toUpperCase()
    : 'UNCATEGORISED';

  const isLowStock = product.stock !== undefined && product.stock < 30;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image source={{ uri: product.imageUrl }} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.category}>{categoryLabel}</Text>
        <Text style={styles.price}>{formattedPrice}</Text>
        {isLowStock && (
          <Text style={styles.lowStock}>Low stock</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
    margin: 6,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  info: {
    padding: 10,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  category: {
    fontSize: 10,
    color: '#00539f',
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#c8102e',
  },
  lowStock: {
    fontSize: 10,
    color: '#e65c00',
    marginTop: 4,
    fontWeight: '600',
  },
});
