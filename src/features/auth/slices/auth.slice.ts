import { createSlice,PayloadAction } from "@reduxjs/toolkit";
import { AuthState } from "../types/types";

const initialState:AuthState = {
    token:null,
    user:null
}

export const authSlice =createSlice({
    name:'auth',
    initialState,
    reducers:{
        setCredentials:(state,action:PayloadAction<AuthState>) => {
            state.token = action.payload.token
            state.user = action.payload.user
        },
        clearCredentials:(state) => {
            state.user = null
            state.token = null
        }
    }
})

export const {clearCredentials,setCredentials} = authSlice.actions
export default authSlice.reducer

export const selectIsLoggedIn = (state:any) => !!state.auth.user
export const selectUser  = (state:any) => state.auth.user
export const selectToken = (state:any) => state.auth.token 
export const selectUserRole = (state:any) =>  state.auth.user?.role

