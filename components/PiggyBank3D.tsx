import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Ellipse, G, Rect } from 'react-native-svg';

interface PiggyBank3DProps {
  savingsPercentage?: number;
}

export const PiggyBank3D: React.FC<PiggyBank3DProps> = () => {
  const piggyColor = '#FFB6C1';

  return (
    <View style={styles.container}>
      <View style={styles.piggyContainer}>
        <Svg width={200} height={180} viewBox="0 0 200 180">
          <Ellipse cx="100" cy="150" rx="40" ry="10" fill="#000000" opacity="0.1" />

          <G>
            <Ellipse cx="80" cy="135" rx="8" ry="22" fill={piggyColor} />
            <Circle cx="80" cy="150" r="6" fill="#C71585" />
            <Ellipse cx="100" cy="135" rx="8" ry="22" fill={piggyColor} />
            <Circle cx="100" cy="150" r="6" fill="#C71585" />
          </G>

          <Ellipse cx="100" cy="100" rx="45" ry="35" fill={piggyColor} />

          <G>
            <Ellipse cx="120" cy="130" rx="9" ry="24" fill={piggyColor} />
            <Circle cx="120" cy="147" r="7" fill="#C71585" />
            <Ellipse cx="140" cy="130" rx="9" ry="24" fill={piggyColor} />
            <Circle cx="140" cy="147" r="7" fill="#C71585" />
          </G>

          <Path d="M 60 95 Q 50 92 48 88 Q 46 85 47 83" stroke={piggyColor} strokeWidth="4" fill="none" strokeLinecap="round" />

          <Circle cx="150" cy="85" r="32" fill={piggyColor} />

          <Ellipse cx="170" cy="90" rx="20" ry="16" fill={piggyColor} />
          <Ellipse cx="170" cy="90" rx="16" ry="12" fill="#FF1493" />
          <Ellipse cx="165" cy="90" rx="4" ry="5" fill="#C71585" />
          <Ellipse cx="175" cy="90" rx="4" ry="5" fill="#C71585" />

          <G>
            <Ellipse cx="135" cy="65" rx="12" ry="18" fill={piggyColor} />
            <Ellipse cx="135" cy="65" rx="7" ry="11" fill="#FF1493" />
            <Ellipse cx="160" cy="62" rx="12" ry="18" fill={piggyColor} />
            <Ellipse cx="160" cy="62" rx="7" ry="11" fill="#FF1493" />
          </G>

          <G>
            <Circle cx="142" cy="78" r="6" fill="#FFFFFF" />
            <Circle cx="143" cy="78" r="4" fill="#000000" />
            <Circle cx="152" cy="75" r="6" fill="#FFFFFF" />
            <Circle cx="153" cy="75" r="4" fill="#000000" />
          </G>

          <Path d="M 145 88 Q 147 90 150 88" stroke="#C71585" strokeWidth="2" fill="none" strokeLinecap="round" />

          <Rect x="95" y="75" width="25" height="4" rx="2" fill="#C71585" />
        </Svg>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
  },
  piggyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});