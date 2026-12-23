import React from 'react';
import { Text } from 'react-native';
import CropDiseasesScreen, { type DiseaseGuideItem } from '../components/CropDiseasesScreen';
import { colors } from '../theme';

const guides: DiseaseGuideItem[] = [
  {
    name: 'Corn Healthy',
    detail:
      'A healthy corn plant displays robust growth with deep green leaves. There are no visible signs of disease, such as spots, lesions, or discoloration. Healthy corn plants should have strong stalks, well-developed ears, and optimal leaf coverage for photosynthesis. Proper nutrition, irrigation, and pest control practices help in maintaining plant health and maximizing yields.',
    navigate: 'CornHealthyDisease',
  },
  {
    name: 'Corn Common Rust',
    detail:
      'Puccinia sorghi is the fungus responsible for corn common rust. The disease manifests as small, cinnamon-brown to brick-red pustules on the upper and lower leaf surfaces. Over time, the pustules may become darker. Rust typically thrives in moderate temperatures and moist conditions. While corn common rust is rarely fatal to the plant, it can slow growth and reduce yield if left unchecked. Fungicide application and using resistant hybrids can manage the disease.',
    navigate: 'CornCommonRustDisease',
  },
  {
    name: 'Corn Blight',
    detail: (
      <>
        <Text style={{ fontWeight: '800' }}>Northern Corn Leaf Blight (NCLB): </Text>
        <Text>
          Caused by Exserohilum turcicum, NCLB produces elongated, gray-green lesions on
          leaves that can expand and turn brown. It thrives in cool, wet conditions and can
          seriously reduce yield if untreated.{'\n\n'}
        </Text>
        <Text style={{ fontWeight: '800' }}>Southern Corn Leaf Blight (SCLB): </Text>
        <Text>
          Caused by Bipolaris maydis, SCLB presents as small, tan lesions. It prefers warmer,
          wetter climates and can spread rapidly under favorable conditions. Managing blight
          often involves planting resistant hybrids, using fungicides, and crop rotation.
        </Text>
      </>
    ),
    navigate: 'CornBlightDisease',
  },
  {
    name: 'Corn Gray Leaf Spot',
    detail:
      'Caused by Cercospora zeae-maydis, gray leaf spot appears as small, rectangular, gray to brown lesions on corn leaves, typically aligned with the veins. Over time, these lesions can expand and merge, leading to leaf decay. This disease thrives in warm, humid environments and can significantly reduce photosynthesis, leading to yield losses. Gray leaf spot is best controlled by using resistant corn varieties and implementing crop rotation to reduce fungal spores in the soil.',
    navigate: 'CornGrayLeafDisease',
  },
];

const CornDisease = () => (
  <CropDiseasesScreen
    crop="Corn"
    title="Corn health guide"
    subtitle="Compare common corn diseases with healthy plant references."
    accent={colors.corn}
    tint={colors.cornSoft}
    heroImage={require('../assets/images/Corn.jpg')}
    items={guides}
  />
);

export default CornDisease;
