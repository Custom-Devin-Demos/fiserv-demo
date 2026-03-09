import React from 'react';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HomeIcon from '@mui/icons-material/Home';
import SettingsIcon from '@mui/icons-material/Settings';
import ShoppingBasket from '@mui/icons-material/ShoppingBasket';
import ReceiptIcon from '@mui/icons-material/Receipt';
import Dashboard from '../Pages/Dashboard';
import Home from '../Pages/Home';
import Settings from '../Pages/Settings';
import Invoices from '../Pages/Invoices';
import CheckoutSuccess from '../Components/Shop/CheckoutSuccess';
import CheckoutFailure from '../Components/Shop/CheckoutFailure';
import Shop from '../Pages/Shop';

export interface RouteConfig {
  type: "component" | "hidden";
  name: string;
  url: string;
  icon?: React.ReactNode;
  component: React.ReactNode;
}

export interface RouteProps {
  setSnackbarOpen?: (open: boolean) => void;
  setSnackbarText?: (text: string) => void;
}

const routes = (props?: RouteProps): RouteConfig[] => {
  const home: RouteConfig = {
    type: "component", 
    name: "Home", 
    url: "/", 
    icon: <HomeIcon/>,
    component: <Home/>, 
  };

  const dashboard: RouteConfig = {
    type: "component", 
    name: "Dashboard",
    url: "/dashboard", 
    icon: <DashboardIcon/>,
    component: <Dashboard/>, 
  };

  const shop: RouteConfig = {
    type: "component", 
    name: "Shop", 
    url: "/shop", 
    icon: <ShoppingBasket/>,
    component: props ? <Shop setSnackbarOpen={props.setSnackbarOpen!} setSnackbarText={props.setSnackbarText!}/> : <Shop />, 
  };

  const invoices: RouteConfig = {
    type: "component", 
    name: "Invoices", 
    url: "/invoices",
    icon: <ReceiptIcon/>,
    component: <Invoices/>
  };

  const settings: RouteConfig = {
    type: "component", 
    name: "Settings", 
    url: "/settings", 
    icon: <SettingsIcon/>,
    component: props ? <Settings setSnackbarOpen={props.setSnackbarOpen!} setSnackbarText={props.setSnackbarText!}/> : <Settings />, 
  };

  const checkoutSuccess: RouteConfig = {type: "hidden", name: "CheckoutSuccess", url: "/checkout-success", component: <CheckoutSuccess/>};
  const checkoutFailure: RouteConfig = {type: "hidden", name: "CheckoutFailure", url: "/checkout-failure", component: <CheckoutFailure/>};

  return [home, dashboard, shop, invoices, settings, checkoutSuccess, checkoutFailure];
}

export default routes;
