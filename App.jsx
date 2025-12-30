import StackNavigation from './src/navigation/StackNavigation'
import { NavigationContainer } from '@react-navigation/native'
import { StatusBar, View } from 'react-native'
import { mainColor } from './src/style/Styles'
import Toast from 'react-native-toast-message'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import DrawerNavigation from './src/pages/DrawerNavigation'


const App = () => {
  return (
  <SafeAreaProvider>
  <StatusBar backgroundColor={mainColor}/>
   <NavigationContainer >
      <DrawerNavigation/>
   </NavigationContainer>
   <Toast/>
  </SafeAreaProvider>
  )
}

export default App