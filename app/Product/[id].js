import { View, Text, ActivityIndicator, ScrollView, Image, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams } from 'expo-router'

export default function ProductDetailSrceen() {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const params = useLocalSearchParams()
  const loadProduct = async () => {
    try {
      setLoading(true)
      const res = await fetch(`https://api.escuelajs.co/api/v1/products/${params.id}`)
      const data = await res.json()
      setProduct(data)
    } catch (error) {
      console.error(error)
    }
    finally {
      setLoading(false)
    }
  }
  useEffect(() => { loadProduct() }, [params.id])
  if (loading) {
    <ActivityIndicator size='large'></ActivityIndicator>
  }
  if (!product) {
    return <View>
      <Text>Không tìm thấy sản phẩm</Text>
    </View>
  }

  return (
    <ScrollView contentContainerStyle = {{justifyContent:'center',alignItems:'center'}}>
      {product.images && product.images.length > 0 && (
        <View style={styles.container}>
          <Image style={{ width: 100, height: 100,borderRadius:30 }} source={{ uri: product.images[0] }}></Image>
        </View>
      )}
      <Text>Tên sản phẩm: {product.title}</Text>
      <Text>Giá tiền: {product.price}</Text>

      {product.category && (
        <Text>Tên loại: {product.category.name}</Text>
      )}

      <Text>Mô tả: {product.description}</Text>

      {product.images && product.images.length > 1 && (
        <View>
          <Text>anh khac:</Text>
          {product.images.slice(1).map(
            (index, image) => {
              <Image
                key={index}
                source={{ uri: image }}
                style={{ width: 100, height: 100 }}
              ></Image>
            }
          )}
        </View>
      )}
    </ScrollView>
  )
}
const styles = StyleSheet.create({
  container: {
    borderWidth: 3,
    borderColor: 'black',
    width: 120,
    height:120,
    backgroundColor:'blue',
    alignItems:'center',
    justifyContent:'center',
    borderRadius:30
  },
})