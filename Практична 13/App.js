import React, { useState, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet, ScrollView,
  Alert, Image, useWindowDimensions, useColorScheme,
} from 'react-native';

function Counter({ isDark }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Значення лічильника:', count);
  }, [count]);

  const counterColor = count === 0 ? '#888888' : count <= 10 ? '#16A34A' : '#DC2626';

  return (
    <View style={[styles.card, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' }]}>
      <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>Лічильник</Text>
      <Text style={[styles.counter, { color: counterColor }]}>{count}</Text>
      <View style={styles.buttons}>
        <Pressable style={({ pressed }) => [styles.button, styles.greenButton, pressed && styles.buttonPressed]} onPress={() => setCount(p => p + 1)}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.button, styles.redButton, pressed && styles.buttonPressed]} onPress={() => setCount(p => Math.max(0, p - 1))}>
          <Text style={styles.buttonText}>−</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.button, styles.grayButton, pressed && styles.buttonPressed]} onPress={() => setCount(0)}>
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Timer({ isDark }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds(p => p + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <View style={[styles.card, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' }]}>
      <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>Таймер</Text>
      <Text style={[styles.counter, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>{seconds} сек.</Text>
      <Pressable style={({ pressed }) => [styles.button, styles.blueButton, pressed && styles.buttonPressed]} onPress={() => setSeconds(0)}>
        <Text style={styles.buttonText}>Скинути таймер</Text>
      </Pressable>
    </View>
  );
}

function ProductCard({ title, price, image, isDark }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Pressable
      style={[styles.productCard, { backgroundColor: isDark ? '#334155' : '#FFFFFF' }]}
      onLongPress={() => Alert.alert(title, `Товар: ${title}\nЦіна: ${price} грн`)}
      delayLongPress={500}
    >
      <Image source={image} style={styles.productImage} resizeMode="contain" />
      <Text style={[styles.productTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>{title}</Text>
      <Text style={[styles.price, { color: isDark ? '#CBD5E1' : '#475569' }]}>{price} грн</Text>
      <Pressable
        style={({ pressed }) => [
          styles.favoriteButton,
          { backgroundColor: isFavorite ? '#DB2777' : '#64748B' },
          pressed && styles.buttonPressed,
        ]}
        onPress={() => setIsFavorite(p => !p)}
      >
        <Text style={styles.buttonText}>{isFavorite ? '♥ В обраному' : '♡ До обраного'}</Text>
      </Pressable>
    </Pressable>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const isWideScreen = width >= 600;

  const products = [
    { id: 1, title: 'Навушники', price: 1500, image: require('./assets/products/headphones.jpg') },
    { id: 2, title: 'Смартгодинник', price: 2300, image: require('./assets/products/watch.jpg') },
    { id: 3, title: 'Колонка', price: 950, image: require('./assets/products/speaker.jpg') },
  ];

  return (
    <ScrollView style={{ backgroundColor: isDark ? '#0F172A' : '#F1F5F9' }} contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>Мій застосунок</Text>
      <Counter isDark={isDark} />
      <Timer isDark={isDark} />
      <View style={[styles.card, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' }]}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>Наші товари</Text>
        <View style={styles.products}>
          {products.map(product => (
            <View key={product.id} style={{ width: isWideScreen ? '48%' : '100%' }}>
              <ProductCard {...product} isDark={isDark} />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, paddingBottom: 40, gap: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 35 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#CBD5E1', gap: 15 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#1E293B', textAlign: 'center' },
  counter: { fontSize: 42, fontWeight: 'bold', textAlign: 'center' },
  buttons: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
  button: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, alignItems: 'center' },
  greenButton: { backgroundColor: '#16A34A' },
  redButton: { backgroundColor: '#DC2626' },
  grayButton: { backgroundColor: '#64748B' },
  blueButton: { backgroundColor: '#2563EB' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  buttonPressed: { opacity: 0.5 },
  products: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  productCard: {
    padding: 15, borderRadius: 14, borderWidth: 1, borderColor: '#CBD5E1',
    alignItems: 'center', gap: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15, shadowRadius: 8, elevation: 4,
  },
  productImage: { width: 150, height: 130 },
  productTitle: { fontSize: 19, fontWeight: 'bold', textAlign: 'center' },
  price: { fontSize: 17, fontWeight: '600' },
  favoriteButton: { padding: 12, borderRadius: 10, width: '100%', alignItems: 'center' },
});
