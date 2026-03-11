import React from "react";

export interface  ActionComponentsTypes {
    icon:React.ElementType
    title:string
    subtitle:string
}

export interface ActionComponentsProps {
    item:ActionComponentsTypes
    isActive:boolean
    onPress:() => void
}


export interface RouteType {
    id:number;
    time:string
    depart:string
    destination:string
    carType:string
    location:string
    numberOfPassger:number
    status:string
}


export interface RouteComponentsProps {
    item:RouteType
    onPress: () => void
}



export interface RowSectionProps {
  title:string
  data:string
  leftColor:string
  rightColor:string
  backgroundColor: string
  onPress?:() => void
  LeftIcon:React.ElementType
}