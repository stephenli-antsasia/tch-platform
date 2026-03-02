import React from 'react';
import { Card, Button, Typography, Space, Divider, Row, Col } from 'antd';
import {
  UserOutlined, TeamOutlined, IdcardOutlined, SafetyCertificateOutlined,
  EyeOutlined, SettingOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES, ROLE_LABELS, ROLE_COLORS } from '../contexts/AuthContext';

const { Title, Text, Paragraph } = Typography;

const roleCards = [
  { role: ROLES.EXTERNAL_USER, icon: <UserOutlined style={{ fontSize: 28 }} />, desc: 'Submit TDEC & HKCO applications, view status, manage templates' },
  { role: ROLES.COMPANY_ADMIN, icon: <TeamOutlined style={{ fontSize: 28 }} />, desc: 'Manage company users, view all company submissions, membership' },
  { role: ROLES.COUNTER_STAFF, icon: <IdcardOutlined style={{ fontSize: 28 }} />, desc: 'ETAS-assisted TDEC submissions for walk-in customers' },
  { role: ROLES.CERT_OFFICER, icon: <SafetyCertificateOutlined style={{ fontSize: 28 }} />, desc: 'ETAS-assisted HKCO applications, certificate processing' },
  { role: ROLES.SUPERVISOR, icon: <EyeOutlined style={{ fontSize: 28 }} />, desc: 'Oversight, reports, volume monitoring, fee configuration' },
  { role: ROLES.ADMIN, icon: <SettingOutlined style={{ fontSize: 28 }} />, desc: 'Full system configuration, user management, all permissions' },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login(role);
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div style={{ width: '100%', maxWidth: 900, padding: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <Title level={1} style={{ color: '#fff', margin: 0, letterSpacing: 3 }}>
            Trade Certification Hub
          </Title>
          <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16 }}>
            HKGCC Unified Platform — Phase 1 Prototype
          </Text>
        </div>

        <Card style={{ borderRadius: 16, boxShadow: '0 8px 40px rgba(0,0,0,0.2)' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Title level={3} style={{ margin: 0 }}>Select a Role to Login</Title>
            <Paragraph type="secondary" style={{ margin: '8px 0 0' }}>
              Choose a user role to explore the platform with role-specific permissions and views.
            </Paragraph>
          </div>
          <Divider style={{ margin: '16px 0' }} />
          <Row gutter={[16, 16]}>
            {roleCards.map(({ role, icon, desc }) => (
              <Col xs={24} sm={12} md={8} key={role}>
                <Card
                  hoverable
                  onClick={() => handleLogin(role)}
                  style={{ textAlign: 'center', borderRadius: 12, height: '100%', borderColor: `var(--ant-color-${ROLE_COLORS[role]})` }}
                  styles={{ body: { padding: 20 } }}
                >
                  <div style={{ color: '#1a3c6e', marginBottom: 12 }}>{icon}</div>
                  <Text strong style={{ display: 'block', fontSize: 14, marginBottom: 8 }}>
                    {ROLE_LABELS[role]}
                  </Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>{desc}</Text>
                </Card>
              </Col>
            ))}
          </Row>
        </Card>

        <div style={{ textAlign: 'center', marginTop: 24, color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>
          TCH Phase 1 — Demo Environment | EN / 繁中 / 简中
        </div>
      </div>
    </div>
  );
}
