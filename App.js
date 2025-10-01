import { View, Text } from 'react-native'
import React from 'react'
import AppNavigation from './src/RoutingNavigation/AppNavigation'
import { MenuProvider } from './src/RoutingNavigation/MenuDrawerComponents/MenuController';
const App = () => {
  return (
    <MenuProvider>
      <AppNavigation />
    </MenuProvider>

  )
}

export default App