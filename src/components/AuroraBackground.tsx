import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AuroraTheme } from '../theme/auroraTheme';

interface AuroraBackgroundProps {
  theme: AuroraTheme;
  children: React.ReactNode;
}

export const AuroraBackground: React.FC<AuroraBackgroundProps> = ({ theme, children }) => {
  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundBase }]}>
      {/* Soft Aurora Mesh Blobs */}
      <View
        pointerEvents="none"
        style={[styles.blob, styles.blobTopLeft, { backgroundColor: theme.auroraBlobs.sky }]}
      />
      <View
        pointerEvents="none"
        style={[styles.blob, styles.blobTopRight, { backgroundColor: theme.auroraBlobs.pink }]}
      />
      <View
        pointerEvents="none"
        style={[styles.blob, styles.blobBottom, { backgroundColor: theme.auroraBlobs.mint }]}
      />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  blobTopLeft: {
    width: 320,
    height: 320,
    top: -80,
    left: -90,
  },
  blobTopRight: {
    width: 300,
    height: 300,
    top: 90,
    right: -110,
  },
  blobBottom: {
    width: 340,
    height: 340,
    bottom: -90,
    left: 20,
  },
});
