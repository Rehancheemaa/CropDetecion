import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/Wheatyellowrust.jpg'),
  require('../assets/images/Wheatyellowrust1.jpg'),
  require('../assets/images/Wheatyellowrust2.jpg'),
  require('../assets/images/Wheatyellowrust3.jpg'),
  require('../assets/images/Wheatyellowrust4.jpg'),
  require('../assets/images/Wheatyellowrust5.jpg'),
];

const WheatYellowDisease = () => (
  <DiseaseGalleryScreen
    title="Wheat Yellow Rust"
    crop="Wheat"
    status="Disease guide"
    icon="alert-circle-outline"
    accent={colors.wheat}
    tint={colors.wheatSoft}
    images={images}
  />
);

export default WheatYellowDisease;
