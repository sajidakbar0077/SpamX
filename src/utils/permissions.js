// utils/permissions.js
import {Platform, Alert} from 'react-native';
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';

export const requestGalleryPermission = async () => {
  try {
    // For Android only
    const permission = PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
    
    const result = await check(permission);

    if (result === RESULTS.GRANTED) {
      return true;
    }

    if (result === RESULTS.DENIED) {
      const requestResult = await request(permission);
      return requestResult === RESULTS.GRANTED;
    }

    if (result === RESULTS.BLOCKED) {
      Alert.alert(
        'Permission Required',
        'Gallery permission is required to select photos. Please enable it in settings.',
        [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Open Settings', onPress: () => openSettings()},
        ],
      );
      return false;
    }

    return false;
  } catch (error) {
    console.error('Permission error:', error);
    return false;
  }
};

export const requestLocationPermission = async () => {
  try {
    // For Android only
    const permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    
    const result = await check(permission);

    if (result === RESULTS.GRANTED) {
      return true;
    }

    if (result === RESULTS.DENIED) {
      const requestResult = await request(permission);
      return requestResult === RESULTS.GRANTED;
    }

    if (result === RESULTS.BLOCKED) {
      Alert.alert(
        'Permission Required',
        'Location permission is required to get your current location. Please enable it in settings.',
        [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Open Settings', onPress: () => openSettings()},
        ],
      );
      return false;
    }

    return false;
  } catch (error) {
    console.error('Permission error:', error);
    return false;
  }
};