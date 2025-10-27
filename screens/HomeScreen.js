import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  PixelRatio,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const wp = widthPercent => {
  const screenWidth = Dimensions.get('window').width;
  return PixelRatio.roundToNearestPixel(
    (screenWidth * parseFloat(widthPercent)) / 100,
  );
};

const hp = heightPercent => {
  const screenHeight = Dimensions.get('window').height;
  return PixelRatio.roundToNearestPixel(
    (screenHeight * parseFloat(heightPercent)) / 100,
  );
};

export default function HomeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('popular');
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, [filter]);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const fetchMovies = async () => {
    let url = filter === 'today'
      ? 'https://api.themoviedb.org/3/trending/movie/day?api_key=7fa27d675c66453e8dae85527619dc07'
      : 'https://api.themoviedb.org/3/trending/movie/week?api_key=7fa27d675c66453e8dae85527619dc07';

    setLoading(true);
    try {
      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results || []);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      const favs = stored ? JSON.parse(stored) : [];
      setFavorites(favs.map(f => f.id));
    } catch (err) {
      console.log('Error loading favorites', err);
    }
  };

  const toggleFavorite = async movie => {
    try {
      let updatedFavorites = [...favorites];
      const stored = await AsyncStorage.getItem('favorites');
      let favs = stored ? JSON.parse(stored) : [];

      if (favorites.includes(movie.id)) {
        updatedFavorites = updatedFavorites.filter(id => id !== movie.id);
        favs = favs.filter(f => f.id !== movie.id);
      } else {
        updatedFavorites.push(movie.id);
        favs.push(movie);
      }

      await AsyncStorage.setItem('favorites', JSON.stringify(favs));
      setFavorites(updatedFavorites);
    } catch (err) {
      console.log('Error updating favorites', err);
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <Text style={styles.mostPopular}>Most Popular</Text>

        <TouchableOpacity
          style={[styles.filterButton, filter === 'today' && styles.activeFilter]}
          onPress={() => setFilter('today')}
        >
          <Text style={[styles.filterText, filter === 'today' && styles.activeFilterText]}>
            Today
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, filter === 'week' && styles.activeFilter]}
          onPress={() => setFilter('week')}
        >
          <Text style={[styles.filterText, filter === 'week' && styles.activeFilterText]}>
            This Week
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={movies}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('MovieDetails', {
                movie: item,
                onFavoriteToggle: updatedId => {
                  setFavorites(prev => {
                    if (prev.includes(updatedId)) {
                      return prev.filter(id => id !== updatedId);
                    } else {
                      return [...prev, updatedId];
                    }
                  });
                },
              })
            }
          >
            <TouchableOpacity
              style={styles.favoriteIconContainer}
              onPress={() => toggleFavorite(item)}
            >
              <Image
                source={
                  favorites.includes(item.id)
                    ? require('./../images/redHeart.png')
                    : require('./../images/whiteHeart.png')
                }
                style={styles.favoriteIcon}
              />
            </TouchableOpacity>

            <Image
              source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
              style={styles.image}
            />
            <Text numberOfLines={1} style={styles.title}>
              {item.title}
            </Text>
            <View style={styles.rating}>
              <Image
                source={require('./../images/star.png')}
                style={styles.starIcon}
                resizeMode="contain"
              />
              <Text style={styles.ratingText}>
                {item.vote_average ? item.vote_average.toFixed(1) : 'N/A'}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: hp('7%'),
  },
  list: {
    padding: hp('1.5%'),
    marginTop: Platform.OS === 'ios' ? hp('2%') : hp('1%'),
  },
  card: {
    flex: 1,
    margin: wp('1%'),
    alignItems: 'center',
  },
  image: {
    width: wp('40%'),
    height: hp('30%'),
    borderRadius: wp('2%'),
  },
  title: {
    marginTop: hp('1%'),
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: hp('2%'),
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('0.5%'),
  },
  ratingText: {
    marginLeft: wp('1%'),
    fontSize: hp('1.5%'),
  },
  starIcon: {
    width: wp('4%'),
    height: wp('4%'),
    marginRight: wp('1%'),
  },
  mostPopular: {
    fontSize: hp('1.9%'),
    marginTop: hp('1%'),
    fontWeight: 'bold',
    marginRight: wp('5%'),
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: hp('1%'),
    marginBottom: hp('0.5%'),
    paddingHorizontal: wp('4%'),
  },
  filterButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: wp('2%'),
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('4%'),
    marginHorizontal: wp('1%'),
  },
  activeFilter: {
    backgroundColor: '#000',
  },
  filterText: {
    color: '#000',
    fontWeight: '500',
    fontSize: hp('1.7%'),
  },
  activeFilterText: {
    color: '#fff',
    fontSize: hp('1.7%'),
  },
  favoriteIconContainer: {
    position: 'absolute',
    top: hp('1%'),
    right: wp('2%'),
    zIndex: 10,
    width: wp('10%'),
    height: wp('10%'),
    borderRadius: wp('5%'),
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    width: wp('6%'),
    height: wp('6%'),
    resizeMode: 'contain',
  },
});
