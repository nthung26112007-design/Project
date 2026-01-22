import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'

export default function CategoryList({categories,selectedCategory,onSelect}) {
  return (
    <FlatList
    data={categories}
    horizontal
    showsHorizontalScrollIndicator={false}
    keyExtractor={(item) => { return item.id.toString() }}
    renderItem={({item}) => { 
      const isActive = selectedCategory === item.id
      return <TouchableOpacity
      onPress={() => { return onSelect(item.id) }}
      style = {{margin:20}}
      >
        <View style = {{backgroundColor:isActive ? 'blue':'yellow',width:140,height:140,justifyContent:'center',alignItems:'center',borderRadius:30}}>
          <Image style = {{width:100,height:100,borderRadius:20}} source={{uri:item.image}}></Image>
          <Text style = {styles.txt}>{item.name}</Text>
        </View>
        
      </TouchableOpacity>
     }}
    ></FlatList>
  )
}
const styles = StyleSheet.create({
  txt:{
    textAlign:'center',
    fontSize:13,
    fontWeight:'600'
  },
})