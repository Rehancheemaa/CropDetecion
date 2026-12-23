import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/Wheathealthy.jpg'),
  require('../assets/images/Wheathealthy1.jpg'),
  require('../assets/images/Wheathealthy2.jpg'),
  require('../assets/images/Wheathealthy3.jpg'),
  require('../assets/images/Wheathealthy4.jpg'),
  require('../assets/images/Wheathealthy5.jpg'),
];

const WheatHealthyDisease = () => (
  <DiseaseGalleryScreen
    title="Wheat Healthy"
    crop="Wheat"
    status="Healthy reference"
    icon="shield-checkmark-outline"
    accent={colors.primaryBright}
    tint={colors.primarySoft}
    images={images}
  />
);

export default WheatHealthyDisease;
