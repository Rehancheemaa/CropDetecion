import React from 'react';
import CropDiseasesScreen from '../components/CropDiseasesScreen';
import { getCropById } from '../data/crops';

const RiceDisease = () => <CropDiseasesScreen crop={getCropById('rice')} />;

export default RiceDisease;
