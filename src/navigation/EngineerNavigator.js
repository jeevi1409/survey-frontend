import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import NotificationBell from '../components/NotificationBell';

import AttendanceScreen from '../screens/engineer/AttendanceScreen';
import CheckInScreen from '../screens/engineer/CheckInScreen';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const AttStack = () => (
  <Stack.Navigator screenOptions={{ headerRight: () => <NotificationBell /> }}>
    <Stack.Screen name="AttendanceList" component={AttendanceScreen} options={{ title: 'Attendance' }} />
    <Stack.Screen name="CheckIn" component={CheckInScreen} options={{ title: 'Mark Attendance' }} />
  </Stack.Navigator>
);

const icon = (e) => ({ tabBarIcon: () => <Text style={{ fontSize: 20 }}>{e}</Text> });

const EngineerNavigator = () => (
  <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#1E40AF' }}>
    <Tab.Screen name="Attendance" component={AttStack} options={icon('✅')} />
    <Tab.Screen name="Notifications" component={NotificationsScreen} options={{ ...icon('🔔'), headerShown: true, title: 'Notifications' }} />
  </Tab.Navigator>
);

export default EngineerNavigator;