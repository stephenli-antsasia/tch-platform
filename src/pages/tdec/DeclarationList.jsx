import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table, Tag, Button, Input, Select, DatePicker, Space, Card, Row, Col, Badge, Tooltip,
} from 'antd';
import {
  SearchOutlined, EyeOutlined, ReloadOutlined, PlusOutlined, RobotOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth } from '../../contexts/AuthContext';
import {
  tdecDeclarations as initialDeclarations,
  TDEC_FORM_TYPES,
  TDEC_STATUSES,
} from '../../data/mockData';

const { RangePicker } = DatePicker;

const statusMap = Object.fromEntries(TDEC_STATUSES.map((s) => [s.value, s]));

export default function DeclarationList() {
  const navigate = useNavigate();
  const { user, isInternal } = useAuth();

  const [declarations, setDeclarations] = useState(() => [...initialDeclarations]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState([]);
  const [formTypeFilter, setFormTypeFilter] = useState([]);
  const [dateRange, setDateRange] = useState(null);

  const filtered = useMemo(() => {
    let data = declarations;

    if (!isInternal()) {
      data = data.filter((d) => d.companyId === user?.companyId);
    }

    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (d) =>
          d.id.toLowerCase().includes(q) ||
          d.goodsDesc.toLowerCase().includes(q) ||
          d.companyName.toLowerCase().includes(q) ||
          (d.tswRef && d.tswRef.toLowerCase().includes(q)),
      );
    }

    if (statusFilter.length) {
      data = data.filter((d) => statusFilter.includes(d.status));
    }

    if (formTypeFilter.length) {
      data = data.filter((d) => formTypeFilter.includes(d.formType));
    }

    if (dateRange && dateRange[0] && dateRange[1]) {
      const start = dateRange[0].startOf('day');
      const end = dateRange[1].endOf('day');
      data = data.filter((d) => {
        const created = dayjs(d.createdAt);
        return created.isAfter(start) && created.isBefore(end);
      });
    }

    return data;
  }, [declarations, search, statusFilter, formTypeFilter, dateRange, user, isInternal]);

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 180,
      render: (id, record) => (
        <Space>
          <a onClick={() => navigate(`/tdec/${id}`)}>{id}</a>
          {record.isETAS && (
            <Tag color="geekblue" style={{ marginLeft: 4 }}>
              <RobotOutlined /> ETAS
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: 'Form Type',
      dataIndex: 'formType',
      key: 'formType',
      width: 80,
      render: (v) => <Tag>{v}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 140,
      render: (v) => {
        const s = statusMap[v];
        return s ? <Tag color={s.color}>{s.label}</Tag> : v;
      },
    },
    {
      title: 'Company',
      dataIndex: 'companyName',
      key: 'companyName',
      width: 180,
      ellipsis: true,
    },
    {
      title: 'Goods Description',
      dataIndex: 'goodsDesc',
      key: 'goodsDesc',
      ellipsis: true,
    },
    {
      title: 'Value',
      key: 'value',
      width: 140,
      render: (_, r) => `${r.currency} ${r.value?.toLocaleString() ?? '-'}`,
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
      sorter: (a, b) => dayjs(a.createdAt).unix() - dayjs(b.createdAt).unix(),
      defaultSortOrder: 'descend',
      render: (v) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm') : '-'),
    },
    {
      title: 'TSW Ref',
      dataIndex: 'tswRef',
      key: 'tswRef',
      width: 190,
      render: (v) => v || <span style={{ color: '#bbb' }}>—</span>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Tooltip title="View">
            <Button
              size="small"
              icon={<EyeOutlined />}
              onClick={() => navigate(`/tdec/${record.id}`)}
            />
          </Tooltip>
          {record.status === 'query' && (
            <Button
              size="small"
              type="primary"
              danger
              onClick={() => navigate(`/tdec/${record.id}`)}
            >
              Re-submit
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const handleReset = () => {
    setSearch('');
    setStatusFilter([]);
    setFormTypeFilter([]);
    setDateRange(null);
  };

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[12, 12]} align="middle">
          <Col xs={24} sm={12} md={6}>
            <Input
              placeholder="Search ID, goods, company, TSW ref…"
              prefix={<SearchOutlined />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select
              mode="multiple"
              placeholder="Form Type"
              value={formTypeFilter}
              onChange={setFormTypeFilter}
              options={TDEC_FORM_TYPES}
              style={{ width: '100%' }}
              allowClear
              maxTagCount="responsive"
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select
              mode="multiple"
              placeholder="Status"
              value={statusFilter}
              onChange={setStatusFilter}
              options={TDEC_STATUSES.map((s) => ({ value: s.value, label: s.label }))}
              style={{ width: '100%' }}
              allowClear
              maxTagCount="responsive"
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <RangePicker
              value={dateRange}
              onChange={setDateRange}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={24} md={3}>
            <Space>
              <Tooltip title="Reset filters">
                <Button icon={<ReloadOutlined />} onClick={handleReset} />
              </Tooltip>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => navigate('/tdec/new')}
              >
                New
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <Card
        title={
          <Space>
            <span>TDEC Declarations</span>
            <Badge count={filtered.length} showZero style={{ backgroundColor: '#1677ff' }} />
          </Space>
        }
      >
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filtered}
          pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t) => `${t} records` }}
          scroll={{ x: 1300 }}
          size="middle"
          onRow={(record) => ({
            onClick: () => navigate(`/tdec/${record.id}`),
            style: { cursor: 'pointer' },
          })}
          locale={{ emptyText: 'No declarations found' }}
        />
      </Card>
    </div>
  );
}
