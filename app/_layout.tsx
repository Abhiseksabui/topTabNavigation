import { Stack } from "expo-router";
import { Image } from "react-native";

const Layout = () => {
  return (
  <Stack screenOptions={{headerShadowVisible:false}}>
    <Stack.Screen  name="(tabs)"
    options={{
      headerLeft: () => (
        <Image
          source={require('../assets/images/gyanoda.png')}
          style={{ width: 30, height: 30, marginLeft: 20 }}
      />
        
      ),
      headerTitle: 'Gyanoda',
      headerTitleAlign: 'center',

      headerRight: () => (
        <Image
          source={require('../assets/images/gyanoda.png')}
          style={{ width: 30, height: 30, marginRight: 20 }}
          />
      ),
    }}/>
    
     <Stack.Screen  name="details" options={{headerTitle:"Details",headerTitleAlign:'center'}}/>
  </Stack>
  )
} 





export default Layout;