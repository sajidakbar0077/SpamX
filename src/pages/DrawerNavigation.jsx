import React from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import StackNavigation from '../navigation/StackNavigation';
import History from './History';
import Feather from 'react-native-vector-icons/Feather';

const Drawer = createDrawerNavigator();

// Custom Drawer
const CustomDrawerContent = (props) => {
  const handleRateUs = () => {
    Linking.openURL('https://play.google.com/store/apps/details?id=com.yourapp'); // replace with your app link
  };

  const handleOtherApps = () => {
    Linking.openURL('https://play.google.com/store/apps/developer?id=YourName'); // replace with developer link
  };

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://yourwebsite.com/privacy'); // replace with your privacy link
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
      {/* Default Drawer Items */}
      <DrawerItem
        label="Home"
        icon={({ color, size }) => <Feather name="home" color={color} size={size} />}
        onPress={() => props.navigation.navigate('Home')}
      />
      <DrawerItem
        label="History"
        icon={({ color, size }) => <Feather name="clock" color={color} size={size} />}
        onPress={() => props.navigation.navigate('History')}
      />

      {/* Divider */}
      <View style={styles.divider} />

      {/* Custom Buttons */}
      <TouchableOpacity style={styles.customButton} onPress={handleRateUs}>
        <Feather name="star" size={20} color="#555" />
        <Text style={styles.buttonText}>Rate Us</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.customButton} onPress={handleOtherApps}>
        <Feather name="grid" size={20} color="#555" />
        <Text style={styles.buttonText}>Other Apps</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.customButton} onPress={handlePrivacyPolicy}>
        <Feather name="lock" size={20} color="#555" />
        <Text style={styles.buttonText}>Privacy Policy</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
};

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: '#1E90FF',
        drawerInactiveTintColor: '#333',
        drawerLabelStyle: { fontSize: 16 },
      }}
    >
      <Drawer.Screen name="Home" component={StackNavigation} />
      <Drawer.Screen name="History" component={History} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;

// Styles
const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    paddingVertical: 20,
  },
  customButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginVertical: 5,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  buttonText: {
    marginLeft: 15,
    fontSize: 16,
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10,
    marginHorizontal: 20,
  },
});
