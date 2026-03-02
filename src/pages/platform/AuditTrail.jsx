import React, { useState, useMemo } from 'react';
import {
  Table, Card, Button, Input, Select, Tag, Typography, Row, Col,
  DatePicker, Space, Statistic, message, Result,
} from 'antd';
import {
  AuditOutlined, SearchOutlined, ExportOutlined, LockOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { auditTrail as initialAudit } from '../../data/mockData';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const ACTION_COLORS = {
  CREATE: 'blue',
  EDIT: 'cyan',
  SIGN: 'geekblue',
  SUBMIT: 'green',
  PAYMENT: 'gold',
  TSW_RESPONSE: 'purple',
  AI_ASSIST: 'magenta',
  AI_PRECHECK: 'magenta',
  ETAS_CREATE: 'orange',
  ETAS_SUBMIT: 'orange',
  CONFIG_UPDATE: 'red',
  USER_LOGIN: 'default',
};

export default function AuditTrail() {
  const { hasPermission } = useAuth();
  const navigate = useNavigate();

  const canAccess = hasPermission('platform', 'audit');

  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState(null);
  const [moduleFilter, setModuleFilter] = useState(null);
  const [actionFilter, setActionFilter] = useState(null);
  const [userFilter, setUserFilter] = useState(null);

  const actionTypes = useMemo(() => [...new Set(initialAudit.map((a) => a.action))], []);
  const userNames = useMemo(() => [...new Set(initialAudit.map((a) => a.userName))], []);

  const filtered = useMemo(() => {
    let list = initialAudit;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          (a.refId && a.refId.toLowerCase().includes(q)) ||
          a.details.toLowerCase().includes(q) ||
          a.userName.toLowerCase().includes(q),
      );
    }
    if (dateRange && dateRange[0] && dateRange[1]) {
      list = list.filter((a) => {
        const d = dayjs(a.timestamp);
        return d.isAfter(dateRange[0].startOf('day')) && d.isBefore(dateRange[1].endOf('day'));
      });
    }
    if (moduleFilter) list = list.filter((a) => a.module === moduleFilter);
    if (actionFilter) list = list.filter((a) => a.action === actionFilter);
    if (userFilter) list = list.filter((a) => a.userName === userFilter);
    return list.sort((a, b) => dayjs(b.timestamp).unix() - dayjs(a.timestamp).unix());
  }, [search, dateRange, moduleFilter, actionFilter, userFilter]);

  const handleExport = () => {
    message.success(`Exported ${filtered.length} audit records`);
  };

  const handleRefClick = (refId) => {
    if (!refId) return;
    if (refId.startsWith('TDEC')) navigate(`/tdec/${refId}`);
    else if (refId.startsWith('HKCO')) navigate(`/hkco/${refId}`);
  };

  if (!canAccess) {
    return (
      <Result
        status="403"
        icon={<LockOutlined />}
        title="Access Denied"
        subTitle="You do not have permission to view the audit trail. This feature requires supervisor or admin privileges."
      />
    );
  }

  const columns = [
    {
      title: 'Timestamp', dataIndex: 'timestamp', key: 'timestamp', width: 170,
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      sorter: (a, b) => dayjs(a.timestamp).unix() - dayjs(b.timestamp).unix(),
      defaultSortOrder: 'descend',
    },
    {
      title: 'Action', dataIndex: 'action', key: 'action', width: 130,
      render: (a) => <Tag color={ACTION_COLORS[a] || 'default'}>{a}</Tag>,
    },
    {
      title: 'Module', dataIndex: 'module', key: 'module', width: 100,
      render: (m) => {
        const colors = { TDEC: 'blue', HKCO: 'purple', SYSTEM: 'orange' };
        return <Tag color={colors[m]}>{m}</Tag>;
      },
    },
    {
      title: 'Reference ID', dataIndex: 'refId', key: 'refId', width: 170,
      render: (v) =>
        v ? (
          <Button type="link" size="small" onClick={() => handleRefClick(v)} style={{ padding: 0 }}>
            {v}
          </Button>
        ) : '—',
    },
    { title: 'User', dataIndex: 'userName', key: 'userName', width: 130 },
    { title: 'Details', dataIndex: 'details', key: 'details', ellipsis: true },
    { title: 'IP Address', dataIndex: 'ipAddress', key: 'ipAddress', width: 140 },
  ];

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
        <Col>
          <Title level={3} style={{ margin: 0 }}><AuditOutlined /> Audit Trail</Title>
        </Col>
        <Col>
          <Statistic title="Total Records" value={filtered.length} style={{ display: 'inline-block' }} />
        </Col>
      </Row>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={6}>
            <Input
              placeholder="Search ref, details, user..."
              prefix={<SearchOutlined />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <RangePicker style={{ width: '100%' }} onChange={setDateRange} />
          </Col>
          <Col xs={24} sm={8} md={3}>
            <Select placeholder="Module" value={moduleFilter} onChange={setModuleFilter} allowClear style={{ width: '100%' }}>
              <Option value="TDEC">TDEC</Option>
              <Option value="HKCO">HKCO</Option>
              <Option value="SYSTEM">SYSTEM</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8} md={4}>
            <Select placeholder="Action" value={actionFilter} onChange={setActionFilter} allowClear style={{ width: '100%' }}>
              {actionTypes.map((a) => <Option key={a} value={a}>{a}</Option>)}
            </Select>
          </Col>
          <Col xs={24} sm={8} md={3}>
            <Select placeholder="User" value={userFilter} onChange={setUserFilter} allowClear style={{ width: '100%' }}>
              {userNames.map((u) => <Option key={u} value={u}>{u}</Option>)}
            </Select>
          </Col>
          <Col xs={24} sm={12} md={3}>
            <Button icon={<ExportOutlined />} onClick={handleExport}>Export</Button>
          </Col>
        </Row>
      </Card>

      <Table
        dataSource={filtered}
        columns={columns}
        rowKey="id"
        scroll={{ x: 1200 }}
        pagination={{ pageSize: 15, showSizeChanger: true, showTotal: (t) => `Total ${t} records` }}
        expandable={{
          expandedRowRender: (record) => (
            <div style={{ padding: '8px 0' }}>
              <Text strong>Full Details:</Text>
              <p style={{ margin: '4px 0 0' }}>{record.details}</p>
              <Space style={{ marginTop: 8 }}>
                <Text type="secondary">User ID: {record.userId}</Text>
                <Text type="secondary">IP: {record.ipAddress}</Text>
                <Text type="secondary">Time: {dayjs(record.timestamp).format('YYYY-MM-DD HH:mm:ss')}</Text>
              </Space>
            </div>
          ),
        }}
      />
    </div>
  );
}
