import React from 'react';
import CropDiseasesScreen from '../components/CropDiseasesScreen';
import { getCropById } from '../data/crops';

const CornDisease = () => <CropDiseasesScreen crop={getCropById('corn')} />;

export default CornDisease;
