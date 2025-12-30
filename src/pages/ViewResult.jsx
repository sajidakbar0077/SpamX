import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Feather  from "react-native-vector-icons/Feather";
import { styles, secondaryColor, dangerColor, activeColor, textColor, gray, tirnaryColor } from '../style/Styles';

const ViewResult = ({ navigation,route }) => {
  // Assuming result is passed via navigation params
  console.log(route);
  
  const { result } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Analysis Results</Text>
          <Text style={styles.headerSubtitle}>
            Detailed spam detection report
          </Text>
        </View>

        {/* Result Card */}
        <View style={[
          styles.resultContainer,
          result.is_spam ? styles.resultSpam : styles.resultSafe
        ]}>
          {/* Icon and Status */}
          <View style={styles.iconContainer}>
            <View style={[
              styles.iconCircle,
              { backgroundColor: result.is_spam ? dangerColor : activeColor }
            ]}>
              <Feather 
                name={result.is_spam ? 'alert-triangle' : 'check-circle'} 
                size={48} 
                color={tirnaryColor} 
              />
            </View>
            
            <Text style={[
              styles.statusText,
              { color: result.is_spam ? dangerColor : activeColor }
            ]}>
              {result.is_spam ? 'Spam Detected' : 'Message Safe'}
            </Text>
          </View>

          {/* Probability Section */}
          <View style={styles.probabilitySection}>
            <View style={styles.probabilityHeader}>
              <Feather 
                name="percent" 
                size={20} 
                color={gray} 
              />
              <Text style={styles.sectionLabel}>Confidence Score</Text>
            </View>
            
            <Text style={styles.probabilityValue}>
              {(result.spam_probability * 100).toFixed(1)}%
            </Text>
            
            {/* Progress Bar */}
            <View style={styles.progressBarContainer}>
              <View 
                style={[
                  styles.progressBar,
                  { 
                    width: `${result.spam_probability * 100}%`,
                    backgroundColor: result.is_spam ? dangerColor : activeColor
                  }
                ]}
              />
            </View>
          </View>

          {/* Reason Section */}
          <View style={styles.reasonSection}>
            <View style={styles.reasonHeader}>
              <Feather 
                name="info" 
                size={20} 
                color={gray} 
              />
              <Text style={styles.sectionLabel}>Analysis Details</Text>
            </View>
            
            <Text style={styles.resultReason}>
              {result.reason}
            </Text>
          </View>

          {/* Additional Info Cards */}
          <View style={styles.infoCards}>
            <View style={styles.infoCard}>
              <Feather name="shield" size={24} color={secondaryColor} />
              <Text style={styles.infoCardLabel}>Protection</Text>
              <Text style={styles.infoCardValue}>
                {result.is_spam ? 'Blocked' : 'Allowed'}
              </Text>
            </View>
            
            <View style={styles.infoCard}>
              <Feather name="clock" size={24} color={secondaryColor} />
              <Text style={styles.infoCardLabel}>Status</Text>
              <Text style={styles.infoCardValue}>
                {result.is_spam ? 'Flagged' : 'Verified'}
              </Text>
            </View>
          </View>
        </View>


          <TouchableOpacity 
            style={[styles.button, styles.primaryButton,{marginVertical:10}]}
            onPress={() => navigation.goBack()}
          >
            <View style={styles.buttonContent}>
              <Feather name="arrow-left" size={20} color={tirnaryColor} />
              <Text style={styles.buttonText}>Analyze Another</Text>
            </View>
          </TouchableOpacity>

        {/* Tips Section */}
        <View style={styles.tipsContainer}>
          <View style={styles.tipsHeader}>
            <Feather name="info" size={20} color={secondaryColor} />
            <Text style={styles.tipsTitle}>Safety Tips</Text>
          </View>
          
          <View style={styles.tipItem}>
            <Feather name="check" size={16} color={activeColor} />
            <Text style={styles.tipText}>
              Always verify sender information before responding
            </Text>
          </View>
          
          <View style={styles.tipItem}>
            <Feather name="check" size={16} color={activeColor} />
            <Text style={styles.tipText}>
              Don't click on suspicious links or attachments
            </Text>
          </View>
          
          <View style={styles.tipItem}>
            <Feather name="check" size={16} color={activeColor} />
            <Text style={styles.tipText}>
              Report spam messages to help improve detection
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ViewResult