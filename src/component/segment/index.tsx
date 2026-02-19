import { AppStyle, Colors } from '@scr/theme';
import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
  Animated,
} from 'react-native';

type SegmentedControlProps = {
  options: string[];
  selectedOption: string;
  onOptionPress?: (option: string) => void;
};

const SegmentedControl: React.FC<SegmentedControlProps> = React.memo(
  ({ options, selectedOption, onOptionPress }) => {
    const { width: windowWidth } = useWindowDimensions();
    const internalPadding = 20;
    const segmentedControlWidth = windowWidth - 40;
    const itemWidth = (segmentedControlWidth - internalPadding) / options.length;

    const animatedValue = useRef(new Animated.Value(0)).current;

    // Update animated value when selectedOption changes
    useEffect(() => {
      const index = options.indexOf(selectedOption);
      Animated.timing(animatedValue, {
        toValue: index * itemWidth + internalPadding / 2,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }, [selectedOption, options, itemWidth]);

    return (
      <View
        style={[
          styles.container,
          {
            width: segmentedControlWidth,
            borderRadius: 20,
            paddingLeft: internalPadding / 2,
          },
        ]}
      >
        <Animated.View
          style={[
            {
              width: itemWidth,
              left: animatedValue,
            },
            styles.activeBox,
          ]}
        />
        {options.map((option) => (
          <TouchableOpacity
            onPress={() => {
              onOptionPress?.(option);
            }}
            key={option}
            style={[
              {
                width: itemWidth,
              },
              styles.labelContainer,
            ]}
          >
            <Text style={styles.label}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    ...AppStyle.FlexBox.rowspacebetween,
    height: 60,

  },
  activeBox: {
    position: 'absolute',
    borderRadius: 100,
    borderBottomWidth: 3,
    borderColor: Colors.ButtonColor,
    bottom: '10%',
    width: '50%'
  },
  labelContainer: {
    ...AppStyle.FlexBox.center,
  },
  label: {
    ...AppStyle.Fonts.f14,
    color: Colors.black

  },
});

export default SegmentedControl;
