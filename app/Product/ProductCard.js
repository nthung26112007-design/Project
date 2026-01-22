import { View, Text, Dimensions, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import Carousel from 'react-native-reanimated-carousel'

export default function ProductCard({product}) {
  const {width} = Dimensions.get('window')
  const router = useRouter()
  const onPressHandle = () => { 
    router.push(`/Product/${product.id}`)
   }
  return (
    <TouchableOpacity
    onPress={onPressHandle}
    style ={styles.container}
    >
      <Carousel
      data={product.images}
      autoPlay = {true}
      renderItem={({item}) => { 
        return <View style ={styles.containerimg}>
          <Image style = {{width:'90%', height:300,borderRadius:40,resizeMode:'cover'}} source={{uri:item}}></Image>
        </View>
       }}
       width={width}
       height={300}
      ></Carousel>
      <View>
        <Text style = {styles.txt}>Title: {product.title}</Text>
        <Text style = {styles.txt}>Price: {product.price}</Text>
      </View>
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
  container:{
    borderWidth:4,
    borderColor:'darkgray',
    borderRadius:20,
    marginBottom:20,
    backgroundColor:'gray'
  },
  containerimg:{
    alignItems:'center',
    justifyContent:'center'
  },
  txt:{
    textAlign:'center',
    margin:5,
    fontWeight:'600'
  },
})