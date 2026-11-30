import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Product } from '../types/product';

type Props = {
  product: Product;
};

export function ProductRow({ product }: Props) {
  const router = useRouter();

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
      onPress={() => router.push(`/product/${product.id}`)}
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
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  category: {
    fontSize: 11,
    color: '#00539f',
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  price: {
    fontSize: 17,
    fontWeight: '700',
    color: '#c8102e',
  },
  lowStock: {
    fontSize: 11,
    color: '#e65c00',
    marginTop: 4,
    fontWeight: '600',
  },
});
