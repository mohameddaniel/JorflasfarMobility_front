import { RouteType } from "../types/types";


export const routesData: RouteType[] = [
  { id:1,
    time: "08:00",
    depart: "Casablanca",
    destination: "Rabat",
    carType: "Bus",
    location: "Gare Routière",
    numberOfPassger: 30,
    status: "Completed"
  },
  { id:2,
    time: "10:30",
    depart: "Marrakech",
    destination: "Agadir",
    carType: "Minibus",
    location: "Station CTM",
    numberOfPassger: 18,
    status: "Ongoing"
  },
  { id:3,
    time: "12:15",
    depart: "Fes",
    destination: "Meknes",
    carType: "Taxi",
    location: "Bab Boujloud",
    numberOfPassger: 5,
    status: "Completed"
  },
  {
    id:4,
    time: "15:00",
    depart: "Tanger",
    destination: "Tetouan",
    carType: "Bus",
    location: "Port Tanger",
    numberOfPassger: 25,
    status: "Pending"
  },
  {
    id:5,
    time: "18:45",
    depart: "Oujda",
    destination: "Nador",
    carType: "Minibus",
    location: "Gare Routière",
    numberOfPassger: 20,
    status: "Cancelled"
  }
];