import React from 'react';
import {Navigate,Route,Routes} from 'react-router-dom';
import {useSelector} from 'react-redux';
import AuthLayout from '../components/layout/AuthLayout';
import AdminLayout from '../components/layout/AdminLayout';
import LoginPage from '../features/auth/pages/LoginPage';
import ProtectedRoute from './ProtectedRoute';
export default function AppRouter(){const user=useSelector(state=>state.auth.user);return <Routes><Route element={<AuthLayout/>}><Route path="/login" element={user?<Navigate to="/" replace/>:<LoginPage/>}/></Route><Route path="/*" element={<ProtectedRoute><AdminLayout/></ProtectedRoute>}/></Routes>}
