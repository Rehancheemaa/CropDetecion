import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/riceleafblast.jpg'),
  require('../assets/images/riceleafblast1.jpg'),
  require('../assets/images/riceleafblast2.jpg'),
  require('../assets/images/riceleafblast3.jpg'),
  require('../assets/images/riceleafblast4.jpg'),
  require('../assets/images/riceleafblast5.jpg'),
];

const RiceGrayLeafDisease = () => (
  <DiseaseGalleryScreen
    title="Rice Gray Leaf Spot"
    crop="Rice"
    status="Disease guide"
    icon="alert-circle-outline"
    accent={colors.rice}
    tint={colors.riceSoft}
    images={images}
  />
);

export default RiceGrayLeafDisease;
