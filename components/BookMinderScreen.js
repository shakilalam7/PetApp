import React from 'react';
import { View, Text } from 'react-native';
import BookMinder from './BookMinder';

const BookMinderScreen = ({ route }) => {
  const { minderId, ownerId } = route.params; // Receiving IDs from navigation

  return (
    <View>
      <Text>Book a Pet Minder</Text>
      <BookMinder minderId={minderId} ownerId={ownerId} />
    </View>
  );
};

export default BookMinderScreen;
