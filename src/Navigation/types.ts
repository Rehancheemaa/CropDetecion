import type { CropId } from '../data/crops';

export type RootStackParamList = {
  Splash: undefined;
  HomePage: undefined;
  PredictionScreen: undefined;
  CropsScreen: undefined;
  CropGuides: { cropId: CropId };
  DiseaseDetail: { diseaseId: string };
  ScanHistory: undefined;
  About: undefined;
  RiceDisease: undefined;
  RiceHealthyDisease: undefined;
  RiceNickBlast: undefined;
  RiceGrayLeafDisease: undefined;
  CornDisease: undefined;
  CornHealthyDisease: undefined;
  CornCommonRustDisease: undefined;
  CornBlightDisease: undefined;
  CornGrayLeafDisease: undefined;
  WheatDisease: undefined;
  WheatHealthyDisease: undefined;
  WheatYellowDisease: undefined;
  WheatBrownDisease: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
