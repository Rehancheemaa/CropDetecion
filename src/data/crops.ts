import type { ImageSourcePropType } from 'react-native';
import type { IconName } from '../components/AppButton';
import type { RootStackParamList } from '../Navigation/types';
import { colors } from '../theme';

export type CropId =
  | 'rice'
  | 'wheat'
  | 'corn'
  | 'barley'
  | 'sorghum'
  | 'pearl-millet'
  | 'soybean'
  | 'groundnut'
  | 'cotton'
  | 'sugarcane'
  | 'potato'
  | 'tomato';

export type DiseaseCategory =
  | 'Healthy'
  | 'Fungal'
  | 'Bacterial'
  | 'Viral'
  | 'Oomycete';

export type GalleryRoute =
  | 'RiceHealthyDisease'
  | 'RiceNickBlast'
  | 'RiceGrayLeafDisease'
  | 'CornHealthyDisease'
  | 'CornCommonRustDisease'
  | 'CornBlightDisease'
  | 'CornGrayLeafDisease'
  | 'WheatHealthyDisease'
  | 'WheatBrownDisease'
  | 'WheatYellowDisease';

export type DiseaseGuide = {
  id: string;
  cropId: CropId;
  name: string;
  /** Stable label returned by the vision model. */
  modelLabel: string;
  category: DiseaseCategory;
  summary: string;
  symptoms: string;
  cause: string;
  management: string;
  prevention: string;
  galleryRoute?: GalleryRoute;
};

export type CropInfo = {
  id: CropId;
  name: string;
  shortName: string;
  summary: string;
  icon: IconName;
  accent: string;
  tint: string;
  image?: ImageSourcePropType;
  guides: DiseaseGuide[];
};

