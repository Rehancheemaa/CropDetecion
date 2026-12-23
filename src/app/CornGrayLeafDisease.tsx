import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/Corn_Gray_Spot.jpg'),
  require('../assets/images/Corn_Gray_Spot1.jpg'),
  require('../assets/images/Corn_Gray_Spot2.jpg'),
  require('../assets/images/Corn_Gray_Spot3.jpg'),
  require('../assets/images/Corn_Gray_Spot4.jpg'),
  require('../assets/images/Corn_Gray_Spot5.jpg'),
];

const CornGrayLeafDisease = () => (
  <DiseaseGalleryScreen
    title="Corn Gray Leaf Spot"
    crop="Corn"
    status="Disease guide"
    icon="alert-circle-outline"
    accent={colors.corn}
    tint={colors.cornSoft}
    images={images}
  />
);

export default CornGrayLeafDisease;
