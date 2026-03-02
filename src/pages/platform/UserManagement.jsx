import React, { useState, useMemo } from 'react';
import {
  Table, Card, Button, Input, Select, Tag, Space, Modal, Form,
  Switch, Descriptions, Typography, Row, Col, message, Tooltip,
} from 'antd';
import {
  PlusOutlined, SearchOutlined, EyeOutlined, EditOutlined,
  StopOutlined, CheckCircleOutlined, UserOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth, ROLES, ROLE_LABELS, ROLE_COLORS } from '../../contexts/AuthContext';
import { users as initialUsers, companies } from '../../data/mockData';

const { Title } = Typography;
const { Option } = Select;

const ROLE_OPTIONS = Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label }));
const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
];

export default function UserManagement() {
  const { user: currentUser, isInternal } = useAuth();
  const [userData, setUserData] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState(null);
  const [companyFilter, setCompanyFilter] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [viewModal, setViewModal] = useState({ open: false, record: null });
  const [editModal, setEditModal] = useState({ open: false, record: null });
  const [createModal, setCreateModal] = useState(false);
  const [editForm] = Form.useForm();
  const [createForm] = Form.useForm();

  const isCompanyAdmin = currentUser?.role === ROLES.COMPANY_ADMIN;

  const filteredUsers = useMemo(() => {
    let list = userData;
    if (isCompanyAdmin) {
      list = list.filter((u) => u.companyId === currentUser.companyId);
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
      );
    }
    if (roleFilter) list = list.filter((u) => u.role === roleFilter);
    if (companyFilter) list = list.filter((u) => u.company === companyFilter);
    if (statusFilter) list = list.filter((u) => u.status === statusFilter);
    return list;
  }, [userData, search, roleFilter, companyFilter, statusFilter, isCompanyAdmin, currentUser]);

  const toggleStatus = (record) => {
    const next = record.status === 'active' ? 'suspended' : 'active';
    setUserData((prev) =>
      prev.map((u) => (u.id === record.id ? { ...u, status: next } : u)),
    );
    message.success(`User ${record.name} ${next === 'active' ? 'activated' : 'suspended'}`);
  };

  const openEdit = (record) => {
    editForm.setFieldsValue({
      ...record,
      statusActive: record.status === 'active',
    });
    setEditModal({ open: true, record });
  };

  const handleEdit = () => {
    editForm.validateFields().then((values) => {
      setUserData((prev) =>
        prev.map((u) =>
          u.id === editModal.record.id
            ? { ...u, ...values, status: values.statusActive ? 'active' : 'suspended' }
            : u,
        ),
      );
      message.success('User updated successfully');
      setEditModal({ open: false, record: null });
    });
  };

  const handleCreate = () => {
    createForm.validateFields().then((values) => {
      const comp = companies.find((c) => c.id === values.companyId);
      const newUser = {
        ...values,
        id: `U${String(userData.length + 100).padStart(3, '0')}`,
        company: comp?.name || '',
        status: 'active',
        createdAt: dayjs().format('YYYY-MM-DD'),
        lastLogin: null,
      };
      setUserData((prev) => [...prev, newUser]);
      message.success('User created successfully');
      createForm.resetFields();
      setCreateModal(false);
    });
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
    { title: 'Name', dataIndex: 'name', key: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
    { title: 'Email', dataIndex: 'email', key: 'email', ellipsis: true },
    {
      title: 'Company', dataIndex: 'company', key: 'company',
      hidden: isCompanyAdmin,
    },
    {
      title: 'Role', dataIndex: 'role', key: 'role',
      render: (role) => <Tag color={ROLE_COLORS[role]}>{ROLE_LABELS[role]}</Tag>,
    },
    {
      title: 'Status', dataIndex: 'status', key: 'status',
      render: (s) => <Tag color={s === 'active' ? 'green' : 'red'}>{s === 'active' ? 'Active' : 'Suspended'}</Tag>,
    },
    {
      title: 'Last Login', dataIndex: 'lastLogin', key: 'lastLogin',
      render: (v) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm') : '—'),
      sorter: (a, b) => dayjs(a.lastLogin || 0).unix() - dayjs(b.lastLogin || 0).unix(),
    },
    { title: 'Branch', dataIndex: 'branch', key: 'branch' },
    {
      title: 'Actions', key: 'actions', width: 180, fixed: 'right',
      render: (_, record) => (
        <Space>
          <Tooltip title="View"><Button size="small" icon={<EyeOutlined />} onClick={() => setViewModal({ open: true, record })} /></Tooltip>
          <Tooltip title="Edit"><Button size="small" icon={<EditOutlined />} onClick={() => openEdit(record)} /></Tooltip>
          <Tooltip title={record.status === 'active' ? 'Suspend' : 'Activate'}>
            <Button
              size="small"
              danger={record.status === 'active'}
              icon={record.status === 'active' ? <StopOutlined /> : <CheckCircleOutlined />}
              onClick={() => toggleStatus(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ].filter((c) => !c.hidden);

  const companyOptions = [...new Set(userData.map((u) => u.company))];

  return (
    <div>
      <Title level={3}><UserOutlined /> User Management</Title>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Input
              placeholder="Search name / email"
              prefix={<SearchOutlined />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select
              placeholder="Filter by role"
              value={roleFilter}
              onChange={setRoleFilter}
              allowClear
              style={{ width: '100%' }}
              options={ROLE_OPTIONS}
            />
          </Col>
          {!isCompanyAdmin && (
            <Col xs={24} sm={12} md={5}>
              <Select
                placeholder="Filter by company"
                value={companyFilter}
                onChange={setCompanyFilter}
                allowClear
                style={{ width: '100%' }}
              >
                {companyOptions.map((c) => <Option key={c} value={c}>{c}</Option>)}
              </Select>
            </Col>
          )}
          <Col xs={24} sm={12} md={4}>
            <Select
              placeholder="Status"
              value={statusFilter}
              onChange={setStatusFilter}
              allowClear
              style={{ width: '100%' }}
              options={STATUS_OPTIONS}
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateModal(true)}>
              Create User
            </Button>
          </Col>
        </Row>
      </Card>

      <Table
        dataSource={filteredUsers}
        columns={columns}
        rowKey="id"
        scroll={{ x: 1100 }}
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t) => `Total ${t} users` }}
      />

      {/* View Detail Modal */}
      <Modal
        title="User Details"
        open={viewModal.open}
        onCancel={() => setViewModal({ open: false, record: null })}
        footer={<Button onClick={() => setViewModal({ open: false, record: null })}>Close</Button>}
        width={600}
      >
        {viewModal.record && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="User ID">{viewModal.record.id}</Descriptions.Item>
            <Descriptions.Item label="Name">{viewModal.record.name}</Descriptions.Item>
            <Descriptions.Item label="Email">{viewModal.record.email}</Descriptions.Item>
            <Descriptions.Item label="Phone">{viewModal.record.phone}</Descriptions.Item>
            <Descriptions.Item label="Company">{viewModal.record.company}</Descriptions.Item>
            <Descriptions.Item label="Role">
              <Tag color={ROLE_COLORS[viewModal.record.role]}>{ROLE_LABELS[viewModal.record.role]}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Branch">{viewModal.record.branch}</Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color={viewModal.record.status === 'active' ? 'green' : 'red'}>
                {viewModal.record.status === 'active' ? 'Active' : 'Suspended'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Created">{viewModal.record.createdAt}</Descriptions.Item>
            <Descriptions.Item label="Last Login">
              {viewModal.record.lastLogin ? dayjs(viewModal.record.lastLogin).format('YYYY-MM-DD HH:mm:ss') : 'Never'}
            </Descriptions.Item>
            <Descriptions.Item label="Login History Summary">
              Last active {viewModal.record.lastLogin ? dayjs(viewModal.record.lastLogin).fromNow() : 'N/A'}.
              Account created on {viewModal.record.createdAt}.
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal
        title="Edit User"
        open={editModal.open}
        onCancel={() => setEditModal({ open: false, record: null })}
        onOk={handleEdit}
        okText="Save"
      >
        <Form form={editForm} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="role" label="Role" rules={[{ required: true }]}>
            <Select options={ROLE_OPTIONS} />
          </Form.Item>
          <Form.Item name="branch" label="Branch">
            <Input />
          </Form.Item>
          <Form.Item name="statusActive" label="Active" valuePropName="checked">
            <Switch checkedChildren="Active" unCheckedChildren="Suspended" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Create Modal */}
      <Modal
        title="Create New User"
        open={createModal}
        onCancel={() => { createForm.resetFields(); setCreateModal(false); }}
        onOk={handleCreate}
        okText="Create"
      >
        <Form form={createForm} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Name is required' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Valid email required' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="companyId" label="Company" rules={[{ required: true }]}>
            <Select placeholder="Select company">
              {companies.map((c) => <Option key={c.id} value={c.id}>{c.name}</Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="role" label="Role" rules={[{ required: true }]}>
            <Select options={ROLE_OPTIONS} placeholder="Select role" />
          </Form.Item>
          <Form.Item name="branch" label="Branch" rules={[{ required: true }]}>
            <Select placeholder="Select branch">
              <Option value="Central">Central</Option>
              <Option value="Tsim Sha Tsui">Tsim Sha Tsui</Option>
              <Option value="Mong Kok">Mong Kok</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
