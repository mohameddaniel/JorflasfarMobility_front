import ChatScreen from "@/features/driver/screens/chats";
import DriverScreen from "@/features/driver/screens/driverHome";
import HistoryScreen from "@/features/driver/screens/history";
import MissionScreen from "@/features/driver/screens/mission";
import RouteSceen from "@/features/driver/screens/routes";
import { colors } from "@/theme/colors";
import { fonts } from "@/theme/fonts";
import { StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { BadgeCheck, History, House, MessageSquareText, Route, UserPen } from "lucide-react-native";
import SettingNavigation from "./SettingNavigation";

export type NativeTabParamList = {
    home:undefined
    history:undefined
    profileNav:undefined
    chat:undefined
    route:undefined
    mission:undefined
}

const Tab = createBottomTabNavigator<NativeTabParamList>()

const DriverNavigation = () => {
  return (
   <Tab.Navigator initialRouteName="home" screenOptions={({route})=> ({
        headerShown:false,
        tabBarActiveTintColor:colors.secondary,
        tabBarInactiveTintColor:colors.primaryLight,
        tabBarStyle:styles.tabBarStyle,
        tabBarLabelStyle:styles.tabBarLabelStyle,
        tabBarItemStyle:styles.tabBarItemStyle,
    
        tabBarIcon:({color,size,focused}) => {
            switch(route.name){
                case 'home':
                    return <House size={size} color={color} />
                case 'mission':
                    return <BadgeCheck size={size} color={color} />
                case 'route':
                    return <Route size={size} color={color} />
                case 'chat':
                    return <MessageSquareText size={size} color={color} />
                case 'history':
                    return <History size={size} color={color} />
                case 'profileNav':
                    return <UserPen size={size} color={ color}/>
            }
        }
   })}>
        <Tab.Screen 
            options={{
                title:'Accueil'
            }}
            name="home" 
            component={DriverScreen}/>

        <Tab.Screen 
            options={{
                title:'Missions'
            }}
            name="mission" 
            component={MissionScreen}/>

        <Tab.Screen 
            options={{
                title:'Trajtes'
            }}
            name="route" 
            component={RouteSceen}/>

        <Tab.Screen 
            options={{
                title:'Messages'
            }}
            name="chat" 
            component={ChatScreen}/>
            
        <Tab.Screen 
            options={{
                title:'historiques'
            }}
            name="history" 
            component={HistoryScreen}/>

        <Tab.Screen 
            options={{
                title:'profile',
                tabBarStyle:{
                    display:'none'
                }
            }}

            name="profileNav" 
            component={SettingNavigation}/>
        
   </Tab.Navigator>
  )
}

export default DriverNavigation


const styles = StyleSheet.create({
   tabBarStyle:{
    height:87,
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    backgroundColor:colors.white
   },
   tabBarLabelStyle:{
    fontSize:fonts.size.sm,
    fontFamily:fonts.family.semBold
   },
    tabBarItemStyle:{
    paddingVertical:15,
    },
})