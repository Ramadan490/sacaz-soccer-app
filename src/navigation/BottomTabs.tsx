import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';

const Tab = createBottomTabNavigator();

function TeamScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#2ECC71' }}>⚽ TEAM</Text>
      <Text style={{ fontSize: 16, color: '#666', marginTop: 8 }}>Roster coming soon</Text>
    </View>
  );
}

function ScheduleScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#2ECC71' }}>📅 SCHEDULE</Text>
      <Text style={{ fontSize: 16, color: '#666', marginTop: 8 }}>Practices & matches</Text>
    </View>
  );
}

function MatchScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#2ECC71' }}>⚡ MATCH DAY</Text>
      <Text style={{ fontSize: 16, color: '#666', marginTop: 8 }}>Lineup & live score</Text>
    </View>
  );
}

function ChatScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#2ECC71' }}>💬 CHAT</Text>
      <Text style={{ fontSize: 16, color: '#666', marginTop: 8 }}>Team communication</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#2ECC71' }}>👤 PROFILE</Text>
      <Text style={{ fontSize: 16, color: '#666', marginTop: 8 }}>Stats & settings</Text>
    </View>
  );
}

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#2ECC71',
        tabBarInactiveTintColor: '#9E9E9E',
        headerStyle: { backgroundColor: '#2ECC71' },
        headerTintColor: '#FFFFFF',
        tabBarStyle: { backgroundColor: '#FFFFFF' },
      }}
    >
      <Tab.Screen name="Team" component={TeamScreen} />
      <Tab.Screen name="Schedule" component={ScheduleScreen} />
      <Tab.Screen name="Match" component={MatchScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
