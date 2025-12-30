import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { styles } from '../style/Styles';
import { spamService } from '../api/spamService';
import { insertHistory } from '../data/StoreHistory';

const Home = ({navigation}) => {
  const [message, setMessage] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  const checkSpam = async () => {
    if (!message.trim()) {
      Alert.alert('Error', 'Please enter a message to check');
      return;
    }

    setIsChecking(true);

    try {
     

      const {data} = await spamService.checkSpam(message)
      await insertHistory(data)
      navigation.navigate("result",{result:data})    
 
    } catch (error) {
      console.log(error);
      
      Alert.alert('Error', 'Failed to check message. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  const clearMessage = () => {
    setMessage('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Spam Detector</Text>
        <Text style={styles.headerSubtitle}>Check if your message is spam</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Enter Message</Text>
        <TextInput
          style={styles.textInput}
          multiline
          numberOfLines={8}
          value={message}
          onChangeText={setMessage}
          placeholder="Type or paste your message here..."
          placeholderTextColor="#999"
          textAlignVertical="top"
        />
        <Text style={styles.charCount}>{message.length} characters</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]} 
          onPress={checkSpam}
          disabled={isChecking}
        >
          {isChecking ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Check Message</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]} 
          onPress={clearMessage}
          disabled={isChecking}
        >
          <Text style={styles.secondaryButtonText}>Clear</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
};

export default Home;