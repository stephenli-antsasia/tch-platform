import React, { useState } from 'react';
import {
  Table, Button, Switch, Tag, Space, Typography, message,
} from 'antd';
import {
  CheckCircleOutlined, CloseCircleOutlined, EditOutlined, SaveOutlined,
} from '@ant-design/icons';
import { useAuth, ROLES, ROLE_LABELS, ROLE_COLORS } from '../../contexts/AuthContext';
import { users } from '../../data/mockData';

const { Title, Text } = Typography;

const ROLE_KEYS = [
  ROLES.EXTERNAL_USER,
  ROLES.COMPANY_ADMIN,
  ROLES.COUNTER_STAFF,
  ROLES.CERT_OFFICER,
  ROLES.SUPERVISOR,
  ROLES.ADMIN,
];

const PERMISSION_AREAS = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'tdec_list', label: 'TDEC List' },
  { key: 'tdec_create', label: 'TDEC Create' },
  { key: 'tdec_etas', label: 'TDEC ETAS' },
  { key: 'tdec_reports', label: 'TDEC Reports' },
  { key: 'hkco_list', label: 'HKCO List' },
  { key: 'hkco_create', label: 'HKCO Create' },
  { key: 'hkco_etas', label: 'HKCO ETAS' },
  { key: 'hkco_reports', label: 'HKCO Reports' },
  { key: 'users', label: 'Users' },
  { key: 'payments', label: 'Payments' },
  { key: 'membership', label: 'Membership' },
  { key: 'courier', label: 'Courier' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'documents', label: 'Documents' },
  { key: 'audit', label: 'Audit Trail' },
  { key: 'fee_config', label: 'Fee Config' },
  { key: 'holiday_config', label: 'Holiday Config' },
  { key: 'hscode_config', label: 'HS Code Config' },
  { key: 'branch_config', label: 'Branch Config' },
  { key: 'roles_config', label: 'Roles Config' },
  { key: 'ai_assistant', label: 'AI Assistant' },
  { key: 'ai_ocr', label: 'AI OCR' },
  { key: 'ai_precheck', label: 'AI Pre-check' },
];

const DEFAULT_MATRIX = (() => {
  const m = {};
  const defaults = {
    [ROLES.EXTERNAL_USER]: {
      dashboard: true, tdec_list: true, tdec_create: true, tdec_etas: false, tdec_reports: false,
      hkco_list: true, hkco_create: true, hkco_etas: false, hkco_reports: false,
      users: false, payments: true, membership: false, courier: true, notifications: true, documents: true, audit: false,
      fee_config: false, holiday_config: false, hscode_config: false, branch_config: false, roles_config: false,
      ai_assistant: true, ai_ocr: true, ai_precheck: true,
    },
    [ROLES.COMPANY_ADMIN]: {
      dashboard: true, tdec_list: true, tdec_create: true, tdec_etas: false, tdec_reports: false,
      hkco_list: true, hkco_create: true, hkco_etas: false, hkco_reports: false,
      users: true, payments: true, membership: true, courier: true, notifications: true, documents: true, audit: false,
      fee_config: false, holiday_config: false, hscode_config: false, branch_config: false, roles_config: false,
      ai_assistant: true, ai_ocr: true, ai_precheck: true,
    },
    [ROLES.COUNTER_STAFF]: {
      dashboard: true, tdec_list: true, tdec_create: true, tdec_etas: true, tdec_reports: false,
      hkco_list: true, hkco_create: false, hkco_etas: false, hkco_reports: false,
      users: false, payments: true, membership: false, courier: true, notifications: true, documents: true, audit: false,
      fee_config: false, holiday_config: false, hscode_config: false, branch_config: false, roles_config: false,
      ai_assistant: true, ai_ocr: true, ai_precheck: true,
    },
    [ROLES.CERT_OFFICER]: {
      dashboard: true, tdec_list: true, tdec_create: false, tdec_etas: false, tdec_reports: false,
      hkco_list: true, hkco_create: true, hkco_etas: true, hkco_reports: false,
      users: false, payments: true, membership: false, courier: true, notifications: true, documents: true, audit: false,
      fee_config: false, holiday_config: false, hscode_config: false, branch_config: false, roles_config: false,
      ai_assistant: true, ai_ocr: true, ai_precheck: true,
    },
    [ROLES.SUPERVISOR]: {
      dashboard: true, tdec_list: true, tdec_create: true, tdec_etas: true, tdec_reports: true,
      hkco_list: true, hkco_create: true, hkco_etas: true, hkco_reports: true,
      users: true, payments: true, membership: true, courier: true, notifications: true, documents: true, audit: true,
      fee_config: true, holiday_config: true, hscode_config: true, branch_config: true, roles_config: false,
      ai_assistant: true, ai_ocr: true, ai_precheck: true,
    },
    [ROLES.ADMIN]: {
      dashboard: true, tdec_list: true, tdec_create: true, tdec_etas: true, tdec_reports: true,
      hkco_list: true, hkco_create: true, hkco_etas: true, hkco_reports: true,
      users: true, payments: true, membership: true, courier: true, notifications: true, documents: true, audit: true,
      fee_config: true, holiday_config: true, hscode_config: true, branch_config: true, roles_config: true,
      ai_assistant: true, ai_ocr: true, ai_precheck: true,
    },
  };
  PERMISSION_AREAS.forEach((area) => {
    m[area.key] = {};
    ROLE_KEYS.forEach((role) => {
      m[area.key][role] = defaults[role]?.[area.key] ?? false;
    });
  });
  return m;
})();

