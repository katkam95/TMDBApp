import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  PixelRatio,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const wp = widthPercent => {
  const screenWidth = Dimensions.get('window').width;
  return PixelRatio.roundToNearestPixel((screenWidth * parseFloat(widthPercent)) / 100);
};

const hp = heightPercent => {
  const screenHeight = Dimensions.get('window').height;
  return PixelRatio.roundToNearestPixel((screenHeight * parseFloat(heightPercent)) / 100);
};

export default function MovieDetails({ route }) {
  const { movie, onFavoriteToggle } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    checkIfFavorite();
  }, []);

  const checkIfFavorite = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      const favorites = stored ? JSON.parse(stored) : [];
      setIsFavorite(favorites.some(fav => fav.id === movie.id));
    } catch (err) {
      console.log('Error reading favorites', err);
    }
  };

  const toggleFavorite = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      let favorites = stored ? JSON.parse(stored) : [];

      if (isFavorite) {
        favorites = favorites.filter(fav => fav.id !== movie.id);
      } else {
        favorites.push(movie);
      }

      await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
      setIsFavorite(!isFavorite);

      if (onFavoriteToggle) onFavoriteToggle(movie.id);
    } catch (err) {
      console.log('Error updating favorites', err);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={toggleFavorite} style={{ alignSelf: 'flex-end' }}>
        <Image
          source={
            isFavorite
              ? require('./../images/redHeart.png')
              : require('./../images/heart.png')
          }
          style={{ width: hp('4%'), height: hp('4%') }}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.overview}>{movie.overview}</Text>
      <Text style={styles.info}>Release Date: {movie.release_date}</Text>
      <Text style={styles.info}>Rating: {movie.vote_average}/10</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: wp('5%'),
    marginTop: hp('5%'),
  },
  image: {
    width: wp('90%'),
    height: hp('40%'),
    alignSelf: 'center',
    borderRadius: hp('1%'),
    marginBottom: hp('2%'),
  },
  title: {
    fontSize: hp('2.3%'),
    fontWeight: 'bold',
    marginBottom: hp('1%'),
  },
  overview: {
    fontSize: hp('1.9%'),
    marginTop: hp('1%'),
  },
  info: {
    fontSize: hp('1.9%'),
    marginTop: hp('1%'),
  },
});

