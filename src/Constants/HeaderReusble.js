import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useMenu } from '../RoutingNavigation/MenuDrawerComponents/MenuController';
import { IconMenu } from '../RoutingNavigation/MenuDrawerComponents/MenuIcons'

const ScreenHeader = ({ title = 'Home', menuKey }) => {
  const { open, activate } = useMenu();

  useEffect(() => {
    if (menuKey) {
      activate(menuKey);
    }
  }, [menuKey]);

  return (
    <View style={styles.header}>
      <Pressable onPress={open} style={styles.menuBtn}>
        <IconMenu size={moderateScale(42)} color="#333" />
      </Pressable>

      <Text style={styles.headerTitle}>{title}</Text>
    </View>
  );
};


const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    position: 'relative',
    marginTop: verticalScale(30),
  },
  menuBtn: {
    position: 'absolute',
    left: scale(16),
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    alignItems: 'center',
    justifyContent: 'center',

  },
  menuIcon: {
    fontSize: moderateScale(20),
    fontWeight: '800',
    color: '#333',
    lineHeight: moderateScale(20),
  },
  headerTitle: {
    fontSize: moderateScale(22),
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
  },
});

export default ScreenHeader;
