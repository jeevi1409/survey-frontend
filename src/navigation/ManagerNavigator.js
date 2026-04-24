import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import NotificationBell from '../components/NotificationBell';

import ManagerDashboard from '../screens/manager/ManagerDashboard';
import LeadListScreen from '../screens/manager/LeadListScreen';
import LeadDetailScreen from '../screens/manager/LeadDetailScreen';
import CreateLeadScreen from '../screens/manager/CreateLeadScreen';
import ImportLeadsScreen from '../screens/manager/ImportLeadsScreen';
import AssignLeadScreen from '../screens/manager/AssignLeadScreen';
import SurveyListScreen from '../screens/manager/SurveyListScreen';
import ScheduleSurveyScreen from '../screens/manager/ScheduleSurveyScreen';
import ReassignSurveyScreen from '../screens/manager/ReassignSurveyScreen';
import UserListScreen from '../screens/manager/UserListScreen';
import CreateUserScreen from '../screens/manager/CreateUserScreen';
import SwapEngineerScreen from '../screens/manager/SwapEngineerScreen';
import ReportsScreen from '../screens/manager/ReportsScreen';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const hdr = { headerRight: () => <NotificationBell /> };

const LeadsStack = () => (
  <Stack.Navigator screenOptions={hdr}>
    <Stack.Screen name="LeadList" component={LeadListScreen} options={{ title: 'Leads' }} />
    <Stack.Screen name="LeadDetail" component={LeadDetailScreen} options={{ title: 'Lead Detail' }} />
    <Stack.Screen name="CreateLead" component={CreateLeadScreen} options={{ title: 'New Lead' }} />
    <Stack.Screen name="ImportLeads" component={ImportLeadsScreen} options={{ title: 'Import Leads' }} />
    <Stack.Screen name="AssignLead" component={AssignLeadScreen} options={{ title: 'Assign Surveyor' }} />
  </Stack.Navigator>
);

const SurveysStack = () => (
  <Stack.Navigator screenOptions={hdr}>
    <Stack.Screen name="SurveyList" component={SurveyListScreen} options={{ title: 'Surveys' }} />
    <Stack.Screen name="ScheduleSurvey" component={ScheduleSurveyScreen} options={{ title: 'Schedule Survey' }} />
    <Stack.Screen name="ReassignSurvey" component={ReassignSurveyScreen} options={{ title: 'Reassign Survey' }} />
  </Stack.Navigator>
);

const TeamStack = () => (
  <Stack.Navigator screenOptions={hdr}>
    <Stack.Screen name="UserList" component={UserListScreen} options={{ title: 'Team' }} />
    <Stack.Screen name="CreateUser" component={CreateUserScreen} options={{ title: 'Add User' }} />
    <Stack.Screen name="SwapEngineer" component={SwapEngineerScreen} options={{ title: 'Swap Engineer' }} />
  </Stack.Navigator>
);

const ReportsStack = () => (
  <Stack.Navigator screenOptions={hdr}>
    <Stack.Screen name="Reports" component={ReportsScreen} options={{ title: 'Reports' }} />
  </Stack.Navigator>
);

const icon = (e) => ({ tabBarIcon: () => <Text style={{ fontSize: 20 }}>{e}</Text> });

const ManagerNavigator = () => (
  <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#1E40AF' }}>
    <Tab.Screen name="Dashboard" component={ManagerDashboard} options={{ ...icon('📊'), headerShown: true, headerRight: () => <NotificationBell /> }} />
    <Tab.Screen name="Leads" component={LeadsStack} options={icon('📋')} />
    <Tab.Screen name="Surveys" component={SurveysStack} options={icon('🗂️')} />
    <Tab.Screen name="Team" component={TeamStack} options={icon('👥')} />
    <Tab.Screen name="Reports" component={ReportsStack} options={icon('📄')} />
    <Tab.Screen name="Notifications" component={NotificationsScreen} options={{ ...icon('🔔'), headerShown: true, title: 'Notifications' }} />
  </Tab.Navigator>
);

export default ManagerNavigator;