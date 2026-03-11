import { CalendarDays, User, UsersRound, Waypoints } from "lucide-react-native";
import { ActionComponentsTypes } from "../types/types";


export const ACTIONS:ActionComponentsTypes[] = [
    {
        icon:User,
        title:'Réserver',
        subtitle:'Navette'
    },
    {
        icon:Waypoints,   
        title:'Mes',
        subtitle:'trajet'
    },
    {
        icon:CalendarDays,
        title:'Planning',
        subtitle:'semaine'
    },
    {
        icon:UsersRound,
        title:'Covoiturage',
        subtitle:'Partager'
    }
]