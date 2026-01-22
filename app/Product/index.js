import { View, Text, ActivityIndicator, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import CategoryList from './CategoryList'
import Bar from './Bar'

export default function index() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(1)
  const [loading, setLoading] = useState(true)
  useEffect(async function fetchData() {
    try {
      const [catRes, prodRes] = await Promise.all([
        fetch('https://api.escuelajs.co/api/v1/categories'),
        fetch('https://api.escuelajs.co/api/v1/products'),
      ])
      const catData = await catRes.json()
      const prodData = await prodRes.json()

      setCategories(catData)
      setProducts(prodData)
    } catch (error) {
      console.log('Lỗi fetch', error)
    }
    finally {
      setLoading(false)
    }
    fetchData()
  }, []);
  if (loading) {
    return <ActivityIndicator size='large'></ActivityIndicator>
  }
  const filteredProducts = products.filter((item) => { return item.category.id === selectedCategory })
  return (
    <View>
      <Bar iconLeft={require('../iconlist.png')} txt='Platzi FakeAPI App' iconRight={require('../iconlocal.png')}></Bar>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => { return item.id.toString() }}
        renderItem={({ item }) => {
          return <ProductCard product={item} />
        }}
        ListHeaderComponent={
          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        }
      ></FlatList>
    </View>
  )
}