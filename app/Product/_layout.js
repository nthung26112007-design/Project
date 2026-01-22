import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function ProductLayout() {
  return (
    <Stack>
        <Stack.Screen name='index' options={{title:'San pham',headerShown:false}}></Stack.Screen>
        <Stack.Screen name='[id]' options={{title:'Thong tin san pham',headerShown:false}}></Stack.Screen>
    </Stack>
  )
}