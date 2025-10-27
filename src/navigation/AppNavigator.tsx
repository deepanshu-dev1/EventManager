import React from 'react';
import EventListScreen from '../screens/EventListScreen';
import EventDetailsScreen from '../screens/EventDetailsScreen';
import GuestListScreen from '../screens/GuestListScreen';
import {  ParamListBase } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator<ParamListBase>();

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Events" component={EventListScreen} />
      <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
      <Stack.Screen name="GuestList" component={GuestListScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
