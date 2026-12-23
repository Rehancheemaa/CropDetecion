import React from 'react';
import CropDiseasesScreen, { type DiseaseGuideItem } from '../components/CropDiseasesScreen';
import { colors } from '../theme';

const guides: DiseaseGuideItem[] = [
  {
    name: 'Rice Healthy',
    detail:
      'Healthy rice plants exhibit strong, upright growth with vibrant green leaves. The plants have well-formed tillers and uniform grain development. Adequate sunlight, water, and nutrient levels promote healthy growth, minimizing the risk of diseases. A balanced ecosystem and pest management practices help in maintaining rice health.',
    navigate: 'RiceHealthyDisease',
  },
  {
    name: 'Rice Neck Blast',
    detail:
      'Rice neck blast is a fungal disease caused by Magnaporthe oryzae. It attacks the neck of the panicle, leading to grain sterility and yield loss. The disease thrives in high humidity and warm temperatures, often during the heading stage of the crop. Symptoms include lesions at the base of the panicle, causing the affected part to turn white and break. Effective management includes using resistant varieties, proper fertilization, and applying fungicides at appropriate growth stages.',
    navigate: 'RiceNickBlast',
  },
  {
    name: 'Rice Gray Leaf Spot',
    detail:
      'Gray leaf spot in rice is caused by Cercospora oryzae. It appears as small, grayish lesions on the leaves, which later enlarge and merge, forming patches that reduce photosynthetic activity. It typically affects older leaves and can result in significant yield loss if not controlled. The disease is favored by humid, warm conditions. Managing the disease involves crop rotation, avoiding waterlogged conditions, and using fungicides when necessary. Resistant rice varieties can also help in controlling the spread.',
    navigate: 'RiceGrayLeafDisease',
  },
];

const RiceDisease = () => (
  <CropDiseasesScreen
    crop="Rice"
    title="Rice health guide"
    subtitle="Recognize common rice conditions and compare them with healthy growth."
    accent={colors.rice}
    tint={colors.riceSoft}
    heroImage={require('../assets/images/Rice.jpg')}
    items={guides}
  />
);

export default RiceDisease;
