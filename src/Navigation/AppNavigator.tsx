import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import HomePage from '../app/HomePage';
import Splash from '../app/Splash';
import RiceDisease from '../app/RiceDisease';
import CornDisease from '../app/CornDisease';
import WheatDisease from '../app/WheatDisease';
import RiceHealthyDisease from '../app/RiceHealthyDisease';
import RiceNickBlast from '../app/RiceNickBlast';
import RiceGrayLeafDisease from '../app/RiceGrayLeafDisease';
import CornHealthyDisease from '../app/CronHealthyDisease';
import CornCommonRustDisease from '../app/CornCommonRustDisease';
import CornBlightDisease from '../app/CornBlightDisease';
import CornGrayLeafDisease from '../app/CornGrayLeafDisease';
import WheatHealthyDisease from '../app/WheatHealthyDisease';
import WheatYellowDisease from '../app/WheatYellowDisease';
import WheatBrownDisease from '../app/WheatBrownDisease';
import PredictionScreen from '../app/PredictionScreen';
import CropsScreen from '../app/CropsScreen';
import CropGuidesScreen from '../app/CropGuidesScreen';
import DiseaseDetailScreen from '../app/DiseaseDetailScreen';
import ScanHistoryScreen from '../app/ScanHistoryScreen';
import AboutScreen from '../app/AboutScreen';
import { ScanHistoryProvider } from '../app/ScanHistoryContext';
import { AuthProvider } from '../app/AuthContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <AuthProvider>
      <SafeAreaProvider>
        <ScanHistoryProvider>
          <StatusBar style="dark" />
          <NavigationContainer>
          <Stack.Navigator
              initialRouteName="Splash"
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#F4F7F1' },
              animation: 'slide_from_right',
              statusBarStyle: 'dark',
            }}
          >
              <Stack.Screen
                name="Splash"
                component={Splash}
                options={{ animation: 'fade', statusBarStyle: 'light' }}
              />
              <Stack.Screen name="HomePage" component={HomePage} />
              <Stack.Screen name="PredictionScreen" component={PredictionScreen} />
              <Stack.Screen name="CropsScreen" component={CropsScreen} />
              <Stack.Screen name="CropGuides" component={CropGuidesScreen} />
              <Stack.Screen name="DiseaseDetail" component={DiseaseDetailScreen} />
              <Stack.Screen name="ScanHistory" component={ScanHistoryScreen} />
              <Stack.Screen name="About" component={AboutScreen} />
              <Stack.Screen name="RiceDisease" component={RiceDisease} />
              <Stack.Screen name="RiceHealthyDisease" component={RiceHealthyDisease} />
              <Stack.Screen name="RiceNickBlast" component={RiceNickBlast} />
              <Stack.Screen name="RiceGrayLeafDisease" component={RiceGrayLeafDisease} />
              <Stack.Screen name="CornDisease" component={CornDisease} />
              <Stack.Screen name="CornHealthyDisease" component={CornHealthyDisease} />
              <Stack.Screen name="CornCommonRustDisease" component={CornCommonRustDisease} />
              <Stack.Screen name="CornBlightDisease" component={CornBlightDisease} />
              <Stack.Screen name="CornGrayLeafDisease" component={CornGrayLeafDisease} />
              <Stack.Screen name="WheatDisease" component={WheatDisease} />
              <Stack.Screen name="WheatHealthyDisease" component={WheatHealthyDisease} />
              <Stack.Screen name="WheatYellowDisease" component={WheatYellowDisease} />
              <Stack.Screen name="WheatBrownDisease" component={WheatBrownDisease} />
          </Stack.Navigator>
          </NavigationContainer>
        </ScanHistoryProvider>
      </SafeAreaProvider>
    </AuthProvider>
  );
};

export default AppNavigator;
