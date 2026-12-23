import React from 'react';
import DiseaseGalleryScreen from '../components/DiseaseGalleryScreen';
import { colors } from '../theme';

const images = [
  require('../assets/images/Ricenickblast.jpg'),
  require('../assets/images/Ricenickblast1.jpg'),
  require('../assets/images/Ricenickblast2.jpg'),
  require('../assets/images/Ricenickblast3.jpg'),
  require('../assets/images/Ricenickblast4.jpg'),
  require('../assets/images/Ricenickblast5.jpg'),
];

const RiceNickBlast = () => (
  <DiseaseGalleryScreen
    title="Rice Neck Blast"
    crop="Rice"
    status="Disease guide"
    icon="alert-circle-outline"
    accent={colors.rice}
    tint={colors.riceSoft}
    images={images}
  />
);

export default RiceNickBlast;
