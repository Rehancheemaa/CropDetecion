import React from 'react';
import CropDiseasesScreen, { type DiseaseGuideItem } from '../components/CropDiseasesScreen';
import { colors } from '../theme';

const guides: DiseaseGuideItem[] = [
  {
    name: 'Wheat Healthy',
    detail:
      'Wheat Healthy refers to a wheat crop that is not affected by any diseases or pests. Healthy wheat plants exhibit normal growth patterns with vibrant green leaves, sturdy stems, and well-developed grain heads. A healthy wheat crop is crucial for optimal yield and high-quality grains.',
    navigate: 'WheatHealthyDisease',
  },
  {
    name: 'Wheat Brown Rust',
    detail:
      'Brown Rust, also known as leaf rust, is a fungal disease caused by the pathogen Puccinia triticina. It primarily affects the leaves of wheat plants, resulting in brownish-orange pustules. This disease can significantly reduce wheat yield if not controlled.',
    navigate: 'WheatBrownDisease',
  },
  {
    name: 'Wheat Yellow Rust',
    detail:
      'Yellow Rust, also known as stripe rust, is caused by the fungus Puccinia striiformis. This disease appears in cooler, moist conditions and can severely damage wheat plants, leading to reduced grain quality and yield.',
    navigate: 'WheatYellowDisease',
  },
];

const WheatDisease = () => (
  <CropDiseasesScreen
    crop="Wheat"
    title="Wheat health guide"
    subtitle="Spot rust symptoms early and learn what healthy wheat looks like."
    accent={colors.wheat}
    tint={colors.wheatSoft}
    heroImage={require('../assets/images/Wheat.jpg')}
    items={guides}
  />
);

export default WheatDisease;
