import { View, Text } from 'react-native'
import React from 'react'
import AppNavigation from './src/RoutingNavigation/AppNavigation'
import { MenuProvider } from './src/RoutingNavigation/MenuDrawerComponents/MenuController';
import { ToastProvider } from './src/Constants/ToastProvider'
const App = () => {
  return (
    <ToastProvider>
      <MenuProvider>
        <AppNavigation />
      </MenuProvider>
    </ToastProvider>
  )
}

export default App