import { View, Text, Alert, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'

export default function LoginScreen() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()
    const handleLogin = async () => {
        try {
            const response = await fetch('https://api.escuelajs.co/api/v1/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            )
            const result = await response.json()
            if (response.ok) {
                Alert.alert('Ban da dang nhap thanh cong', `Token: ${result.access_token}`)
                router.push('/Product')
            }
            else {
                Alert.alert('Ban da dang nhap that bai', result.message || 'Sai thong tin')
            }
        } catch (error) {
            console.error(error)
            Alert.alert('Khong the ket noi toi server')
        }
    }
    return (
        <View style={styles.container}>
            <View style={styles.containerLg}>
                <Text style = {styles.txt}>Đăng nhập</Text>
                
                <TextInput style={styles.Textinput} onChangeText={(text) => { setEmail(text) }} placeholder='Email'></TextInput>
                
                <TextInput style={styles.Textinput} secureTextEntry onChangeText={(text) => { setPassword(text) }} placeholder='Mật khẩu'></TextInput>
                <TouchableOpacity style ={{marginLeft:'55%',marginBottom:'2%'}}>
                    <Text>Quên mật khẩu?</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.button}
                    onPress={handleLogin}
                >
                    <Text style={styles.buttonText}>Đăng nhập</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        justifyContent:'center',
        alignItems:'center'
        
    },
    containerLg: {
        backgroundColor: 'darkgray',
        width: '80%',
        height:'80%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius:20
    },
    Textinput: {
        marginBottom:30,
        width:'80%',
        height:20,
        backgroundColor: 'white',
        fontSize:20
    },
    button: {
        backgroundColor: 'blue',
        borderRadius: 60,
        width: 120,
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
        margin:10
    },
    buttonText: {
        textAlign: 'center',
        color: 'white',
    },
    txt:{
        fontSize:30,
        marginBottom:30
    }
})