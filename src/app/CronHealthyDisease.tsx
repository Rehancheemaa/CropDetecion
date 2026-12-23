import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/CornHealth.jpg'),
  require('../assets/images/CornHealth1.jpg'),
  require('../assets/images/CornHealth2.jpg'),
  require('../assets/images/CornHealth3.jpg'),
  require('../assets/images/CornHealth4.jpg'),
  require('../assets/images/CornHealth5.jpg'),
];

const CronHealthyDisease = () => (
  <DiseaseGalleryScreen
    title="Corn Healthy"
    crop="Corn"
    status="Healthy reference"
    icon="shield-checkmark-outline"
    accent={colors.primaryBright}
    tint={colors.primarySoft}
    images={images}
  />
);

export default CronHealthyDisease;