export const CROPS: CropInfo[] = [
  {
    id: 'rice',
    name: 'Rice',
    shortName: 'Rice',
    summary: 'Blast, brown spot, bacterial blight, and gray leaf spot.',
    icon: 'leaf-outline',
    accent: colors.rice,
    tint: colors.riceSoft,
    image: require('../assets/images/Rice.jpg'),
    guides: [
      {
        id: 'rice-healthy',
        cropId: 'rice',
        name: 'Healthy Rice',
        modelLabel: 'Rice___Healthy',
        category: 'Healthy',
        summary:
          'Healthy rice grows upright with uniform green leaves, productive tillers, and well-filled grain.',
        symptoms:
          'Leaves are evenly green without spreading lesions or dead margins. Tillers stand well, panicles emerge normally, and grain filling is uniform.',
        cause:
          'No disease is involved. Balanced nutrition, reliable water management, and regular field scouting keep the crop vigorous.',
        management:
          'Continue balanced fertilization, maintain clean irrigation channels, and scout fields at least weekly, especially after rain or strong wind.',
        prevention:
          'Use certified seed of an adapted variety, avoid excess nitrogen, and keep field borders free of volunteer rice and weed hosts.',
        galleryRoute: 'RiceHealthyDisease',
      },
      {
        id: 'rice-blast',
        cropId: 'rice',
        name: 'Rice Blast',
        modelLabel: 'Rice___Leaf_Blast',
        category: 'Fungal',
        summary:
          'A destructive fungal disease that causes diamond-shaped leaf lesions and can also attack the neck of the panicle.',
        symptoms:
          'Leaf lesions are spindle or diamond shaped with gray centers and dark brown margins. Neck infection darkens the panicle base and can leave grains white and empty.',
        cause:
          'Magnaporthe oryzae spreads in warm, humid weather with frequent dew or rain. Dense growth and excess nitrogen increase susceptibility.',
        management:
          'Plant resistant varieties, correct excess nitrogen, and apply a recommended fungicide when extension guidance or local disease pressure justifies it.',
        prevention:
          'Use certified clean seed, avoid continuous flooding stress or drought stress, space the crop for airflow, and incorporate infected residue after harvest.',
        galleryRoute: 'RiceNickBlast',
      },
      {
        id: 'rice-brown-spot',
        cropId: 'rice',
        name: 'Rice Brown Spot',
        modelLabel: 'Rice___Brown_Spot',
        category: 'Fungal',
        summary:
          'A common seed- and residue-borne fungal disease that is often more severe in nutrient-stressed rice.',
        symptoms:
          'Small oval to circular brown spots appear on leaves, often with a gray center and yellow halo. Spots can merge, and seedlings may be weak or patchy.',
        cause:
          'Bipolaris oryzae builds up on infected seed and crop residue. Low soil fertility, potassium or silicon deficiency, and water stress make plants more vulnerable.',
        management:
          'Improve soil fertility based on a soil test, use tolerant varieties, and treat certified seed or apply a labeled fungicide when disease is established.',
        prevention:
          'Rotate away from continuous rice, incorporate residue, keep balanced potassium and silicon nutrition, and avoid drought stress during establishment.',
      },
      {
        id: 'rice-bacterial-leaf-blight',
        cropId: 'rice',
        name: 'Bacterial Leaf Blight',
        modelLabel: 'Rice___Bacterial_Leaf_Blight',
        category: 'Bacterial',
        summary:
          'A bacterial vascular disease that produces pale wavy stripes from leaf tips and can cause rapid wilting.',
        symptoms:
          'Yellow-green stripes run along leaf margins from the tip downward, later turning gray-white. Droplets of milky bacterial ooze may appear in humid mornings, and tillers may wilt.',
        cause:
          'Xanthomonas oryzae pv. oryzae survives in seed and residue and spreads through wind-driven rain, irrigation water, and wound sites.',
        management:
          'Grow resistant varieties, avoid excess nitrogen, drain the field when possible, and remove badly infected clumps. Bactericides are generally not reliable alone.',
        prevention:
          'Use clean seed, balanced fertilization, and avoid cutting or moving through wet foliage. Incorporate residue and rotate to a non-host crop.',
      },
      {
        id: 'rice-gray-leaf-spot',
        cropId: 'rice',
        name: 'Rice Gray Leaf Spot',
        modelLabel: 'Rice___Gray_Leaf_Spot',
        category: 'Fungal',
        summary:
          'A foliar fungal disease that produces narrow gray-brown lesions and is favored by humid, warm weather.',
        symptoms:
          'Small narrow grayish-brown lesions form parallel to the leaf veins, mainly on older leaves. Lesions enlarge and merge into dead patches that reduce photosynthesis.',
        cause:
          'Cercospora oryzae survives in residue and spreads in warm, humid conditions. Dense canopy and high nitrogen can intensify infection.',
        management:
          'Use resistant varieties, avoid excess nitrogen, improve airflow, and use a labeled fungicide when lesions are spreading rapidly.',
        prevention:
          'Rotate crops, dispose of infected residue, maintain balanced fertility, and avoid excessive plant density.',
        galleryRoute: 'RiceGrayLeafDisease',
      },
    ],
  },
  {
    id: 'wheat',
    name: 'Wheat',
    shortName: 'Wheat',
    summary: 'Brown rust, yellow rust, powdery mildew, and healthy growth.',
    icon: 'nutrition-outline',
    accent: colors.wheat,
    tint: colors.wheatSoft,
    image: require('../assets/images/Wheat.jpg'),
    guides: [
      {
        id: 'wheat-healthy',
        cropId: 'wheat',
        name: 'Healthy Wheat',
        modelLabel: 'Wheat___Healthy',
        category: 'Healthy',
        summary:
          'Healthy wheat has vigorous green foliage, sturdy stems, and evenly developing grain heads.',
        symptoms:
          'Leaves are uniformly green with no spreading pustules, powdery patches, or dark blotches. Heads emerge and fill evenly across the field.',
        cause:
          'No disease is present. An adapted variety, balanced nutrition, and good stand management support healthy growth.',
        management:
          'Keep scouting through tillering, heading, and grain fill. Avoid late excessive nitrogen and maintain suitable soil moisture.',
        prevention:
          'Rotate crops, use certified seed, choose locally adapted resistant varieties, and remove volunteer wheat that can carry rust.',
        galleryRoute: 'WheatHealthyDisease',
      },
      {
        id: 'wheat-brown-rust',
        cropId: 'wheat',
        name: 'Wheat Brown Rust',
        modelLabel: 'Wheat___Brown_Rust',
        category: 'Fungal',
        summary:
          'Also called leaf rust, this wind-borne fungal disease forms orange-brown pustules on wheat leaves.',
        symptoms:
          'Small round to oval orange-brown pustules are scattered over the upper leaf surface, often with a yellow halo. Powdered spores rub off on fingers, and severe infection dries leaves early.',
        cause:
          'Puccinia triticina spores travel long distances on wind and infect when leaves stay wet in moderate, humid weather.',
        management:
          'Plant resistant varieties, monitor from tillering onward, and apply a recommended fungicide early if rust is increasing and yield is at risk.',
        prevention:
          'Choose locally resistant varieties, avoid very late nitrogen, and break the green bridge by removing volunteer wheat and suitable alternative hosts.',
        galleryRoute: 'WheatBrownDisease',
      },
      {
        id: 'wheat-yellow-rust',
        cropId: 'wheat',
        name: 'Wheat Yellow Rust',
        modelLabel: 'Wheat___Yellow_Rust',
        category: 'Fungal',
        summary:
          'Also called stripe rust, this cool-weather fungus forms bright yellow pustules arranged in stripes.',
        symptoms:
          'Bright yellow powdery pustules line up between leaf veins, producing yellow dust that stains clothing. Severe infections yellow the whole leaf and stunt or reduce grain fill.',
        cause:
          'Puccinia striiformis f. sp. tritici spreads by wind and thrives in cool, humid weather with long dew periods.',
        management:
          'Use resistant varieties and act early on the first stripes. A recommended fungicide is most effective before the disease spreads across the canopy.',
        prevention:
          'Select locally adapted resistant varieties, avoid overly early sowing where it increases risk, and eliminate volunteer wheat.',
        galleryRoute: 'WheatYellowDisease',
      },
      {
        id: 'wheat-powdery-mildew',
        cropId: 'wheat',
        name: 'Wheat Powdery Mildew',
        modelLabel: 'Wheat___Powdery_Mildew',
        category: 'Fungal',
        summary:
          'A fungal disease that coats leaves and stems with white to gray powdery growth.',
        symptoms:
          'White to gray fluffy or powdery patches appear first on lower leaves and then spread upward. Under the growth, tissue turns yellow to brown and may dry prematurely.',
        cause:
          'Blumeria graminis f. sp. tritici develops in cool, humid weather with dense stands, shade, and lush growth from excess nitrogen.',
        management:
          'Use resistant varieties, reduce excess nitrogen, open the canopy where practical, and apply an effective fungicide if mildew is spreading on upper leaves.',
        prevention:
          'Rotate and manage residue, use certified seed, avoid excessive sowing rates and nitrogen, and monitor shaded, humid parts of the field first.',
      },
    ],
  },
  {
    id: 'corn',
    name: 'Corn / Maize',
    shortName: 'Corn',
    summary: 'Common rust, blight, gray leaf spot, and healthy growth.',
    icon: 'flower-outline',
    accent: colors.corn,
    tint: colors.cornSoft,
    image: require('../assets/images/Corn.jpg'),
    guides: [
      {
        id: 'corn-healthy',
        cropId: 'corn',
        name: 'Healthy Corn',
        modelLabel: 'Corn___Healthy',
        category: 'Healthy',
        summary:
          'Healthy corn has deep green leaves, strong stalks, well-developed ears, and no spreading lesions.',
        symptoms:
          'Leaves are evenly colored without expanding spots, pustules, or streaks. Stalks stand firmly and ears develop uniformly.',
        cause:
          'No disease is involved. Good nutrition, moisture management, and timely scouting support healthy corn.',
        management:
          'Continue balanced fertility and moisture management, and scout lower and upper leaves regularly during humid weather.',
        prevention:
          'Use adapted hybrids, rotate crops, manage crop residue, and avoid excess nitrogen and plant stress.',
        galleryRoute: 'CornHealthyDisease',
      },
      {
        id: 'corn-common-rust',
        cropId: 'corn',
        name: 'Corn Common Rust',
        modelLabel: 'Corn___Common_Rust',
        category: 'Fungal',
        summary:
          'A fungal disease that produces cinnamon-brown, powdery pustules on corn leaves.',
        symptoms:
          'Small cinnamon-brown to brick-red oval pustules form on both leaf surfaces and rupture to release powdery spores. Yellow halos may surround severe infections.',
        cause:
          'Puccinia sorghi spores arrive on wind and infect during cool to moderate weather with high humidity and long leaf wetness.',
        management:
          'Most field infections do not need treatment. If pustules cover upper leaves before tasseling, follow local thresholds and use a labeled fungicide.',
        prevention:
          'Plant adapted resistant hybrids, avoid late planting where rust pressure is high, and monitor fields after cool, humid periods.',
        galleryRoute: 'CornCommonRustDisease',
      },
      {
        id: 'corn-blight',
        cropId: 'corn',
        name: 'Corn Leaf Blight',
        modelLabel: 'Corn___Blight',
        category: 'Fungal',
        summary:
          'An umbrella for Northern and Southern corn leaf blight, two residue-borne fungal diseases with different lesions.',
        symptoms:
          'Northern corn leaf blight forms long gray-green to tan cigar-shaped lesions. Southern corn leaf blight tends to form smaller tan lesions with parallel edges on lower leaves.',
        cause:
          'Exserohilum turcicum causes Northern blight in cool, wet conditions; Bipolaris maydis causes Southern blight in warmer, wet weather. Both survive in corn residue.',
        management:
          'Grow resistant hybrids, manage residue through rotation or tillage where appropriate, and consider a labeled foliar fungicide when blight reaches upper leaves early.',
        prevention:
          'Rotate to a non-host, select hybrids with resistance to the blights common in your area, and reduce surface residue before susceptible corn.',
        galleryRoute: 'CornBlightDisease',
      },
      {
        id: 'corn-gray-leaf-spot',
        cropId: 'corn',
        name: 'Corn Gray Leaf Spot',
        modelLabel: 'Corn___Gray_Leaf_Spot',
        category: 'Fungal',
        summary:
          'A fungal disease with rectangular gray-brown lesions that are restricted by leaf veins.',
        symptoms:
          'Small rectangular gray to tan lesions with darker borders appear on lower leaves and move upward. Lesions follow veins and can merge, killing large leaf areas.',
        cause:
          'Cercospora zeae-maydis survives in corn residue and spreads during warm, humid weather with prolonged leaf wetness.',
        management:
          'Use resistant hybrids, rotate away from corn, reduce residue where practical, and use a labeled fungicide if lesions reach upper leaves during grain fill.',
        prevention:
          'Select hybrids with strong gray leaf spot resistance, rotate crops, and manage corn residue to reduce early inoculum.',
        galleryRoute: 'CornGrayLeafDisease',
      },
    ],
  },
  {
    id: 'barley',
    name: 'Barley',
    shortName: 'Barley',
    summary: 'Powdery mildew, net blotch, spot blotch, and healthy growth.',
    icon: 'leaf-outline',
    accent: '#B27A2B',
    tint: '#F8EEDB',
    image: require('../assets/images/crops/Barley.jpg'),
    guides: [
      {
        id: 'barley-healthy',
        cropId: 'barley',
        name: 'Healthy Barley',
        modelLabel: 'Barley___Healthy',
        category: 'Healthy',
        summary: 'Healthy barley has uniform green leaves, vigorous tillers, and evenly developing spikes.',
        symptoms: 'Leaves show no spreading blotches, pustules, or powdery patches. Spikes emerge and fill evenly across the field.',
        cause: 'No disease is involved. An adapted variety, balanced nutrients, and good establishment support healthy growth.',
        management: 'Scout regularly from tillering through grain fill and avoid late excess nitrogen.',
        prevention: 'Use certified seed, rotate crops, manage residue, and choose locally adapted resistant varieties.',
      },
      {
        id: 'barley-powdery-mildew',
        cropId: 'barley',
        name: 'Barley Powdery Mildew',
        modelLabel: 'Barley___Powdery_Mildew',
        category: 'Fungal',
        summary: 'A common fungal disease that covers barley leaves with white to gray powdery growth.',
        symptoms: 'White or gray powdery patches develop on leaves and sheaths. Tissue beneath turns yellow-brown and infected upper leaves may die early.',
        cause: 'Blumeria graminis f. sp. hordei spreads in cool, humid weather, dense stands, shade, and lush growth from excess nitrogen.',
        management: 'Use resistant varieties, reduce excess nitrogen, and apply a recommended fungicide if mildew is increasing on upper leaves.',
        prevention: 'Rotate crops, manage volunteer barley, avoid excessive seeding rates, and monitor shaded areas first.',
      },
      {
        id: 'barley-net-blotch',
        cropId: 'barley',
        name: 'Barley Net Blotch',
        modelLabel: 'Barley___Net_Blotch',
        category: 'Fungal',
        summary: 'A residue- and seed-borne fungus that produces dark net-like streaks or brown blotches on leaves.',
        symptoms: 'Dark brown lines form a net-like pattern within tan lesions, or brown oval blotches enlarge and merge. Heavily infected leaves yellow and die early.',
        cause: 'Pyrenophora teres survives in seed and stubble. Cool, wet weather and frequent rainfall favor infection.',
        management: 'Plant resistant varieties, use clean treated seed, rotate away from barley, and apply a labeled fungicide when disease is moving to upper leaves.',
        prevention: 'Use certified seed, manage infected stubble, rotate crops, and avoid planting highly susceptible varieties into barley residue.',
      },
      {
        id: 'barley-spot-blotch',
        cropId: 'barley',
        name: 'Barley Spot Blotch',
        modelLabel: 'Barley___Spot_Blotch',
        category: 'Fungal',
        summary: 'A fungal leaf disease with dark brown spots, often worse in warm, humid or stressed crops.',
        symptoms: 'Small dark brown oval to irregular spots develop yellow halos, enlarge, and merge. Severe infection kills lower leaves and can darken grain.',
        cause: 'Bipolaris sorokiniana survives in seed, soil, and residue and spreads in warm, humid weather. Stress, poor nutrition, and root disease increase severity.',
        management: 'Use clean treated seed, tolerant varieties, balanced fertility, and a labeled fungicide where upper-leaf infection is progressing.',
        prevention: 'Rotate crops, manage residue, reduce seed-borne inoculum, and avoid crop stress through good fertility and stand management.',
      },
    ],
  },
  {
    id: 'sorghum',
    name: 'Sorghum',
    shortName: 'Sorghum',
    summary: 'Anthracnose, rust, downy mildew, and healthy growth.',
    icon: 'flower-outline',
    accent: '#A9533E',
    tint: '#F9E8E1',
    image: require('../assets/images/crops/Sorghum.jpg'),
    guides: [
      {
        id: 'sorghum-healthy',
        cropId: 'sorghum',
        name: 'Healthy Sorghum',
        modelLabel: 'Sorghum___Healthy',
        category: 'Healthy',
        summary: 'Healthy sorghum has uniform green leaves, sturdy stalks, and well-exerted, even panicles.',
        symptoms: 'Leaves are free of spreading lesions and powdery pustules. Stalks and heads develop evenly without stunting.',
        cause: 'No disease is involved. Good field management and an adapted hybrid support healthy growth.',
        management: 'Scout after rain and during humid periods, maintain balanced fertility, and manage weed hosts around the field.',
        prevention: 'Use certified or clean treated seed, rotate crops, manage residue, and choose locally adapted resistant hybrids.',
      },
      {
        id: 'sorghum-anthracnose',
        cropId: 'sorghum',
        name: 'Sorghum Anthracnose',
        modelLabel: 'Sorghum___Anthracnose',
        category: 'Fungal',
        summary: 'A damaging fungal disease that produces oval lesions on leaves and can infect stalks and heads.',
        symptoms: 'Small circular to oval spots have dark margins and pale tan or gray centers. Lesions may follow the midrib and merge; dark fungal structures form in moist weather.',
        cause: 'Colletotrichum sublineola survives in seed and sorghum residue and spreads by rain splash in warm, humid weather.',
        management: 'Plant resistant hybrids, use treated seed, rotate, manage residue, and use a labeled fungicide when lesions are increasing on upper leaves.',
        prevention: 'Choose locally resistant hybrids, avoid planting into heavy infected residue, rotate crops, and control volunteer and weedy sorghum relatives.',
      },
      {
        id: 'sorghum-rust',
        cropId: 'sorghum',
        name: 'Sorghum Rust',
        modelLabel: 'Sorghum___Rust',
        category: 'Fungal',
        summary: 'A wind-borne fungus with small reddish-brown pustules on sorghum leaves.',
        symptoms: 'Small reddish-brown to purplish pustules rupture on leaf surfaces and release powdery spores. Heavy infection yellows leaves and can reduce grain fill.',
        cause: 'Puccinia purpurea spreads by wind and develops during warm, humid weather with long leaf wetness.',
        management: 'Grow resistant hybrids and use a recommended fungicide if pustules cover upper leaves before grain fill.',
        prevention: 'Select locally adapted resistant hybrids, avoid late planting where rust is common, and monitor the crop after humid weather.',
      },
      {
        id: 'sorghum-downy-mildew',
        cropId: 'sorghum',
        name: 'Sorghum Downy Mildew',
        modelLabel: 'Sorghum___Downy_Mildew',
        category: 'Oomycete',
        summary: 'A soil- and seed-borne downy mildew that causes pale leaf stripes and systemic stunting.',
        symptoms: 'Young leaves show pale yellow-green stripes and white downy growth on the underside, especially in humid mornings. Infected plants may be stunted or show shredded leaf tissue.',
        cause: 'Peronosclerospora sorghi survives as oospores in soil and infected seed. Warm, wet soil and poor drainage favor infection.',
        management: 'Use resistant hybrids and recommended seed treatment where the disease is known. Rogue infected plants and avoid moving infested soil.',
        prevention: 'Rotate with non-hosts, manage volunteers, improve drainage, and do not save seed from affected fields.',
      },
    ],
  },
  {
    id: 'pearl-millet',
    name: 'Pearl Millet',
    shortName: 'Millet',
    summary: 'Downy mildew, rust, blast, and healthy growth.',
    icon: 'leaf-outline',
    accent: '#B18A24',
    tint: '#F7F0D2',
    image: require('../assets/images/crops/PearlMillet.jpg'),
    guides: [
      {
        id: 'pearl-millet-healthy',
        cropId: 'pearl-millet',
        name: 'Healthy Pearl Millet',
        modelLabel: 'Pearl_Millet___Healthy',
        category: 'Healthy',
        summary: 'Healthy pearl millet has green leaves, strong tillers, and fully emerged grain-bearing heads.',
        symptoms: 'Leaves are evenly green without pale stripes or gray lesions. Heads emerge normally and contain grain rather than leafy malformations.',
        cause: 'No disease is involved. Adapted seed, balanced nutrition, and good establishment support healthy growth.',
        management: 'Scout during humid weather and keep the field free of volunteer millet and grassy weeds.',
        prevention: 'Use clean or treated seed of an adapted hybrid, rotate crops, and rogue any abnormal plants early.',
      },
      {
        id: 'pearl-millet-downy-mildew',
        cropId: 'pearl-millet',
        name: 'Pearl Millet Downy Mildew',
        modelLabel: 'Pearl_Millet___Downy_Mildew',
        category: 'Oomycete',
        summary: 'The most destructive pearl millet disease in many regions, causing systemic yellowing and green-ear symptoms.',
        symptoms: 'Seedlings show pale yellow leaves with white downy growth underneath. Later, floral parts may turn into leafy green structures called green ear, and plants are stunted.',
        cause: 'Sclerospora graminicola survives as oospores in soil and infects seed and young roots. Warm, wet soil favors infection.',
        management: 'Plant resistant hybrids, use recommended seed treatment, rogue infected plants early, and rotate with non-hosts.',
        prevention: 'Use certified resistant seed, avoid seed from affected crops, remove green-ear plants before oospores form, and rotate crops.',
      },
      {
        id: 'pearl-millet-rust',
        cropId: 'pearl-millet',
        name: 'Pearl Millet Rust',
        modelLabel: 'Pearl_Millet___Rust',
        category: 'Fungal',
        summary: 'A foliar rust that produces reddish-brown pustules and can cause premature leaf drying.',
        symptoms: 'Small reddish-brown to orange pustules appear on leaves, often on the underside, and rupture to release powdery spores. Severe infection dries leaves early.',
        cause: 'Puccinia substriata develops during warm, humid weather with dew or rain. Wind spreads spores between fields.',
        management: 'Use resistant varieties and consider a recommended fungicide if rust covers upper leaves during grain fill.',
        prevention: 'Choose locally adapted resistant varieties, avoid late planting where rust is frequent, and monitor after humid weather.',
      },
      {
        id: 'pearl-millet-blast',
        cropId: 'pearl-millet',
        name: 'Pearl Millet Blast',
        modelLabel: 'Pearl_Millet___Blast',
        category: 'Fungal',
        summary: 'A fungal disease producing gray spindle-shaped leaf lesions and neck infection under humid conditions.',
        symptoms: 'Leaves develop small gray-white spindle or diamond-shaped lesions with dark borders. Neck infection can darken the head base and prevent grain filling.',
        cause: 'Magnaporthe grisea spreads during cloudy, humid weather, especially with high nitrogen and dense growth.',
        management: 'Grow resistant varieties, avoid excess nitrogen, remove badly infected debris, and use a labeled fungicide when blast is spreading on upper leaves.',
        prevention: 'Use clean seed, balanced nutrition, suitable spacing, and crop rotation with residue management.',
      },
    ],
  },
  {
    id: 'soybean',
    name: 'Soybean',
    shortName: 'Soybean',
    summary: 'Rust, frogeye leaf spot, bacterial blight, Septoria brown spot, and healthy growth.',
    icon: 'ellipse-outline',
    accent: '#5C873D',
    tint: '#EAF3DB',
    image: require('../assets/images/crops/Soybean.jpg'),
    guides: [
      {
        id: 'soybean-healthy',
        cropId: 'soybean',
        name: 'Healthy Soybean',
        modelLabel: 'Soybean___Healthy',
        category: 'Healthy',
        summary: 'Healthy soybean has an even green canopy, unblemished expanding leaves, and well-filled pods.',
        symptoms: 'Leaves are uniform green without expanding rust pustules, angular water-soaked spots, or yellowing lower leaves. Canopy closure is even and plants hold pods well.',
        cause: 'No disease is involved. Good nodulation, balanced nutrition, and suitable soil moisture support healthy growth.',
        management: 'Scout lower and middle canopy regularly, especially during humid weather and reproductive growth.',
        prevention: 'Rotate crops, use treated certified seed, choose adapted varieties, and keep field drainage and fertility in good condition.',
      },
      {
        id: 'soybean-rust',
        cropId: 'soybean',
        name: 'Soybean Rust',
        modelLabel: 'Soybean___Rust',
        category: 'Fungal',
        summary: 'A wind-borne rust that can spread rapidly and cause early defoliation in susceptible soybean.',
        symptoms: 'Tiny tan to reddish-brown pustules form mainly on the underside of leaves and release spores. Upper surfaces show small angular yellow spots that may merge and cause early leaf drop.',
        cause: 'Phakopsora pachyrhizi spores travel long distances on wind and infect during warm, humid weather with prolonged leaf wetness.',
        management: 'Resistance alone may not be enough. Use preventive fungicides according to local rust alerts, growth stage, and extension guidance, and rotate modes of action.',
        prevention: 'Monitor disease forecasts, avoid very late planting where rust arrives early, manage volunteer soybeans, and choose varieties with available resistance.',
      },
      {
        id: 'soybean-frogeye-leaf-spot',
        cropId: 'soybean',
        name: 'Frogeye Leaf Spot',
        modelLabel: 'Soybean___Frogeye_Leaf_Spot',
        category: 'Fungal',
        summary: 'A humid-weather fungus with round spots that look like small eyes on expanding soybean leaves.',
        symptoms: 'Circular to angular spots have light gray or tan centers and narrow dark reddish-brown margins. A yellow halo may surround spots, which can merge on susceptible varieties.',
        cause: 'Cercospora sojina survives in seed and residue and spreads by rain splash during warm, humid weather.',
        management: 'Plant resistant varieties, rotate crops, manage residue, and use a labeled fungicide if spots are increasing on upper leaves. Rotate fungicide groups.',
        prevention: 'Use resistant varieties and clean seed, rotate away from soybean, and manage infected residue.',
      },
      {
        id: 'soybean-bacterial-blight',
        cropId: 'soybean',
        name: 'Soybean Bacterial Blight',
        modelLabel: 'Soybean___Bacterial_Blight',
        category: 'Bacterial',
        summary: 'A cool, wet-weather bacterial disease that causes angular leaf spots and tattered foliage.',
        symptoms: 'Small angular yellow-green water-soaked spots turn brown to black, often with a yellow halo. Lesions may drop out, making leaves look ragged.',
        cause: 'Pseudomonas savastanoi pv. glycinea survives in seed and residue. Cool, wet, windy weather spreads bacteria through rain splash and wounds.',
        management: 'Use clean seed and resistant varieties, avoid working among wet plants, and rotate crops. Copper products give limited control and must follow local labels.',
        prevention: 'Plant certified treated seed, rotate away from soybean, incorporate residue, and avoid overhead irrigation that spreads bacteria.',
      },
      {
        id: 'soybean-septoria-brown-spot',
        cropId: 'soybean',
        name: 'Soybean Brown Spot',
        modelLabel: 'Soybean___Septoria_Brown_Spot',
        category: 'Fungal',
        summary: 'Also called Septoria brown spot, this fungus starts on lower leaves and moves upward in humid weather.',
        symptoms: 'Small irregular dark brown spots appear on lower leaves, often with a yellow halo. Nearby tissue yellows and leaves may drop early, especially before pod fill.',
        cause: 'Septoria glycines survives in residue and splashes onto lower leaves during warm, wet weather. Low potassium and poor drainage may worsen it.',
        management: 'Rotate crops, manage residue, correct potassium according to soil tests, and use a labeled fungicide if disease reaches the upper canopy early.',
        prevention: 'Choose tolerant varieties, rotate away from soybean, bury or remove residue where practical, and maintain balanced fertility.',
      },
    ],
  },
  {
    id: 'groundnut',
    name: 'Groundnut / Peanut',
    shortName: 'Groundnut',
    summary: 'Early and late leaf spot, rust, and healthy growth.',
    icon: 'ellipse-outline',
    accent: '#9B6B32',
    tint: '#F6EAD7',
    image: require('../assets/images/crops/Groundnut.jpg'),
    guides: [
      {
        id: 'groundnut-healthy',
        cropId: 'groundnut',
        name: 'Healthy Groundnut',
        modelLabel: 'Groundnut___Healthy',
        category: 'Healthy',
        summary: 'Healthy groundnut has deep green foliage, steady flowering, and well-filled pods without leaf spots.',
        symptoms: 'Leaves are evenly green without dark spots, yellow halos, or orange pustules. Plants do not wilt unexpectedly and pods fill normally when lifted.',
        cause: 'No disease is involved. Good rotations, calcium availability for pegging, and balanced nutrition support healthy plants.',
        management: 'Scout lower and upper leaves during humid weather and maintain suitable soil moisture, calcium, and drainage.',
        prevention: 'Use certified seed, rotate away from groundnut and other legumes, manage residue, and avoid dense, weed-choked stands.',
      },
      {
        id: 'groundnut-early-leaf-spot',
        cropId: 'groundnut',
        name: 'Groundnut Early Leaf Spot',
        modelLabel: 'Groundnut___Early_Leaf_Spot',
        category: 'Fungal',
        summary: 'A common leaf spot that usually begins on older leaves with dark spots and bright yellow halos.',
        symptoms: 'Nearly circular dark brown to black spots often form first on the upper leaf surface and are surrounded by a yellow halo. Brown spore masses may appear on the underside.',
        cause: 'Passalora arachidicola survives in groundnut residue and volunteer plants. Warm, humid weather with rain or dew spreads spores.',
        management: 'Use resistant varieties, rotate crops, manage residue, and follow a locally recommended fungicide program when disease is present on lower leaves.',
        prevention: 'Rotate with cereals, bury or remove crop residue, control volunteer groundnut, and use clean seed.',
      },
      {
        id: 'groundnut-late-leaf-spot',
        cropId: 'groundnut',
        name: 'Groundnut Late Leaf Spot',
        modelLabel: 'Groundnut___Late_Leaf_Spot',
        category: 'Fungal',
        summary: 'A late-season leaf spot with very dark spots, often on the underside, that can cause heavy defoliation.',
        symptoms: 'Nearly circular dark brown to black spots form, frequently first on the lower leaf surface. Orange-brown spore masses may develop underneath, and severe infection strips leaves.',
        cause: 'Nothopassalora personata survives in residue and spreads during warm, humid weather with prolonged leaf wetness.',
        management: 'Plant resistant varieties, rotate and manage residue, and use recommended fungicides when spots are increasing before pod fill.',
        prevention: 'Use crop rotation, clean seed, resistant varieties, and timely sowing to avoid a stressed, late-maturing crop.',
      },
      {
        id: 'groundnut-rust',
        cropId: 'groundnut',
        name: 'Groundnut Rust',
        modelLabel: 'Groundnut___Rust',
        category: 'Fungal',
        summary: 'A warm, humid-weather rust that produces orange-red pustules and can defoliate groundnut.',
        symptoms: 'Small raised orange, rust-red, or brown pustules appear mainly on the underside of leaves, often with yellow halos on top. Heavy infection curls, yellows, and dries leaves.',
        cause: 'Puccinia arachidis spreads on wind during warm, humid weather and survives on volunteer groundnut and related hosts.',
        management: 'Grow resistant varieties and apply a recommended fungicide if pustules are spreading before pod fill.',
        prevention: 'Use resistant varieties, rotate crops, remove volunteer groundnut, and avoid very late planting where rust pressure is high.',
      },
    ],
  },
  {
    id: 'cotton',
    name: 'Cotton',
    shortName: 'Cotton',
    summary: 'Bacterial blight, Alternaria leaf spot, cotton leaf curl virus, and healthy growth.',
    icon: 'cloud-outline',
    accent: '#3F8296',
    tint: '#E2F0F4',
    image: require('../assets/images/crops/Cotton.jpg'),
    guides: [
      {
        id: 'cotton-healthy',
        cropId: 'cotton',
        name: 'Healthy Cotton',
        modelLabel: 'Cotton___Healthy',
        category: 'Healthy',
        summary: 'Healthy cotton has broad, evenly green leaves, normal square and boll development, and no leaf curling or vein damage.',
        symptoms: 'Leaves are flat and green without angular dark spots, mosaic yellowing, or thickened veins. Plants set squares and retain bolls normally.',
        cause: 'No disease is involved. Balanced nutrition, adequate moisture, and good pest management support healthy growth.',
        management: 'Scout leaves and bolls weekly, monitor whitefly and sucking pests, and avoid excess nitrogen.',
        prevention: 'Use certified seed of an adapted variety, rotate crops, manage weeds, and keep field records of pest and disease pressure.',
      },
      {
        id: 'cotton-bacterial-blight',
        cropId: 'cotton',
        name: 'Cotton Bacterial Blight',
        modelLabel: 'Cotton___Bacterial_Blight',
        category: 'Bacterial',
        summary: 'A seed- and residue-borne bacterium that causes angular leaf spots, black veins, and boll lesions.',
        symptoms: 'Small angular water-soaked leaf spots turn brown to black and may be limited by veins, often with a yellow halo. Black streaks can follow veins, and bolls develop sunken water-soaked lesions.',
        cause: 'Xanthomonas citri pv. malvacearum survives in seed and residue and spreads by rain splash and wind in warm, wet weather.',
        management: 'Grow resistant varieties, use acid-delinted certified seed where available, rotate crops, incorporate residue, and avoid moving through wet fields.',
        prevention: 'Do not save seed from infected crops, choose resistant varieties, sanitize equipment, and rotate away from cotton residue.',
      },
      {
        id: 'cotton-alternaria-leaf-spot',
        cropId: 'cotton',
        name: 'Cotton Alternaria Leaf Spot',
        modelLabel: 'Cotton___Alternaria_Leaf_Spot',
        category: 'Fungal',
        summary: 'A fungal leaf disease with round brown spots and concentric rings, often worse in stressed or aging crops.',
        symptoms: 'Small circular brown spots enlarge and show dark concentric rings with a yellow halo. Severe infection causes yellowing, dry spots, and premature leaf drop.',
        cause: 'Alternaria species spread in warm, humid weather and on senescing tissue. Low potassium, drought, or nutrient stress increases susceptibility.',
        management: 'Correct potassium and other deficiencies, maintain even moisture, use tolerant varieties, and apply a labeled fungicide if spots are spreading on upper leaves.',
        prevention: 'Rotate crops, manage residue, keep balanced nutrition, and avoid late-season stress that speeds leaf aging.',
      },
      {
        id: 'cotton-leaf-curl-virus',
        cropId: 'cotton',
        name: 'Cotton Leaf Curl Virus',
        modelLabel: 'Cotton___Cotton_Leaf_Curl_Virus',
        category: 'Viral',
        summary: 'A whitefly-transmitted virus causing curled, thickened leaves and stunted cotton growth.',
        symptoms: 'Leaves curl upward or downward, veins thicken, and cup-shaped enations may appear underneath. Plants are stunted, internodes shorten, and boll number and size fall.',
        cause: 'Cotton leaf curl disease is associated with begomoviruses transmitted by whitefly, Bemisia tabaci. Warm weather and whitefly outbreaks drive spread.',
        management: 'Plant resistant or tolerant varieties where available, monitor whiteflies, manage alternative weed hosts, and use integrated vector control. No treatment cures an infected plant.',
        prevention: 'Choose locally recommended tolerant varieties, avoid late sowing that overlaps high whitefly pressure, protect seedlings, and control volunteers and weed hosts.',
      },
    ],
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    shortName: 'Sugarcane',
    summary: 'Brown rust, yellow spot, red rot, smut, and healthy growth.',
    icon: 'leaf-outline',
    accent: '#3E8361',
    tint: '#E1F0E7',
    image: require('../assets/images/crops/Sugarcane.jpg'),
    guides: [
      {
        id: 'sugarcane-healthy',
        cropId: 'sugarcane',
        name: 'Healthy Sugarcane',
        modelLabel: 'Sugarcane___Healthy',
        category: 'Healthy',
        summary: 'Healthy sugarcane produces vigorous, evenly green stools with firm stalks and normal internode growth.',
        symptoms: 'Leaves are green without spreading pustules, yellow spotting, or sudden top drying. Stalks remain firm and internodes are uniform.',
        cause: 'No disease is involved. Healthy planting material, good drainage, balanced nutrition, and timely irrigation support growth.',
        management: 'Scout stools during humid weather and inspect stalks when leaves suddenly wilt or yellow.',
        prevention: 'Plant disease-free seed cane, rotate crops, sanitize cutting tools, and avoid waterlogging.',
      },
      {
        id: 'sugarcane-brown-rust',
        cropId: 'sugarcane',
        name: 'Sugarcane Brown Rust',
        modelLabel: 'Sugarcane___Brown_Rust',
        category: 'Fungal',
        summary: 'A fungal leaf disease with small elongated orange-brown pustules and yellow halos.',
        symptoms: 'Small elongated orange-brown pustules form on both leaf surfaces, often with yellow halos. Pustules can merge and turn dark, and severe infection dries older leaves.',
        cause: 'Puccinia melanocephala spreads by wind during warm, humid weather with moderate temperatures and long leaf wetness.',
        management: 'Plant resistant varieties, avoid excess nitrogen, and use a locally recommended fungicide only where rust is severe on young cane.',
        prevention: 'Choose resistant varieties, use disease-free setts, avoid excess nitrogen, and monitor after humid weather.',
      },
      {
        id: 'sugarcane-yellow-spot',
        cropId: 'sugarcane',
        name: 'Sugarcane Yellow Spot',
        modelLabel: 'Sugarcane___Yellow_Spot',
        category: 'Fungal',
        summary: 'A fungal disease favored by warm, wet weather and dense foliage, producing small yellow spots that enlarge and change color.',
        symptoms: 'Small yellow, yellowish-brown, or reddish spots appear on leaves and may develop pale centers with yellow halos. Heavy infection produces large dead patches and early drying of older leaves.',
        cause: 'The fungus survives in sugarcane residue and spreads during warm, humid weather with prolonged leaf wetness and dense canopy.',
        management: 'Use resistant varieties, avoid excess nitrogen, manage residue, and consider a labeled fungicide if spots are spreading rapidly on upper leaves.',
        prevention: 'Plant resistant varieties, use clean seed cane, rotate, manage volunteer cane, and keep fields well drained.',
      },
      {
        id: 'sugarcane-red-rot',
        cropId: 'sugarcane',
        name: 'Sugarcane Red Rot',
        modelLabel: 'Sugarcane___Red_Rot',
        category: 'Fungal',
        summary: 'A serious stalk disease that discolors internal tissue red and gives affected cane a sour, alcoholic smell.',
        symptoms: 'Top leaves yellow, wilt, and dry while other stools remain green. Split stalks show reddish discoloration crossed by white patches, often with sour odor and hollow tissue.',
        cause: 'Colletotrichum falcatum enters through setts, wounds, or insect damage and is favored by waterlogging and stress. Infected seed cane spreads the fungus.',
        management: 'Plant resistant, disease-free seed cane; rogue and destroy infected stools; avoid waterlogging; rotate away from sugarcane; and do not ratoon affected clumps.',
        prevention: 'Use certified clean planting material, treat setts with hot water where recommended, sanitize tools, and rotate with non-host crops.',
      },
      {
        id: 'sugarcane-smut',
        cropId: 'sugarcane',
        name: 'Sugarcane Smut',
        modelLabel: 'Sugarcane___Smut',
        category: 'Fungal',
        summary: 'A systemic fungal disease that replaces the growing point with a long silvery-black whip of spores.',
        symptoms: 'A whip-like structure grows from the top of infected shoots, initially covered by a silvery membrane and later exposing black powdery spores. Plants are stunted, thin, and may produce many grassy tillers.',
        cause: 'Sporisorium scitamineum survives in infected seed cane and spreads when wind carries smut spores to buds or wounds.',
        management: 'Rogue whips before they split and release spores, destroy infected material, plant resistant varieties, and disinfect cutting tools.',
        prevention: 'Use healthy setts, choose resistant varieties, avoid ratooning affected stools, sanitize tools, and inspect planting material before use.',
      },
    ],
  },
  {
    id: 'potato',
    name: 'Potato',
    shortName: 'Potato',
    summary: 'Late blight, early blight, Septoria leaf spot, and healthy growth.',
    icon: 'ellipse-outline',
    accent: '#8B6D42',
    tint: '#F1EADF',
    image: require('../assets/images/crops/Potato.jpg'),
    guides: [
      {
        id: 'potato-healthy',
        cropId: 'potato',
        name: 'Healthy Potato',
        modelLabel: 'Potato___Healthy',
        category: 'Healthy',
        summary: 'Healthy potato plants carry evenly green compound leaves and show no expanding blight lesions.',
        symptoms: 'Leaves are uniform green without water-soaked patches, dark target spots, or spreading yellowing. Stems stand well and new growth is normal.',
        cause: 'No disease is involved. Certified seed tubers, good hilling, even moisture, and balanced nutrition support healthy growth.',
        management: 'Scout after rain or irrigation, especially in humid weather, and keep foliage dry where possible.',
        prevention: 'Use certified seed potatoes, rotate away from solanaceous crops, manage cull piles, and keep fertility and irrigation balanced.',
      },
      {
        id: 'potato-late-blight',
        cropId: 'potato',
        name: 'Potato Late Blight',
        modelLabel: 'Potato___Late_Blight',
        category: 'Oomycete',
        summary: 'A fast-moving oomycete disease that can destroy foliage and tubers within days under cool, wet conditions.',
        symptoms: 'Irregular water-soaked pale green to dark brown or black lesions enlarge quickly, sometimes with pale margins. White fuzzy growth appears underneath in humid weather, and foliage can collapse with a distinctive odor.',
        cause: 'Phytophthora infestans spreads by wind and water in cool, humid weather with prolonged wet leaves and nights around 10-20 C.',
        management: 'Use resistant varieties and certified seed, begin a locally recommended fungicide program before conditions become favorable, and destroy infected foliage and cull piles. Act immediately because spread can be rapid.',
        prevention: 'Monitor blight forecasts, avoid overhead irrigation late in the day, space rows for drying, rotate crops, and bury or remove cull potatoes.',
      },
      {
        id: 'potato-early-blight',
        cropId: 'potato',
        name: 'Potato Early Blight',
        modelLabel: 'Potato___Early_Blight',
        category: 'Fungal',
        summary: 'A common fungal disease with dark target-like rings, usually beginning on older, stressed leaves.',
        symptoms: 'Small dark brown to black spots enlarge into target-like rings with a yellow halo, mainly on lower older leaves. Severe infection dries and drops leaves prematurely.',
        cause: 'Alternaria solani survives in plant debris and spreads in warm, humid weather. Alternating wet and dry periods, poor nutrition, and aging foliage increase severity.',
        management: 'Maintain balanced nutrition and irrigation, use tolerant varieties, and apply a labeled fungicide when spots are increasing on upper leaves.',
        prevention: 'Rotate crops, manage residue, avoid excessive nitrogen late in the season, and keep plants vigorous without overwatering.',
      },
      {
        id: 'potato-septoria-leaf-spot',
        cropId: 'potato',
        name: 'Potato Septoria Leaf Spot',
        modelLabel: 'Potato___Septoria_Leaf_Spot',
        category: 'Fungal',
        summary: 'A humid-weather fungus that produces small gray-brown spots with dark margins, usually starting low in the canopy.',
        symptoms: 'Small brown to gray spots with dark borders and lighter centers appear on lower leaves. Tiny black dots may be visible inside spots, and heavily infected leaves yellow and drop.',
        cause: 'Septoria species survive in potato residue and other hosts and spread by rain splash during warm, wet weather.',
        management: 'Rotate crops, manage residue, avoid overhead irrigation, and apply a labeled fungicide if spots are spreading into the upper canopy.',
        prevention: 'Use clean seed, rotate away from potato and related hosts, remove volunteer plants, and allow foliage to dry quickly.',
      },
    ],
  },
  {
    id: 'tomato',
    name: 'Tomato',
    shortName: 'Tomato',
    summary: 'Late blight, early blight, Septoria leaf spot, bacterial spot, leaf curl virus, and healthy growth.',
    icon: 'flower-outline',
    accent: '#C54A3D',
    tint: '#FBE6E1',
    image: require('../assets/images/crops/Tomato.jpg'),
    guides: [
      {
        id: 'tomato-healthy',
        cropId: 'tomato',
        name: 'Healthy Tomato',
        modelLabel: 'Tomato___Healthy',
        category: 'Healthy',
        summary: 'Healthy tomato plants have evenly green leaves, strong new growth, and normal flowering and fruit set.',
        symptoms: 'Leaves are flat, uniformly green, and free of expanding spots, yellow margins, or powdery growth. Stems are sturdy and new growth is not curled or stunted.',
        cause: 'No disease is involved. Staking, even water, balanced nutrition, and good airflow support healthy growth.',
        management: 'Scout new growth and lower leaves regularly, water at the base, and keep foliage dry where possible.',
        prevention: 'Use certified seed or transplants, rotate away from tomato and related crops, sanitize stakes and tools, and control weeds around the plot.',
      },
      {
        id: 'tomato-late-blight',
        cropId: 'tomato',
        name: 'Tomato Late Blight',
        modelLabel: 'Tomato___Late_Blight',
        category: 'Oomycete',
        summary: 'A rapidly spreading oomycete disease of cool, wet weather that can kill leaves, stems, and fruit.',
        symptoms: 'Large irregular water-soaked gray-green to dark brown lesions spread quickly from leaf tips and edges. White fuzzy growth may appear on the underside in humid conditions, and fruit develops firm brown blotches.',
        cause: 'Phytophthora infestans spreads by wind and splashing water in cool, humid weather with long leaf wetness.',
        management: 'Remove and destroy infected plants promptly, improve airflow, avoid overhead watering, and follow a local preventive fungicide program for susceptible tomatoes.',
        prevention: 'Use resistant varieties where available, keep foliage dry, space plants for airflow, avoid nearby infected potatoes or tomatoes, and monitor wet-weather forecasts.',
      },
      {
        id: 'tomato-early-blight',
        cropId: 'tomato',
        name: 'Tomato Early Blight',
        modelLabel: 'Tomato___Early_Blight',
        category: 'Fungal',
        summary: 'A common fungal disease with dark concentric rings on older tomato leaves.',
        symptoms: 'Small dark brown spots enlarge into target-like rings, often with a yellow area around them. Lower leaves yellow and drop first; stems and fruit can also develop dark, sunken spots.',
        cause: 'Alternaria solani survives in tomato-family residue and soil. Warm, humid weather and alternating wet and dry conditions favor it, especially on stressed plants.',
        management: 'Remove affected lower leaves, stake plants for airflow, maintain balanced nutrition and even water, and use a labeled fungicide if spots continue upward.',
        prevention: 'Rotate away from tomato, potato, and eggplant, mulch soil to reduce splash, use clean seed or transplants, and avoid overhead irrigation.',
      },
      {
        id: 'tomato-septoria-leaf-spot',
        cropId: 'tomato',
        name: 'Tomato Septoria Leaf Spot',
        modelLabel: 'Tomato___Septoria_Leaf_Spot',
        category: 'Fungal',
        summary: 'A very common fungal disease with small spots and dark dots in their centers, spreading upward from lower leaves.',
        symptoms: 'Small circular spots have gray to tan centers, dark margins, and tiny black dots in the middle. Lower leaves yellow, dry, and drop, exposing fruit to sunscald.',
        cause: 'Septoria lycopersici survives in residue and on solanaceous weeds and spreads by rain or overhead irrigation during warm, wet weather.',
        management: 'Remove diseased lower leaves, mulch to reduce splash, water at soil level, improve airflow, and apply a labeled fungicide when spots are increasing.',
        prevention: 'Rotate crops, sanitize stakes and tools, remove volunteer tomatoes and nightshade weeds, and avoid crowding plants.',
      },
      {
        id: 'tomato-bacterial-spot',
        cropId: 'tomato',
        name: 'Tomato Bacterial Spot',
        modelLabel: 'Tomato___Bacterial_Spot',
        category: 'Bacterial',
        summary: 'A warm, wet-weather bacterial disease causing dark greasy leaf spots and scabby fruit lesions.',
        symptoms: 'Small water-soaked yellow-green spots turn dark brown to black, often with a yellow halo and slightly greasy look. Spots may merge; fruit develops small raised or scabby dark lesions.',
        cause: 'Several Xanthomonas species survive in seed and residue and spread by rain splash, overhead irrigation, and handling of wet plants.',
        management: 'Use disease-free seed or transplants, resistant varieties where available, drip irrigation, and copper-based programs only as directed by local guidance. Avoid working with wet plants.',
        prevention: 'Rotate away from tomato and pepper, sanitize tools and stakes, remove crop residue, and do not save seed from affected fruit.',
      },
      {
        id: 'tomato-yellow-leaf-curl-virus',
        cropId: 'tomato',
        name: 'Tomato Yellow Leaf Curl Virus',
        modelLabel: 'Tomato___Yellow_Leaf_Curl_Virus',
        category: 'Viral',
        summary: 'A whitefly-transmitted virus that causes yellow, upward-curled new leaves and severe stunting.',
        symptoms: 'Young leaves turn yellow at the margins and curl upward into cups. New growth is stunted, internodes are short, flowers may drop, and fruit set is greatly reduced.',
        cause: 'Tomato yellow leaf curl virus is transmitted by silverleaf whitefly, Bemisia tabaci. Warm weather and abundant whiteflies drive outbreaks; infected transplants bring the virus in.',
        management: 'Remove infected plants early, protect young plants from whiteflies with nets or recommended integrated controls, and manage weed hosts. No treatment cures a virus-infected plant.',
        prevention: 'Plant resistant or tolerant varieties, use virus-free transplants, avoid growing near infected volunteer tomatoes, and monitor whiteflies from transplanting onward.',
      },
    ],
  },
];

export const ALL_GUIDES: DiseaseGuide[] = CROPS.flatMap((crop) => crop.guides);

export const getCropById = (cropId: CropId): CropInfo => {
  const crop = CROPS.find((item) => item.id === cropId);
  if (!crop) {
    throw new Error(`Unknown crop: ${cropId}`);
  }
  return crop;
};

export const getDiseaseById = (diseaseId: string): DiseaseGuide | undefined =>
  ALL_GUIDES.find((guide) => guide.id === diseaseId);

export const getDiseaseByModelLabel = (modelLabel: string): DiseaseGuide | undefined =>
  ALL_GUIDES.find((guide) => guide.modelLabel === modelLabel);

export const getGalleryRouteForDisease = (
  diseaseId: string,
): keyof RootStackParamList | undefined => getDiseaseById(diseaseId)?.galleryRoute;
