import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import ManagerNavigator from './ManagerNavigator';
import SurveyorNavigator from './SurveyorNavigator';
import EngineerNavigator from './EngineerNavigator';
import StakeholderNavigator from './StakeholderNavigator';

const roleNavigator = {
  manager: ManagerNavigator,
  surveyor: SurveyorNavigator,
  site_engineer: EngineerNavigator,
  stakeholder: StakeholderNavigator,
};

const AppNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#1E40AF" />
      </View>
    );
  }

  const RoleNav = user ? roleNavigator[user.role] : null;

  return (
    <NavigationContainer>
      {RoleNav ? <RoleNav /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default AppNavigator;