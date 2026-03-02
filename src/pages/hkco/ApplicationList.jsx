import React, { useState, useMemo } from 'react';
import {
  Table, Tag, Button, Input, Select, DatePicker, Space, Card, Row, Col, Badge, Tooltip, Typography, message,
} from 'antd';
import {
  PlusOutlined, EyeOutlined, PrinterOutlined, ReloadOutlined,
  SearchOutlined, SafetyCertificateOutlined, ThunderboltOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { hkcoApplications, HKCO_TYPES, HKCO_STATUSES } from '../../data/mockData';

const { RangePicker } = DatePicker;
const { Title } = Typography;

const CO_TYPE_COLORS = { CHKO: 'blue', COP: 'cyan', CEPA: 'volcano', FORM_AHK: 'purple' };

export default function ApplicationList() {
  const { user, isInternal, hasPermission } = useAuth();
  const navigate = useNavigate();

  const [data] = useState(hkcoApplications);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState([]);
  const [statusFilter, setStatusFilter] = useState([]);
  const [dateRange, setDateRange] = useState(null);

  const filtered = useMemo(() => {
    let list = isInternal() ? data : data.filter(a => a.companyId === user?.companyId);

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(a =>
        a.id.toLowerCase().includes(q) ||
        a.companyName.toLowerCase().includes(q) ||
        a.goodsDesc.toLowerCase().includes(q) ||
        (a.certNo && a.certNo.toLowerCase().includes(q))
      );
    }
    if (typeFilter.length) list = list.filter(a => typeFilter.includes(a.coType));
    if (statusFilter.length) list = list.filter(a => statusFilter.includes(a.status));
    if (dateRange?.[0] && dateRange?.[1]) {
      const start = dateRange[0].startOf('day').valueOf();
      const end = dateRange[1].endOf('day').valueOf();
      list = list.filter(a => {
        const t = new Date(a.createdAt).getTime();
        return t >= start && t <= end;
      });
    }
    return list;
  }, [data, search, typeFilter, statusFilter, dateRange, user, isInternal]);

  const columns = [
    {
      title: 'Application ID',
      dataIndex: 'id',
      sorter: (a, b) => a.id.localeCompare(b.id),
      render: (id, record) => (
        <Space>
          <a onClick={() => navigate(`/hkco/${id}`)}>{id}</a>
          {record.isETAS && (
            <Tooltip title="ETAS Application">
              <Badge count={<ThunderboltOutlined style={{ color: '#722ed1', fontSize: 14 }} />} />
            </Tooltip>
          )}
        </Space>
      ),
    },
    {
      title: 'CO Type',
      dataIndex: 'coType',
      width: 120,
      render: (t) => <Tag color={CO_TYPE_COLORS[t] || 'default'}>{t}</Tag>,
      filters: HKCO_TYPES.map(t => ({ text: t.label, value: t.value })),
      onFilter: (v, r) => r.coType === v,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      width: 150,
      render: (s) => {
        const st = HKCO_STATUSES.find(x => x.value === s);
        return <Tag color={st?.color || 'default'}>{st?.label || s}</Tag>;
      },
    },
    {
      title: 'Company',
      dataIndex: 'companyName',
      ellipsis: true,
      sorter: (a, b) => a.companyName.localeCompare(b.companyName),
    },
    {
      title: 'Goods',
      dataIndex: 'goodsDesc',
      ellipsis: true,
    },
    {
      title: 'FOB Value',
      dataIndex: 'fobValue',
      width: 130,
      sorter: (a, b) => a.fobValue - b.fobValue,
      render: (v, r) => `${r.currency} ${v?.toLocaleString()}`,
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      width: 110,
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      defaultSortOrder: 'descend',
      render: (d) => new Date(d).toLocaleDateString('en-GB'),
    },
    {
      title: 'Certificate No',
      dataIndex: 'certNo',
      width: 160,
      render: (v) => v || <span style={{ color: '#bbb' }}>—</span>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 180,
      render: (_, record) => (
        <Space size="small">
          <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(`/hkco/${record.id}`)}>
            View
          </Button>
          {record.status === 'approved' && (
            <Tooltip title="Print Certificate">
              <Button
                size="small"
                icon={<PrinterOutlined />}
                onClick={(e) => { e.stopPropagation(); message.info('Generating certificate PDF...'); }}
              />
            </Tooltip>
          )}
          {record.status === 'query' && (
            <Button
              size="small"
              type="primary"
              ghost
              icon={<ReloadOutlined />}
              onClick={(e) => { e.stopPropagation(); navigate(`/hkco/${record.id}`); }}
            >
              Re-submit
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={3} style={{ margin: 0 }}>
          <SafetyCertificateOutlined style={{ marginRight: 8 }} />
          HKCO Applications
        </Title>
        {hasPermission('hkco', 'create') && (
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/hkco/create')}>
            New Application
          </Button>
        )}
      </div>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[12, 12]} align="middle">
          <Col xs={24} sm={12} md={6}>
            <Input
              placeholder="Search ID, company, goods, cert no..."
              prefix={<SearchOutlined />}
              value={search}
              onChange={e => setSearch(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select
              mode="multiple"
              placeholder="CO Type"
              style={{ width: '100%' }}
              value={typeFilter}
              onChange={setTypeFilter}
              allowClear
              options={HKCO_TYPES.map(t => ({ value: t.value, label: t.value }))}
              maxTagCount="responsive"
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select
              mode="multiple"
              placeholder="Status"
              style={{ width: '100%' }}
              value={statusFilter}
              onChange={setStatusFilter}
              allowClear
              options={HKCO_STATUSES.map(s => ({ value: s.value, label: s.label }))}
              maxTagCount="responsive"
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <RangePicker style={{ width: '100%' }} onChange={setDateRange} />
          </Col>
          <Col xs={24} sm={12} md={3}>
            <Button
              block
              onClick={() => { setSearch(''); setTypeFilter([]); setStatusFilter([]); setDateRange(null); }}
            >
              Reset
            </Button>
          </Col>
        </Row>
      </Card>

      <Card>
        <Table
          columns={columns}
          dataSource={filtered}
          rowKey="id"
          size="middle"
          pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t) => `${t} applications` }}
          onRow={(record) => ({
            onClick: () => navigate(`/hkco/${record.id}`),
            style: { cursor: 'pointer' },
          })}
          scroll={{ x: 1200 }}
        />
      </Card>
    </div>
  );
}
