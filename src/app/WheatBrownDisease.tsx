import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/Wheatbrownrust.jpg'),
  require('../assets/images/Wheatbrownrust1.jpg'),
  require('../assets/images/Wheatbrownrust2.jpg'),
  require('../assets/images/Wheatbrownrust3.jpg'),
  require('../assets/images/Wheatbrownrust4.jpg'),
  require('../assets/images/Wheatbrownrust5.jpg'),
];

const WheatBrownDisease = () => (
  <DiseaseGalleryScreen
    title="Wheat Brown Rust"
    crop="Wheat"
    status="Disease guide"
    icon="alert-circle-outline"
    accent={colors.wheat}
    tint={colors.wheatSoft}
    images={images}
  />
);

export default WheatBrownDisease;
