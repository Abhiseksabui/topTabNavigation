import { Button, StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

const index = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} >
      <Link href={"/details"} asChild>
        <Button title="Chapter wise question " />
      </Link>

      <Link href={"/(tabs)/chemistry"} asChild>
        <Button title="Chemistry question " />
      </Link>

      <Link href={"/(tabs)/mathematics"} asChild>
        <Button title="mathematics question " />
      </Link>
    </View>
  )
}

export default index

const styles = StyleSheet.create({})