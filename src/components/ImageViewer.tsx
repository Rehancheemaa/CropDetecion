import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

type ImageViewerProps = {
  imageUrls: { url: string }[];
  onSwipeDown?: () => void;
  enableSwipeDown?: boolean;
};

type TouchPoint = { pageX: number; pageY: number };

const distanceBetween = (touches: readonly TouchPoint[]) => {
  const [first, second] = touches;
  return Math.hypot(second.pageX - first.pageX, second.pageY - first.pageY);
};

const midpointBetween = (touches: readonly TouchPoint[]) => {
  const [first, second] = touches;
  return {
    x: (first.pageX + second.pageX) / 2,
    y: (first.pageY + second.pageY) / 2,
  };
};

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum);

/**
 * Lightweight full-screen leaf image viewer with pinch-to-zoom, panning while zoomed,
 * and swipe-down-to-close. It only uses React Native APIs, so it works in Expo Go and
 * in production development builds without an unmaintained native image-viewer module.
 */
const ImageViewer = ({ imageUrls, onSwipeDown, enableSwipeDown = false }: ImageViewerProps) => {
  const windowSize = useWindowDimensions();
  const windowRef = useRef(windowSize);
  windowRef.current = windowSize;
  const scale = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const current = useRef({ scale: 1, x: 0, y: 0 });
  const gesture = useRef({
    mode: 'none' as 'none' | 'pan' | 'pinch' | 'swipe',
    startDistance: 0,
    startScale: 1,
    startX: 0,
    startY: 0,
    startCenterX: 0,
    startCenterY: 0,
  });
  const swipeDownRef = useRef(onSwipeDown);
  const allowSwipeDownRef = useRef(enableSwipeDown);

  useEffect(() => {
    swipeDownRef.current = onSwipeDown;
    allowSwipeDownRef.current = enableSwipeDown;
  }, [enableSwipeDown, onSwipeDown]);

  const reset = (animated = true) => {
    current.current = { scale: 1, x: 0, y: 0 };
    gesture.current.mode = 'none';
    if (!animated) {
      scale.setValue(1);
      translateX.setValue(0);
      translateY.setValue(0);
      return;
    }
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
      Animated.spring(translateX, { toValue: 0, useNativeDriver: true }),
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true }),
    ]).start();
  };

  useEffect(() => {
    reset(false);
    return () => {
      scale.stopAnimation();
      translateX.stopAnimation();
      translateY.stopAnimation();
    };
    // The animated values are stable refs for the lifetime of this viewer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageUrls[0]?.url]);

  const beginPinch = (touches: readonly TouchPoint[]) => {
    const center = midpointBetween(touches);
    gesture.current = {
      mode: 'pinch',
      startDistance: Math.max(distanceBetween(touches), 1),
      startScale: current.current.scale,
      startX: current.current.x,
      startY: current.current.y,
      startCenterX: center.x,
      startCenterY: center.y,
    };
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (event) => {
        const touches = event.nativeEvent.touches;
        if (touches.length >= 2) {
          beginPinch(touches);
          return;
        }
        gesture.current = {
          mode: current.current.scale > 1.01 ? 'pan' : 'swipe',
          startDistance: 0,
          startScale: current.current.scale,
          startX: current.current.x,
          startY: current.current.y,
          startCenterX: 0,
          startCenterY: 0,
        };
      },
      onPanResponderMove: (event, state) => {
        const touches = event.nativeEvent.touches;
        if (touches.length >= 2) {
          if (gesture.current.mode !== 'pinch') {
            beginPinch(touches);
          }
          const active = gesture.current;
          const nextScale = clamp(
            active.startScale * (distanceBetween(touches) / active.startDistance),
            1,
            4,
          );
          const center = midpointBetween(touches);
          const { width, height } = windowRef.current;
          const nextX = clamp(
            active.startX + (center.x - active.startCenterX),
            (-(width * nextScale) / 2) + width / 2,
            (width * nextScale) / 2 - width / 2,
          );
          const nextY = clamp(
            active.startY + (center.y - active.startCenterY),
            (-(height * nextScale) / 2) + height / 2,
            (height * nextScale) / 2 - height / 2,
          );
          current.current = { scale: nextScale, x: nextX, y: nextY };
          scale.setValue(nextScale);
          translateX.setValue(nextX);
          translateY.setValue(nextY);
          return;
        }

        if (touches.length !== 1) {
          return;
        }

        // Lifting one finger after a pinch should not jump straight into swipe-to-close.
        if (gesture.current.mode === 'pinch') {
          return;
        }

        if (current.current.scale > 1.01) {
          const { width, height } = windowRef.current;
          const active = gesture.current;
          const maxX = Math.max(0, (width * current.current.scale - width) / 2);
          const maxY = Math.max(0, (height * current.current.scale - height) / 2);
          const nextX = clamp(active.startX + state.dx, -maxX, maxX);
          const nextY = clamp(active.startY + state.dy, -maxY, maxY);
          current.current.x = nextX;
          current.current.y = nextY;
          translateX.setValue(nextX);
          translateY.setValue(nextY);
          return;
        }

        if (allowSwipeDownRef.current && state.dy > 0) {
          translateY.setValue(state.dy);
        }
      },
      onPanResponderRelease: (_event, state) => {
        const mode = gesture.current.mode;
        if (
          mode === 'swipe' &&
          allowSwipeDownRef.current &&
          (state.dy > 110 || state.vy > 1.1)
        ) {
          reset(false);
          swipeDownRef.current?.();
          return;
        }
        if (current.current.scale > 1.01) {
          gesture.current.mode = 'none';
          return;
        }
        reset();
      },
      onPanResponderTerminate: () => reset(),
      onPanResponderTerminationRequest: () => true,
      onShouldBlockNativeResponder: () => true,
    }),
  ).current;

  const url = imageUrls[0]?.url;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      {url ? (
        <Animated.Image
          accessible
          accessibilityLabel="Selected crop leaf image"
          source={{ uri: url }}
          resizeMode="contain"
          style={[
            styles.image,
            { width: windowSize.width, height: windowSize.height },
            { transform: [{ translateX }, { translateY }, { scale }] },
          ]}
        />
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close image viewer"
        hitSlop={14}
        onPress={() => swipeDownRef.current?.()}
        style={styles.closeButton}
      >
        <View style={styles.closeLineOne} />
        <View style={styles.closeLineTwo} />
      </Pressable>
      <View pointerEvents="none" style={styles.hint}>
        <Text style={styles.hintText}>Pinch to zoom  ·  Swipe down to close</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: 'rgba(0, 0, 0, 0.94)',
  },
  image: {
    maxWidth: '100%',
    maxHeight: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 56,
    right: 24,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  closeLineOne: {
    position: 'absolute',
    width: 20,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#fff',
    transform: [{ rotate: '45deg' }],
  },
  closeLineTwo: {
    position: 'absolute',
    width: 20,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#fff',
    transform: [{ rotate: '-45deg' }],
  },
  hint: {
    position: 'absolute',
    bottom: 34,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  hintText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default ImageViewer;
