import React, { useEffect, useRef } from "react";
import { View, Animated, Easing, StyleSheet } from "react-native";
import { scale } from "react-native-size-matters";

const CustomLoader = () => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [rotateAnim]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <Animated.View
      style={[
        styles.loader,
        { transform: [{ rotate: spin }] }
      ]}
    />
  );
};

const styles = StyleSheet.create({
  loader: {
    width: scale(50),  
    height: scale(50),
    borderWidth: scale(5),  
    borderColor: "rgba(255,255,255,0.3)", 
    borderTopColor: "#fff", 
    borderRadius: scale(25),
  },
});

export default CustomLoader;
