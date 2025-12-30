import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '../pages/Home'
import ViewResult from '../pages/ViewResult'


const StackNavigation = () => {
    const Stack = createNativeStackNavigator()
  return (
        <Stack.Navigator screenOptions={{headerShown:false}}>
          <Stack.Screen name='home' component={Home}/>
          <Stack.Screen name='result' component={ViewResult}/>
        </Stack.Navigator>
  )
}

export default StackNavigation