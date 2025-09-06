import React from 'react';
import { ImageBackground, StyleSheet } from 'react-native';
import ProfileScreen from './ProfileScreen';

const App = () => {
  return (
    <ImageBackground
      source={{ uri: 'https://i.pinimg.com/736x/ca/d3/60/cad3603047500781589e143bdd25f7c0.jpg' }} 
      style={styles.background}
      resizeMode="cover"
    >
      <ProfileScreen />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});

export default App;