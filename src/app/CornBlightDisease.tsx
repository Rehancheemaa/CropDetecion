import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/Corn_Blight.jpg'),
  require('../assets/images/Corn_Blight1.jpg'),
  require('../assets/images/Corn_Blight2.jpg'),
  require('../assets/images/Corn_Blight3.jpg'),
  require('../assets/images/Corn_Blight4.jpg'),
  require('../assets/images/Corn_Blight5.jpg'),
];

const CornBlightDisease = () => (
  <DiseaseGalleryScreen
    title="Corn Blight"
    crop="Corn"
    status="Disease guide"
    icon="alert-circle-outline"
    accent={colors.corn}
    tint={colors.cornSoft}
    images={images}
  />
);

export default CornBlightDisease;