export default function RolePermissions() {
  const { hasPermission } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [matrix, setMatrix] = useState(DEFAULT_MATRIX);

  if (!hasPermission('config', 'roles')) {
    return (
      <div style={{ textAlign: 'center', padding: 80 }}>
        <Title level={4}>Access Denied</Title>
        <Text type="secondary">You do not have permission to view this page.</Text>
      </div>
    );
  }

  const userCounts = {};
  ROLE_KEYS.forEach((role) => {
    userCounts[role] = users.filter((u) => u.role === role).length;
  });

  const togglePermission = (areaKey, role) => {
    setMatrix((prev) => ({
      ...prev,
      [areaKey]: {
        ...prev[areaKey],
        [role]: !prev[areaKey][role],
      },
    }));
  };

  const handleSave = () => {
    setEditMode(false);
    message.success('Permissions saved successfully');
  };

  const columns = [
    {
      title: 'Permission Area',
      dataIndex: 'label',
      fixed: 'left',
      width: 160,
      render: (text) => <Text strong>{text}</Text>,
    },
    ...ROLE_KEYS.map((role) => ({
      title: (
        <div style={{ textAlign: 'center' }}>
          <Tag color={ROLE_COLORS[role]}>{ROLE_LABELS[role]}</Tag>
          <br />
          <Text type="secondary" style={{ fontSize: 11 }}>
            {userCounts[role]} user{userCounts[role] !== 1 ? 's' : ''}
          </Text>
        </div>
      ),
      dataIndex: role,
      width: 140,
      align: 'center',
      render: (_, record) => {
        const allowed = matrix[record.key]?.[role] ?? false;
        if (editMode) {
          return (
            <Switch
              size="small"
              checked={allowed}
              onChange={() => togglePermission(record.key, role)}
            />
          );
        }
        return allowed ? (
          <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 18 }} />
        ) : (
          <CloseCircleOutlined style={{ color: '#ff4d4f', fontSize: 18 }} />
        );
      },
    })),
  ];

  const dataSource = PERMISSION_AREAS.map((area) => ({
    key: area.key,
    label: area.label,
  }));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>Role Permissions Matrix</Title>
        <Space>
          {editMode ? (
            <>
              <Button onClick={() => { setEditMode(false); setMatrix(DEFAULT_MATRIX); }}>Cancel</Button>
              <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>Save Permissions</Button>
            </>
          ) : (
            <Button icon={<EditOutlined />} onClick={() => setEditMode(true)}>Edit Permissions</Button>
          )}
        </Space>
      </div>

      <Table
        className="permission-matrix"
        rowKey="key"
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        scroll={{ x: 1100 }}
        size="middle"
        bordered
      />
    </div>
  );
}
