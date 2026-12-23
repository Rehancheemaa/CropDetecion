import React from 'react';
import CropDiseasesScreen from '../components/CropDiseasesScreen';
import { getCropById } from '../data/crops';

const WheatDisease = () => <CropDiseasesScreen crop={getCropById('wheat')} />;

export default WheatDisease;
