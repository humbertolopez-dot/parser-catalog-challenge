import { StackScreenProps } from '@react-navigation/stack';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { ProductRow } from '../components/ProductRow';
import { useCatalog } from '../hooks/useCatalog';
import { RootStackParamList } from '../App';

type Props = StackScreenProps<RootStackParamList, 'Catalog'>;

export function CatalogScreen({ navigation }: Props) {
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
      <FlatList
        data={displayProducts}
        keyExtractor={(_, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <ProductRow
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
          />
        )}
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
  row: {
    paddingHorizontal: 8,
  },
});
