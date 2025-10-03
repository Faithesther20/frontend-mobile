import React from 'react';
import { View, Text } from 'react-native';

export default function books() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Books</Text>
      {/* Add FlatList of books here */}
    </View>
  );
}
