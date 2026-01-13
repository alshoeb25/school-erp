import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  AccountCircle,
  Logout,
  Dashboard,
  School,
  People,
  Assignment,
  LibraryBooks,
  Payment,
  CalendarToday,
  Settings,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchor, setNotifAnchor] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotifOpen = (event) => {
    setNotifAnchor(event.currentTarget);
  };

  const handleNotifClose = () => {
    setNotifAnchor(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    handleClose();
  };

  const handleProfile = () => {
    navigate(`/${user?.userType}/profile`);
    handleClose();
  };

  // Role-based menu items
  const getMenuItems = () => {
    if (!user) return [];

    const getDashboardPath = () => {
      // Route admin types to /admin/dashboard instead of their own paths
      if (['admin', 'super_admin', 'head_of_school', 'department_head'].includes(user.userType)) {
        return '/admin/dashboard';
      }
      return `/${user.userType}/dashboard`;
    };

    const commonItems = [
      { text: 'Dashboard', icon: <Dashboard />, path: getDashboardPath() },
    ];

    // Handle user type (convert underscores to forward slash for routing)
    const userType = user.userType;

    switch (userType) {
      case 'student':
        return [
          ...commonItems,
          { text: 'Assignments', icon: <Assignment />, path: '/student/assignments' },
          { text: 'Tests', icon: <Assignment />, path: '/student/tests' },
          { text: 'Grades', icon: <School />, path: '/student/grades' },
          { text: 'Attendance', icon: <CalendarToday />, path: '/student/attendance' },
          { text: 'Library', icon: <LibraryBooks />, path: '/student/library' },
        ];

      case 'teacher':
        return [
          ...commonItems,
          { text: 'My Classes', icon: <School />, path: '/teacher/classes' },
          { text: 'Attendance', icon: <CalendarToday />, path: '/teacher/attendance' },
          { text: 'Assignments', icon: <Assignment />, path: '/teacher/assignments' },
          { text: 'Grading', icon: <School />, path: '/teacher/grading' },
          { text: 'Reports', icon: <Assignment />, path: '/teacher/reports' },
        ];

      case 'parent':
        return [
          ...commonItems,
          { text: 'Child Progress', icon: <School />, path: '/parent/progress' },
          { text: 'Attendance', icon: <CalendarToday />, path: '/parent/attendance' },
          { text: 'Fees', icon: <Payment />, path: '/parent/fees' },
          { text: 'Appointments', icon: <CalendarToday />, path: '/parent/appointments' },
        ];

      case 'admin':
      case 'super_admin':
      case 'head_of_school':
      case 'department_head':
        return [
          ...commonItems,
          { text: 'Admissions', icon: <School />, path: '/admin/admissions' },
          { text: 'Students', icon: <People />, path: '/admin/students' },
          { text: 'Teachers', icon: <People />, path: '/admin/teachers' },
          { text: 'Fee Management', icon: <Payment />, path: '/admin/fees' },
          { text: 'Timetable', icon: <CalendarToday />, path: '/admin/timetable' },
          { text: 'Settings', icon: <Settings />, path: '/admin/settings' },
        ];

      default:
        return commonItems;
    }
  };

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  return (
    <>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          {isAuthenticated && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={toggleDrawer(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <School sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => navigate('/')}>
            Excellence Academy
          </Typography>

          {!isAuthenticated ? (
            <Box>
              <Button color="inherit" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate('/admission')}>
                Admissions
              </Button>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="body2">
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="caption" sx={{ textTransform: 'capitalize', opacity: 0.8 }}>
                ({user?.userType})
              </Typography>

              <IconButton color="inherit" onClick={handleNotifOpen}>
                <Badge badgeContent={3} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>

              <IconButton onClick={handleMenu} color="inherit">
                <Avatar sx={{ width: 32, height: 32 }}>
                  {user?.firstName?.[0]}
                </Avatar>
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={handleProfile}>
          <ListItemIcon>
            <AccountCircle fontSize="small" />
          </ListItemIcon>
          Profile
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notifAnchor}
        open={Boolean(notifAnchor)}
        onClose={handleNotifClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem>New assignment posted</MenuItem>
        <MenuItem>Fee payment reminder</MenuItem>
        <MenuItem>Parent-teacher meeting scheduled</MenuItem>
      </Menu>

      {/* Side Drawer for Navigation */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Toolbar />
        <Box sx={{ width: 250 }} role="presentation">
          <List>
            {getMenuItems().map((item) => (
              <ListItem 
                button 
                key={item.text} 
                onClick={() => {
                  navigate(item.path);
                  setDrawerOpen(false);
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Header;
