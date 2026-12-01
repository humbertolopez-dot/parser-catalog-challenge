import { router } from "expo-router";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { ProductRow } from "../components/ProductRow";
import { useCatalog } from "../hooks/useCatalog";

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

  if (displayProducts.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>No products available.</Text>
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
          <View style={styles.cell}>
            <ProductRow
              product={item}
              onPress={() => router.push(`/${item.id}`)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    paddingHorizontal: 8,
  },
  cell: {
    flex: 1,
    maxWidth: "50%",
  },
  emptyText: {
    fontSize: 15,
    color: "#888",
  },
});
