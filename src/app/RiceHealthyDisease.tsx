import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/Ricehealthy1.jpg'),
  require('../assets/images/Ricehealthy2.jpg'),
  require('../assets/images/Ricehealthy3.jpg'),
  require('../assets/images/Ricehealthy4.jpg'),
  require('../assets/images/Ricehealthy5.jpg'),
  require('../assets/images/Ricehealthy6.jpg'),
];

const RiceHealthyDisease = () => (
  <DiseaseGalleryScreen
    title="Rice Healthy"
    crop="Rice"
    status="Healthy reference"
    icon="shield-checkmark-outline"
    accent={colors.rice}
    tint={colors.riceSoft}
    images={images}
  />
);

export default RiceHealthyDisease;
