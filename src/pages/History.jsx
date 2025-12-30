import React, { useCallback, useEffect, useState } from 'react'
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  FlatList,
  Alert 
} from 'react-native'
import Feather  from 'react-native-vector-icons/Feather'
import { 
  styles, 
  secondaryColor, 
  tirnaryColor, 
  bold, 
  regular,
  medium,
  textColor,
  dangerColor,
  activeColor,
  gray,
  lightGray,
  mainColor 
} from '../style/Styles'
import { useFocusEffect } from '@react-navigation/native'
import { deleteHistory, getHistory } from '../data/StoreHistory'

const History = ({ navigation }) => {
  // Sample data - replace with your actual data from storage/API
  const [historyData, setHistoryData] = useState()

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async() => {
            await deleteHistory(id)
            getSpam()
          },
        },
      ]
    )
  }

  const handleViewDetails = (item) => {
    navigation.navigate('Home', {
    screen:"result",
     params:{result:item}
    })
  }

 async function getSpam(){
    const data = await getHistory()
    setHistoryData(data)
    
 }
  
useFocusEffect(useCallback(()=>{
    getSpam()
},[]))

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[
        historyStyles.card,
        item.is_spam ? historyStyles.cardSpam : historyStyles.cardSafe
      ]}
      onPress={() => handleViewDetails(item)}
      activeOpacity={0.7}
    >
      {/* Header with Status Badge */}
      <View style={historyStyles.cardHeader}>
        <View style={historyStyles.statusContainer}>
          <View style={[
            historyStyles.statusBadge,
            { backgroundColor: item.is_spam ? dangerColor : activeColor }
          ]}>
            <Feather 
              name={item.is_spam ? 'alert-circle' : 'check-circle'} 
              size={14} 
              color={tirnaryColor} 
            />
            <Text style={historyStyles.statusText}>
              {item.is_spam ? 'Spam' : 'Safe'}
            </Text>
          </View>
          <Text style={historyStyles.probability}>
            {(item.spam_probability * 100).toFixed(0)}%
          </Text>
        </View>
        
        {/* Action Icons */}
        <View style={historyStyles.actions}>
          <TouchableOpacity 
            onPress={() => handleDelete(item.id)}
            style={historyStyles.actionButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Feather name="trash-2" size={18} color={dangerColor} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Message Content */}
      <Text style={historyStyles.message} numberOfLines={2}>
        {item.reason}
      </Text>

      {/* Footer with Date and Time */}
      <View style={historyStyles.cardFooter}>
        <View style={historyStyles.dateTime}>
          <Feather name="calendar" size={12} color={gray} />
          <Text style={historyStyles.dateText}>{new Date(item.created_at).toLocaleString()}</Text>
        </View>
      </View>
    </TouchableOpacity>
  )

  const renderEmpty = () => (
    <View style={historyStyles.emptyContainer}>
      <View style={historyStyles.emptyIconCircle}>
        <Feather name="inbox" size={48} color={gray} />
      </View>
      <Text style={historyStyles.emptyText}>No History Yet</Text>
      <Text style={historyStyles.emptySubtext}>
        Your spam detection history will appear here
      </Text>
      <TouchableOpacity 
        style={historyStyles.emptyButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Feather name="plus-circle" size={20} color={tirnaryColor} />
        <Text style={historyStyles.emptyButtonText}>Analyze Message</Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={styles.container}>

      {/* History List */}
      <FlatList
        data={historyData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={historyStyles.listContent}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

const historyStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: secondaryColor,
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 50,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  menuButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: bold,
    color: tirnaryColor,
  },
  headerRight: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCount: {
    fontSize: 14,
    fontFamily: bold,
    color: tirnaryColor,
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: tirnaryColor,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardSpam: {
    borderLeftWidth: 4,
    borderLeftColor: dangerColor,
  },
  cardSafe: {
    borderLeftWidth: 4,
    borderLeftColor: activeColor,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontFamily: medium,
    color: tirnaryColor,
  },
  probability: {
    fontSize: 14,
    fontFamily: bold,
    color: textColor,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: mainColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    fontSize: 14,
    fontFamily: regular,
    color: textColor,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: lightGray,
  },
  dateTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateText: {
    fontSize: 12,
    fontFamily: regular,
    color: gray,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: mainColor,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 22,
    fontFamily: bold,
    color: textColor,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: regular,
    color: gray,
    textAlign: 'center',
    marginBottom: 24,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: secondaryColor,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: secondaryColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyButtonText: {
    fontSize: 16,
    fontFamily: medium,
    color: tirnaryColor,
  },
})

export default History