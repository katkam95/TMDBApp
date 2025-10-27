import React from 'react';
import { View, Text, StyleSheet, Dimensions, PixelRatio,  } from 'react-native';


const wp = widthPercent => {
    const screenWidth = Dimensions.get('window').width;
    const elemWidth = parseFloat(widthPercent);
    return PixelRatio.roundToNearestPixel(screenWidth * elemWidth / 100);
};
const hp = heightPercent => {
    const screenHeight = Dimensions.get('window').height;
    const elemHeight = parseFloat(heightPercent);
    return PixelRatio.roundToNearestPixel(screenHeight * elemHeight / 100);
};



export default function SettingsScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Settings Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center',marginTop: Platform.OS == 'ios' ? hp('6%') : hp('4%'), alignItems: 'center' },
  title: { fontSize: hp('2.5%'), fontWeight: 'bold' },
});
