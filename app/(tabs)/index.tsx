import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { ProductRow } from '../../components/ProductRow';
import { useCatalog } from '../../hooks/useCatalog';

export default function CatalogScreen() {
  const { state } = useCatalog();

  const displayProducts = state.products
    .map((p: any) => ({ ...p, name: p.name.toUpperCase() }))
    .sort((a: any, b: any) => a.price - b.price);

  if (state.loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#00539f" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Our Products</Text>
      <FlatList
        data={displayProducts}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => <ProductRow product={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#00539f',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
  },
});
