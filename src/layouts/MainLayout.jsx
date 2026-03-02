import React, { useState } from 'react';
import { Layout, Menu, Avatar, Dropdown, Badge, Tag, Select, Typography } from 'antd';
import {
  DashboardOutlined, FileTextOutlined, SafetyCertificateOutlined, UserOutlined,
  BellOutlined, SettingOutlined, LogoutOutlined, MenuFoldOutlined, MenuUnfoldOutlined,
  DollarOutlined, TeamOutlined, CarOutlined, UnorderedListOutlined, AuditOutlined,
  CalendarOutlined, BarcodeOutlined, BankOutlined, LockOutlined, RobotOutlined,
  AppstoreOutlined, FileSearchOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth, ROLE_LABELS, ROLE_COLORS } from '../contexts/AuthContext';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout, hasPermission, lang, setLang } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    hasPermission('tdec', 'list') && {
      key: 'tdec-group', icon: <FileTextOutlined />, label: 'TDEC Module',
      children: [
        { key: '/tdec', label: 'Declarations' },
        hasPermission('tdec', 'create') && { key: '/tdec/create', label: 'New Declaration' },
        hasPermission('tdec', 'reports') && { key: '/tdec/reports', label: 'TDEC Reports' },
      ].filter(Boolean),
    },
    hasPermission('hkco', 'list') && {
      key: 'hkco-group', icon: <SafetyCertificateOutlined />, label: 'HKCO Module',
      children: [
        { key: '/hkco', label: 'Applications' },
        hasPermission('hkco', 'create') && { key: '/hkco/create', label: 'New Application' },
        hasPermission('hkco', 'reports') && { key: '/hkco/reports', label: 'HKCO Reports' },
      ].filter(Boolean),
    },
    {
      key: 'platform-group', icon: <AppstoreOutlined />, label: 'Platform',
      children: [
        { key: '/notifications', icon: <BellOutlined />, label: 'Notifications' },
        { key: '/documents', icon: <FileSearchOutlined />, label: 'Central Documents' },
        hasPermission('platform', 'users') && { key: '/users', icon: <TeamOutlined />, label: 'User Management' },
        hasPermission('platform', 'payments') && { key: '/payments', icon: <DollarOutlined />, label: 'Payments' },
        hasPermission('platform', 'membership') && { key: '/membership', icon: <UserOutlined />, label: 'Membership' },
        hasPermission('platform', 'courier') && { key: '/courier', icon: <CarOutlined />, label: 'Courier' },
        hasPermission('platform', 'audit') && { key: '/audit', icon: <AuditOutlined />, label: 'Audit Trail' },
      ].filter(Boolean),
    },
    (hasPermission('config', 'fees') || hasPermission('config', 'holidays') || hasPermission('config', 'roles')) && {
      key: 'config-group', icon: <SettingOutlined />, label: 'Configuration',
      children: [
        hasPermission('config', 'fees') && { key: '/config/fees', icon: <DollarOutlined />, label: 'Fee Tables' },
        hasPermission('config', 'holidays') && { key: '/config/holidays', icon: <CalendarOutlined />, label: 'Holidays' },
        hasPermission('config', 'hscode') && { key: '/config/hscodes', icon: <BarcodeOutlined />, label: 'HS Codes' },
        hasPermission('config', 'branches') && { key: '/config/branches', icon: <BankOutlined />, label: 'Branches' },
        hasPermission('config', 'roles') && { key: '/config/roles', icon: <LockOutlined />, label: 'Roles & Permissions' },
      ].filter(Boolean),
    },
    hasPermission('ai', 'assistant') && { key: '/ai', icon: <RobotOutlined />, label: 'AI Assistant' },
  ].filter(Boolean);

  const userMenuItems = [
    { key: 'profile', icon: <UserOutlined />, label: `${user?.name} (${ROLE_LABELS[user?.role]})` },
    { type: 'divider' },
    { key: 'logout', icon: <LogoutOutlined />, label: 'Logout', danger: true },
  ];

  const selectedKey = location.pathname === '/' ? '/dashboard' : location.pathname;
  const openKeys = menuItems
    .filter(i => i?.children)
    .filter(i => i.children.some(c => selectedKey.startsWith(c.key)))
    .map(i => i.key);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible collapsed={collapsed}
        onCollapse={setCollapsed}
        width={240}
        trigger={null}
        style={{ overflow: 'auto', height: '100vh', position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 100 }}
      >
        <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <span className="logo-text" style={{ fontSize: collapsed ? 16 : 20 }}>
            {collapsed ? 'TCH' : 'TCH Platform'}
          </span>
        </div>
        <Menu
          theme="dark" mode="inline"
          selectedKeys={[selectedKey]}
          defaultOpenKeys={openKeys}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <Layout style={{ marginLeft: collapsed ? 80 : 240, transition: 'margin-left 0.2s' }}>
        <Header style={{ background: '#fff', padding: 0, boxShadow: '0 1px 4px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 99 }}>
          <div className="header-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
                onClick: () => setCollapsed(!collapsed),
                style: { fontSize: 18, cursor: 'pointer' },
              })}
            </div>
            <div className="header-right">
              <Select
                value={lang} onChange={setLang} size="small" style={{ width: 90 }}
                options={[{ value: 'en', label: 'EN' }, { value: 'tc', label: '繁中' }, { value: 'sc', label: '简中' }]}
              />
              <Badge count={3} size="small">
                <BellOutlined style={{ fontSize: 18, cursor: 'pointer' }} onClick={() => navigate('/notifications')} />
              </Badge>
              <Dropdown menu={{
                items: userMenuItems,
                onClick: ({ key }) => { if (key === 'logout') { logout(); navigate('/login'); } }
              }}>
                <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Avatar style={{ backgroundColor: '#1a3c6e' }} icon={<UserOutlined />} />
                  <div style={{ lineHeight: 1.2 }}>
                    <Text strong style={{ fontSize: 13, display: 'block' }}>{user?.name}</Text>
                    <Tag color={ROLE_COLORS[user?.role]} style={{ fontSize: 10, margin: 0, padding: '0 4px', lineHeight: '16px' }}>
                      {ROLE_LABELS[user?.role]}
                    </Tag>
                  </div>
                </div>
              </Dropdown>
            </div>
          </div>
        </Header>
        <Content style={{ margin: 24, minHeight: 280 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
