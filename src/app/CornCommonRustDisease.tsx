import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/Corn_Common_Rust.jpg'),
  require('../assets/images/Corn_Common_Rust1.jpg'),
  require('../assets/images/Corn_Common_Rust2.jpg'),
  require('../assets/images/Corn_Common_Rust3.jpg'),
  require('../assets/images/Corn_Common_Rust4.jpg'),
  require('../assets/images/Corn_Common_Rust5.jpg'),
];

const CornCommonRustDisease = () => (
  <DiseaseGalleryScreen
    title="Corn Common Rust"
    crop="Corn"
    status="Disease guide"
    icon="alert-circle-outline"
    accent={colors.corn}
    tint={colors.cornSoft}
    images={images}
  />
);

export default CornCommonRustDisease;
