import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'

export default function Bar({ iconLeft, txt, iconRight }) {
    return (
        <View style={{ backgroundColor: 'blue', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',height:80 }}>
            <TouchableOpacity>
                <View>
                    <Image style={{ width: 50, height: 50 }} source={iconLeft}></Image>
                </View>
            </TouchableOpacity>
            <Text style={{ fontSize: 25, textAlign: 'center' }}>{txt}</Text>
            <TouchableOpacity>
                <Image style={{ width: 50, height: 50 }} source={iconRight}></Image>
            </TouchableOpacity>
        </View>
    )
}