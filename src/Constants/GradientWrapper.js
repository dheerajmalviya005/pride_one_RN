import React from "react";
import { StyleSheet } from "react-native";
import LinearGradient from "react-native-linear-gradient";

const GradientWrapper = ({ children }) => {
  return (
    <LinearGradient
      colors={["#FFEDED", "#FFFFFF"]}
      locations={[0, 0.1]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.gradient}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});

export default GradientWrapper;
