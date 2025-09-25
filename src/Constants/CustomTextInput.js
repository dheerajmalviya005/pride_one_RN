import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { scale, verticalScale } from 'react-native-size-matters';
import Colors from './ColorConstants';

const CustomTextInput = ({ label, iconName, secureTextEntry, isPassword, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);

  const secure = isPassword ? !showPassword : secureTextEntry;

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        <Icon name={iconName} size={scale(18)} color="#999" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholderTextColor="#999"
          secureTextEntry={secure}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
            <Icon
              name={showPassword ? 'eye-off' : 'eye'}
              size={scale(18)}
              color="#999"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: verticalScale(10),
    width: '100%',
  },
  label: {
    fontSize: scale(14),
    color: '#292524',
    marginBottom: verticalScale(4),
    fontWeight:600
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: Colors.borderColor,
    borderWidth: 1,
    borderRadius: scale(25),
    paddingHorizontal: scale(5),
    backgroundColor: Colors.buttonText,
    height: verticalScale(40),
  },
  icon: {
    marginRight: scale(6),
    color:Colors.back
  },
  input: {
    flex: 1,
    fontSize: scale(14),
    color: Colors.secondary,
  },
  eyeIcon: {
    paddingHorizontal: scale(6),
  },
  rightIconContainer: {
    paddingLeft: scale(6),
  },
});

export default CustomTextInput;
