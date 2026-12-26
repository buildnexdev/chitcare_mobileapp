import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, ClipPath, Defs, Image } from 'react-native-svg';

const logo = require('../assets/logo.png');

function Emblem({ size }: { size: number }) {
  const clipId = `chit-emblem-${Math.round(size)}`;
  const zoom = size * 2.35;
  const r = size / 2 - 1.5;

  return (
    <Svg width={size} height={size}>
      <Defs>
        <ClipPath id={clipId}>
          <Circle cx={size / 2} cy={size / 2} r={r} />
        </ClipPath>
      </Defs>
      <Image
        href={logo}
        width={zoom}
        height={zoom}
        x={-(zoom - size) / 2}
        y={-size * 0.18}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#e8c547"
        strokeWidth={2.5}
      />
    </Svg>
  );
}

export function BrandLogo({
  variant = 'lockup',
  size = 180,
}: {
  variant?: 'lockup' | 'mark';
  size?: number;
}) {
  if (variant === 'mark') {
    return <Emblem size={size} />;
  }

  const titleSize = Math.round(size * 0.155);
  const tagSize = Math.max(10, Math.round(size * 0.068));

  return (
    <View style={styles.lockup}>
      <Emblem size={size} />
      <Text style={[styles.title, { fontSize: titleSize, lineHeight: titleSize + 6 }]}>
        <Text style={styles.chit}>Chit </Text>
        <Text style={styles.solution}>Solution</Text>
      </Text>
      <Text style={[styles.tag, { fontSize: tagSize, letterSpacing: 2.4 }]}>CHIT FUND ERP</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  lockup: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  title: {
    marginTop: 10,
    fontWeight: '800',
    textAlign: 'center',
  },
  chit: {
    color: '#ffffff',
    fontWeight: '800',
  },
  solution: {
    color: '#e8c547',
    fontWeight: '800',
  },
  tag: {
    marginTop: 4,
    color: 'rgba(255,255,255,0.82)',
    fontWeight: '700',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
