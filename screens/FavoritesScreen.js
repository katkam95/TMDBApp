import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  PixelRatio,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const wp = percent => {
  const screenWidth = Dimensions.get('window').width;
  return PixelRatio.roundToNearestPixel(
    (screenWidth * parseFloat(percent)) / 100,
  );
};
const hp = percent => {
  const screenHeight = Dimensions.get('window').height;
  return PixelRatio.roundToNearestPixel(
    (screenHeight * parseFloat(percent)) / 100,
  );
};

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      const parsed = stored ? JSON.parse(stored) : [];
      setFavorites(parsed);
    } catch (err) {
      console.log('Error loading favorites', err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, []),
  );

  const removeFavorite = async movieId => {
    try {
      const updated = favorites.filter(fav => fav.id !== movieId);
      setFavorites(updated);
      await AsyncStorage.setItem('favorites', JSON.stringify(updated));
    } catch (err) {
      console.log('Error removing favorite', err);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w200${item.poster_path}` }}
        style={styles.image}
      />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => removeFavorite(item.id)}
        >
          <Text style={styles.removeText}>Remove from favorites</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {favorites.length === 0 ? (
        <Text
          style={{
            textAlign: 'center',
            alignSelf: 'center',
            fontSize: hp('2.5%'),
            fontWeight: 'bold'
          }}
        >
          No favorites yet
        </Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: hp('10%') }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Platform.OS == 'ios' ? hp('6%') : hp('4%'),
    padding: wp('5%'),
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  header: {
    fontSize: hp('2.5%'),
    fontWeight: 'bold',
    marginBottom: hp('2%'),
  },
  card: {
    flexDirection: 'row',
    marginBottom: hp('2%'),
    alignItems: 'center',
  },
  image: {
    width: wp('20%'),
    height: hp('12%'),
    borderRadius: 6,
  },
  infoContainer: {
    flex: 1,
    marginLeft: wp('4%'),
  },
  title: {
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
  removeBtn: {
    marginTop: hp('1%'),
    backgroundColor: '#ff4d4d',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('3%'),
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  removeText: {
    color: '#fff',
    fontSize: hp('1.7%'),
  },
});
