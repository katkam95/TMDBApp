import React from 'react';
import {
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  PixelRatio,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import SettingsScreen from '../screens/SettingsScreen';
import MovieDetails from '../screens/MovieDetails';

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

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="MovieDetails" component={MovieDetails} />
    </Stack.Navigator>
  );
}

export default function TabNavigator() {
  return (
   <Tab.Navigator
  screenOptions={({ route }) => ({
    headerShown: false,
    tabBarIcon: ({ focused }) => {
      let imageSource;

      if (route.name === 'Home') {
        imageSource = focused
          ? require('./../images/home-button.png')
          : require('./../images/home.png');
      } else if (route.name === 'FavoritesScreen') {
        imageSource = focused
          ? require('./../images/circleBlue.png')
          : require('./../images/heart.png');
      } else if (route.name === 'SettingsScreen') {
        imageSource = focused
          ? require('./../images/cogwheel.png')
          : require('./../images/settings.png');
      }

      return (
        <Image
          source={imageSource}
          style={{ width: wp('6%'), height: hp('6%') }}
          resizeMode="contain"
        />
      );
    },
  })}
  screenListeners={({ navigation, route }) => ({
    tabPress: e => {
      if (route.name === 'Home') {
        navigation.navigate('Home', { screen: 'HomeScreen' });
      }
    },
  })}
>
  <Tab.Screen
    name="Home"
    component={HomeStack}
    options={{ unmountOnBlur: true }}
  />
  <Tab.Screen name="FavoritesScreen" component={FavoritesScreen} />
  <Tab.Screen name="SettingsScreen" component={SettingsScreen} />
</Tab.Navigator>

  );
}
