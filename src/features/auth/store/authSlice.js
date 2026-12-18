import {createSlice} from '@reduxjs/toolkit';
const authSlice=createSlice({name:'auth',initialState:{user:JSON.parse(localStorage.getItem('susu-admin')||'null')},reducers:{login(state,action){state.user=action.payload;localStorage.setItem('susu-admin',JSON.stringify(action.payload))},logout(state){state.user=null;localStorage.removeItem('susu-admin')}}});
export const {login,logout}=authSlice.actions;
export default authSlice.reducer;
