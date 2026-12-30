import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, type LinkingOptions } from '@react-navigation/native';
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

// On the web, keep the browser URL in sync with the current screen so refresh,
// deep links, and the browser Back/Forward buttons all work as expected.
const webLinking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  config: {
    screens: {
      Splash: '',
      HomePage: 'home',
      PredictionScreen: 'scan',
      CropsScreen: 'crops',
      CropGuides: 'crops/:cropId',
      DiseaseDetail: 'guides/:diseaseId',
      ScanHistory: 'history',
      About: 'about',
      RiceDisease: 'legacy/rice',
      RiceHealthyDisease: 'legacy/rice-healthy',
      RiceNickBlast: 'legacy/rice-blast',
      RiceGrayLeafDisease: 'legacy/rice-gray-leaf',
      CornDisease: 'legacy/corn',
      CornHealthyDisease: 'legacy/corn-healthy',
      CornCommonRustDisease: 'legacy/corn-common-rust',
      CornBlightDisease: 'legacy/corn-blight',
      CornGrayLeafDisease: 'legacy/corn-gray-leaf',
      WheatDisease: 'legacy/wheat',
      WheatHealthyDisease: 'legacy/wheat-healthy',
      WheatYellowDisease: 'legacy/wheat-yellow-rust',
      WheatBrownDisease: 'legacy/wheat-brown-rust',
    },
  },
};

const webPageTitles: Partial<Record<keyof RootStackParamList, string>> = {
  Splash: 'Crops Care — Spot it early, protect the harvest',
  HomePage: 'Crops Care — Crop health companion',
  PredictionScreen: 'Scan a crop · Crops Care',
  CropsScreen: 'Crop library · Crops Care',
  CropGuides: 'Crop guide · Crops Care',
  DiseaseDetail: 'Disease guide · Crops Care',
  ScanHistory: 'Scan history · Crops Care',
  About: 'Help & safety · Crops Care',
};

const AppNavigator = () => {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') {
      return;
    }
    const styleId = 'crops-care-web-base';
    if (document.getElementById(styleId)) {
      return;
    }
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      html, body, #root { background-color: #F4F7F1; }
      body { -webkit-font-smoothing: antialiased; }
      [role="button"], [tabindex="0"] { cursor: pointer; }
      [role="button"][aria-disabled="true"] { cursor: default; }
      @media (hover: hover) {
        [role="button"]:not([aria-disabled="true"]):hover { filter: brightness(0.975); }
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <AuthProvider>
      <SafeAreaProvider>
        <ScanHistoryProvider>
          <StatusBar style="dark" />
          <NavigationContainer
            linking={Platform.OS === 'web' ? webLinking : undefined}
            documentTitle={
              Platform.OS === 'web'
                ? {
                    formatter: (_options, route) =>
                      (route && webPageTitles[route.name as keyof RootStackParamList]) ||
                      'Crops Care',
                  }
                : undefined
            }
          >
          <Stack.Navigator
              initialRouteName="Splash"
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#F4F7F1' },
              animation: 'slide_from_right',
            }}
          >
              <Stack.Screen
                name="Splash"
                component={Splash}
                options={{ animation: 'fade' }}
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
