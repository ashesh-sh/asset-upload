import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { adminActions } from "../store/admin/admin-slice";
import { getCurrentAdminDetails } from "../store/admin/admin-actions";
import Loader from "./Loader";
import axiosInstance from "../config/axios.config";
function ProtectedRoute() {
  const dispatch = useDispatch();
  const { isAuthenticated, token } = useSelector((state) => state.login);
  const { isLoading } = useSelector((state) => state.admin);

  useEffect(() => {
    if (isAuthenticated && token) {
      dispatch(getCurrentAdminDetails());
    }
  }, [isAuthenticated, token, dispatch]);
  if (isLoading) {
    return <Loader />;
  }
  if (isAuthenticated) {
    return <Outlet />;
  } else {
    return <Navigate to="/login" />;
  }
}

export default ProtectedRoute;
