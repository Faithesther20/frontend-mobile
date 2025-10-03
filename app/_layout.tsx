// app/_layout.tsx
import React from 'react';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';


export default function Layout() {
  return (
    <Tabs  screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1E90FF",
        tabBarInactiveTintColor: "#6B7280",
      }}>
  <Tabs.Screen
    name="movies"
    options={{
      title: 'Movies',
      headerShown: false,
      tabBarIcon: ({ color, size }) => <FontAwesome name="film" color={color} size={size} />
    }}
  />
  <Tabs.Screen
    name="books"
    options={{
      title: 'Books',
      headerShown: false,
      tabBarIcon: ({ color, size }) => <FontAwesome name="book" color={color} size={size} />
    }}
  />
  <Tabs.Screen
    name="messages"
    options={{
      title: 'Messages',
      headerShown: false,
      tabBarIcon: ({ color, size }) => <FontAwesome name="music" color={color} size={size} />
    }}
  />
  <Tabs.Screen
    name="goals"
    options={{
      title: 'Goals',
      headerShown: false,
      tabBarIcon: ({ color, size }) => <FontAwesome name="check-circle" color={color} size={size} />
    }}
  />
  <Tabs.Screen
    name="accounts"
    options={{
      title: 'Account',
      headerShown: false,
      tabBarIcon: ({ color, size }) => <FontAwesome name="user" color={color} size={size} />
    }}
  />
</Tabs>


  );
}
