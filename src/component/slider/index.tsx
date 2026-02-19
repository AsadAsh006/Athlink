import images from '@scr/assets/images';
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ViewToken,

} from 'react-native';

const { width, height } = Dimensions.get('window');

interface Slide {
  image: keyof typeof images;
  title: string;
  subtitle: string;
  buttonText: string;
}

const slides: Slide[] = [
  {
    image: 'onBoarding1',
    title: 'Meet',
    subtitle: 'Level up your game. Connect with athletes from every sport.',
    buttonText: 'Get Started'
  },
  {
    image: 'onBoarding2',
    title: 'Connect',
    subtitle: 'Find your training squad. Share sweat, goals, and victories.',
    buttonText: 'Learn More'
  },
  {
    image: 'onBoarding3',
    title: 'Get Your Game On',
    subtitle: 'Unleash your potential. Train smarter, compete harder.',
    buttonText: 'Sign Up'
  },
];

interface OnboardingSliderProps {
  onButtonPress: () => void;
}

const OnboardingSlider: React.FC<OnboardingSliderProps> = ({ onButtonPress }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const flatListRef = useRef<FlatList<Slide>>(null);

  // Adjust the handler to match the type of `onViewableItemsChanged`
  const handleViewableItemsChanged = ({ viewableItems }: { viewableItems: ViewToken<Slide>[]; changed: ViewToken<Slide>[] }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index || 0);
    }
  };

  const handleButtonPress = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      onButtonPress();
    }
  };

  const renderItem = ({ item, index }: { item: Slide; index: number }) => (
    <View style={styles.slide}>

      <ImageBackground
        source={images[item.image]}
        style={styles.imageBackground}
        imageStyle={{
          resizeMode: 'cover' // works only here!
        }}
      >
        <View style={styles.overlay}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>


        </View>
      </ImageBackground>
    </View >
  );

  return (
    <View style={styles.container}>

      <FlatList
        data={slides}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        pagingEnabled
        onViewableItemsChanged={handleViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        showsHorizontalScrollIndicator={false}
        ref={flatListRef}
      />
      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex && styles.activeDot,
            ]}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleButtonPress}>
        <Text style={styles.buttonText}>
          {currentIndex < slides.length - 1 ? 'Next' : 'Continue'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },

  slide: {
    width: width,
    height: height,
  },
  imageBackground: {
    flex: 1,
    width: width,
    height: '110%'

  },
  overlay: {

    height: '110%',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center'

  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 250

  },
  subtitle: {
    color: 'white',
    fontSize: 18,
    lineHeight: 27,
    fontWeight: '400',
    textAlign: 'center',
    fontFamily: 'Montserrat',
    marginVertical: 20,
    paddingHorizontal: 20,

  },
  button: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    backgroundColor: 'red',
    padding: 10,
    marginHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
  pagination: {
    position: 'absolute',
    bottom: 130,
    left: 0,
    right: 0,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  dot: {
    backgroundColor: 'white',
    // backgroundColor: 'rgba(255,255,255,0.5)',
    width: 16,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 3,
  },
  activeDot: {
    backgroundColor: 'red',
    width: 36,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 3,
  },
});

export default OnboardingSlider;
