import { View, Text } from 'react-native'
import React from 'react'

import { createMaterialTopTabNavigator,
    MaterialTopTabNavigationOptions,
    MaterialTopTabNavigationEventMap
} from '@react-navigation/material-top-tabs';
import { withLayoutContext } from 'expo-router';
import { ParamListBase, TabNavigationState } from '@react-navigation/native';

const { Navigator, Screen } = createMaterialTopTabNavigator();

export const MaterialTopTabs = withLayoutContext<
MaterialTopTabNavigationOptions,
typeof Navigator,
TabNavigationState<ParamListBase>,
MaterialTopTabNavigationEventMap
>(Navigator);

const Layout = () => {
  return (
    <MaterialTopTabs screenOptions={{
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'gray',
        tabBarLabelStyle: { fontSize: 13 ,fontWeight: 'bold',textTransform: 'uppercase'},
        tabBarIndicatorStyle: { backgroundColor: 'blue',height: 3 },
    }}> 
        <MaterialTopTabs.Screen  name="index" options={{ title: 'Physics' }}/>
        <MaterialTopTabs.Screen  name="chemistry" options={{ title: 'Chemistry' }}/>
        <MaterialTopTabs.Screen  name="mathematics" options={{ title: 'Mathematics' }}/>
    </MaterialTopTabs>
  )
}

export default Layout