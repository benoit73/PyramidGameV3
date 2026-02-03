import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CreateRoomScreen from '../screens/CreateRoomScreen';
import JoinRoomScreen from '../screens/JoinRoomScreen';
import LobbyScreen from '../screens/LobbyScreen';
import Phase1Screen from '../screens/Phase1Screen';
import Phase2Screen from '../screens/Phase2Screen';
import EndGameScreen from '../screens/EndGameScreen';

export type RootStackParamList = {
  CreateRoom: undefined;
  JoinRoom: undefined;
  Lobby: undefined;
  Phase1: undefined;
  Phase2: undefined;
  EndGame: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="CreateRoom">
      <Stack.Screen name="CreateRoom" component={CreateRoomScreen} options={{ title: 'Create Room' }} />
      <Stack.Screen name="JoinRoom" component={JoinRoomScreen} options={{ title: 'Join Room' }} />
      <Stack.Screen name="Lobby" component={LobbyScreen} options={{ title: 'Lobby' }} />
      <Stack.Screen name="Phase1" component={Phase1Screen} options={{ title: 'Phase 1' }} />
      <Stack.Screen name="Phase2" component={Phase2Screen} options={{ title: 'Phase 2' }} />
      <Stack.Screen name="EndGame" component={EndGameScreen} options={{ title: 'Summary' }} />
    </Stack.Navigator>
  );
}
