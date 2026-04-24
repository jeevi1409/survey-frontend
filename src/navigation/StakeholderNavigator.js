import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import NotificationBell from '../components/NotificationBell';

import StakeholderDashboard from '../screens/stakeholder/StakeholderDashboard';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab = createBottomTabNavigator();
const icon = (e) => ({ tabBarIcon: () => <Text style={{ fontSize: 20 }}>{e}</Text> });

const StakeholderNavigator = () => (
  <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#1E40AF' }}>
    <Tab.Screen name="Dashboard" component={StakeholderDashboard} options={{ ...icon('📊'), headerShown: true, title: 'Overview', headerRight: () => <NotificationBell /> }} />
    <Tab.Screen name="Notifications" component={NotificationsScreen} options={{ ...icon('🔔'), headerShown: true, title: 'Notifications' }} />
  </Tab.Navigator>
);

export default StakeholderNavigator;