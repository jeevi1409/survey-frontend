import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import NotificationBell from '../components/NotificationBell';

import SurveyorDashboard from '../screens/surveyor/SurveyorDashboard';
import MySurveysScreen from '../screens/surveyor/MySurveysScreen';
import SurveyDetailScreen from '../screens/surveyor/SurveyDetailScreen';
import SubmitSurveyScreen from '../screens/surveyor/SubmitSurveyScreen';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const hdr = { headerRight: () => <NotificationBell /> };

const SurveysStack = () => (
  <Stack.Navigator screenOptions={hdr}>
    <Stack.Screen name="MySurveys" component={MySurveysScreen} options={{ title: 'My Surveys' }} />
    <Stack.Screen name="SurveyDetail" component={SurveyDetailScreen} options={{ title: 'Survey Detail' }} />
    <Stack.Screen name="SubmitSurvey" component={SubmitSurveyScreen} options={{ title: 'Submit Survey' }} />
  </Stack.Navigator>
);

const icon = (e) => ({ tabBarIcon: () => <Text style={{ fontSize: 20 }}>{e}</Text> });

const SurveyorNavigator = () => (
  <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#1E40AF' }}>
    <Tab.Screen name="Dashboard" component={SurveyorDashboard} options={{ ...icon('📊'), headerShown: true, title: 'My Dashboard', headerRight: () => <NotificationBell /> }} />
    <Tab.Screen name="Surveys" component={SurveysStack} options={icon('📋')} />
    <Tab.Screen name="Notifications" component={NotificationsScreen} options={{ ...icon('🔔'), headerShown: true, title: 'Notifications' }} />
  </Tab.Navigator>
);

export default SurveyorNavigator;