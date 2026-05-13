import React, { useState, useEffect } from 'react';
import { ThemeBackground } from './components/UI';
import { Screen, Farmer, Cattle } from './types';
import { db } from './data/db';

// Screens
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import Dashboard from './screens/Dashboard';
import CattleListScreen from './screens/CattleListScreen';
import AddCattleScreen from './screens/AddCattleScreen';
import MilkHistoryScreen from './screens/MilkHistoryScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import ProfileScreen from './screens/ProfileScreen';
import ReminderScreen from './screens/ReminderScreen';
import CattleDetailScreen from './screens/CattleDetailScreen';
import AddMilkScreen from './screens/AddMilkScreen';
import SettingsScreen from './screens/SettingsScreen';
import StaticInfoScreen from './screens/StaticInfoScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('SPLASH');
  const [currentFarmer, setCurrentFarmer] = useState<Farmer | null>(null);
  const [selectedCattle, setSelectedCattle] = useState<Cattle | null>(null);

  useEffect(() => {
    const farmer = db.getCurrentFarmer();
    if (farmer) {
      setCurrentFarmer(farmer);
    }
  }, []);

  const navigateTo = (screen: Screen, data?: any) => {
    if (data?.cattle) setSelectedCattle(data.cattle);
    setCurrentScreen(screen);
  };

  const handleLogin = (farmer: Farmer) => {
    db.setCurrentFarmer(farmer);
    setCurrentFarmer(farmer);
    navigateTo('DASHBOARD');
  };

  const handleLogout = () => {
    db.setCurrentFarmer(null);
    setCurrentFarmer(null);
    navigateTo('LOGIN');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'SPLASH':
        return <SplashScreen onFinish={() => navigateTo(currentFarmer ? 'DASHBOARD' : 'LOGIN')} />;
      case 'LOGIN':
        return <LoginScreen onLogin={handleLogin} onNavigateRegister={() => navigateTo('REGISTER')} />;
      case 'REGISTER':
        return <RegisterScreen onRegister={handleLogin} onNavigateLogin={() => navigateTo('LOGIN')} />;
      case 'DASHBOARD':
        return <Dashboard navigateTo={navigateTo} onLogout={handleLogout} />;
      case 'CATTLE_LIST':
        return <CattleListScreen navigateTo={navigateTo} />;
      case 'ADD_CATTLE':
        return <AddCattleScreen navigateTo={navigateTo} editCattle={null} />;
      case 'EDIT_CATTLE':
        return <AddCattleScreen navigateTo={navigateTo} editCattle={selectedCattle} />;
      case 'MILK_HISTORY':
        return <MilkHistoryScreen navigateTo={navigateTo} />;
      case 'ANALYTICS':
        return <AnalyticsScreen navigateTo={navigateTo} />;
      case 'CATTLE_DETAIL':
        return <CattleDetailScreen navigateTo={navigateTo} cattle={selectedCattle!} />;
      case 'ADD_MILK':
        return <AddMilkScreen navigateTo={navigateTo} cattle={selectedCattle} />;
      case 'PROFILE':
        return (
          <ProfileScreen 
            farmer={currentFarmer!} 
            onLogout={handleLogout} 
            onBack={() => navigateTo('DASHBOARD')}
            navigateTo={navigateTo}
          />
        );
      case 'REMINDERS':
        return <ReminderScreen onBack={() => navigateTo('DASHBOARD')} />;
      case 'SETTINGS':
        return <SettingsScreen navigateTo={navigateTo} farmer={currentFarmer!} />;
      case 'PRIVACY_POLICY':
        return <StaticInfoScreen type="PRIVACY" navigateTo={navigateTo} />;
      case 'HELP_SUPPORT':
        return <StaticInfoScreen type="HELP" navigateTo={navigateTo} />;
      default:
        return <Dashboard navigateTo={navigateTo} onLogout={handleLogout} />;
    }
  };

  return (
    <ThemeBackground>
      {renderScreen()}
    </ThemeBackground>
  );
}
