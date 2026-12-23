import React from 'react';
import { useRoute, type RouteProp } from '@react-navigation/native';
import CropDiseasesScreen from '../components/CropDiseasesScreen';
import { getCropById } from '../data/crops';
import type { RootStackParamList } from '../Navigation/types';

const CropGuidesScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'CropGuides'>>();
  return <CropDiseasesScreen crop={getCropById(route.params.cropId)} />;
};

export default CropGuidesScreen;
