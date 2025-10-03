import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';

export default function Movies() {
  const dummyMovies = [
    { id: '1', title: 'Faith Rising', description: 'An inspiring story', thumbnail: 'https://i.imgur.com/xyz.png' },
  ];

  return (
    <View className="flex-1 p-4 bg-gray-100">
      <Text className="text-2xl font-bold mb-4 text-gray-900">Movies</Text>
      <FlatList
        data={dummyMovies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity className="flex-row mb-4 items-center bg-white p-3 rounded-lg shadow">
            <Image source={{ uri: item.thumbnail }} className="w-20 h-20 rounded-lg mr-4" />
            <View>
              <Text className="text-lg font-semibold">{item.title}</Text>
              <Text className="text-gray-600">{item.description}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
 