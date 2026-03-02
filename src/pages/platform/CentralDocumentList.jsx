import React, { useState, useMemo } from 'react';
import {
  Table, Card, Button, Input, Select, Tag, Typography, Row, Col,
  Statistic, DatePicker, Space,
} from 'antd';
import {
  FileTextOutlined, SearchOutlined, FileDoneOutlined,
  ClockCircleOutlined, CheckCircleOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { tdecDeclarations, hkcoApplications } from '../../data/mockData';

const { Title } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const STATUS_COLORS = {
  draft: 'default',
  pending_sign: 'processing',
  signed: 'blue',
  submitted: 'cyan',
  acknowledged: 'green',
  approved: 'green',
  query: 'orange',
  rejected: 'red',
  resubmitted: 'purple',
  cancelled: 'default',
};

const STATUS_LABELS = {
  draft: 'Draft',
  pending_sign: 'Pending Signature',
  signed: 'Signed',
  submitted: 'Submitted',
  acknowledged: 'Acknowledged',
  approved: 'Approved',
  query: 'Query',
  rejected: 'Rejected',
  resubmitted: 'Re-submitted',
  cancelled: 'Cancelled',
};

function normalizeDocuments() {
  const tdec = tdecDeclarations.map((d) => ({
    key: d.id,
    refId: d.id,
    module: 'TDEC',
    type: d.formType,
    status: d.status,
    companyId: d.companyId,
    company: d.companyName,
    description: d.goodsDesc,
    createdAt: d.createdAt,
    updatedAt: d.submittedAt || d.createdAt,
  }));
  const hkco = hkcoApplications.map((a) => ({
    key: a.id,
    refId: a.id,
    module: 'HKCO',
    type: a.coType,
    status: a.status,
    companyId: a.companyId,
    company: a.companyName,
    description: a.goodsDesc,
    createdAt: a.createdAt,
    updatedAt: a.submittedAt || a.createdAt,
  }));
  return [...tdec, ...hkco];
}

export default function CentralDocumentList() {
  const { user: currentUser, isInternal } = useAuth();
  const navigate = useNavigate();
  const allDocs = useMemo(() => normalizeDocuments(), []);
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [dateRange, setDateRange] = useState(null);

  const external = !isInternal();

  const filtered = useMemo(() => {
    let list = allDocs;
    if (external) {
      list = list.filter((d) => d.companyId === currentUser?.companyId);
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (d) =>
          d.refId.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.company.toLowerCase().includes(q),
      );
    }
    if (moduleFilter) list = list.filter((d) => d.module === moduleFilter);
    if (statusFilter) list = list.filter((d) => d.status === statusFilter);
    if (dateRange && dateRange[0] && dateRange[1]) {
      list = list.filter((d) => {
        const dt = dayjs(d.createdAt);
        return dt.isAfter(dateRange[0].startOf('day')) && dt.isBefore(dateRange[1].endOf('day'));
      });
    }
    return list;
  }, [allDocs, search, moduleFilter, statusFilter, dateRange, external, currentUser]);

  const summary = useMemo(() => {
    const base = external ? allDocs.filter((d) => d.companyId === currentUser?.companyId) : allDocs;
    return {
      totalTDEC: base.filter((d) => d.module === 'TDEC').length,
      totalHKCO: base.filter((d) => d.module === 'HKCO').length,
      pending: base.filter((d) => ['draft', 'pending_sign', 'submitted'].includes(d.status)).length,
      completed: base.filter((d) => ['acknowledged', 'approved'].includes(d.status)).length,
    };
  }, [allDocs, external, currentUser]);

  const handleRowClick = (record) => {
    if (record.module === 'TDEC') navigate(`/tdec/${record.refId}`);
    else navigate(`/hkco/${record.refId}`);
  };

  const allStatuses = [...new Set(allDocs.map((d) => d.status))];

  const columns = [
    {
      title: 'Reference ID', dataIndex: 'refId', key: 'refId', width: 170,
      render: (v, r) => (
        <Button type="link" size="small" onClick={() => handleRowClick(r)} style={{ padding: 0 }}>{v}</Button>
      ),
    },
    {
      title: 'Module', dataIndex: 'module', key: 'module', width: 90,
      render: (v) => <Tag color={v === 'TDEC' ? 'blue' : 'purple'}>{v}</Tag>,
    },
    { title: 'Type', dataIndex: 'type', key: 'type', width: 100 },
    {
      title: 'Status', dataIndex: 'status', key: 'status', width: 140,
      render: (s) => <Tag color={STATUS_COLORS[s]}>{STATUS_LABELS[s] || s}</Tag>,
    },
    { title: 'Company', dataIndex: 'company', key: 'company', hidden: external },
    { title: 'Description', dataIndex: 'description', key: 'description', ellipsis: true },
    {
      title: 'Created', dataIndex: 'createdAt', key: 'createdAt', width: 150,
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm'),
      sorter: (a, b) => dayjs(a.createdAt).unix() - dayjs(b.createdAt).unix(),
    },
    {
      title: 'Last Updated', dataIndex: 'updatedAt', key: 'updatedAt', width: 150,
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm'),
      sorter: (a, b) => dayjs(a.updatedAt).unix() - dayjs(b.updatedAt).unix(),
    },
  ].filter((c) => !c.hidden);

  return (
    <div>
      <Title level={3}><FileTextOutlined /> Central Document List</Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}>
          <Card size="small"><Statistic title="Total TDEC" value={summary.totalTDEC} prefix={<FileDoneOutlined />} valueStyle={{ color: '#1890ff' }} /></Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small"><Statistic title="Total HKCO" value={summary.totalHKCO} prefix={<FileDoneOutlined />} valueStyle={{ color: '#722ed1' }} /></Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small"><Statistic title="Pending" value={summary.pending} prefix={<ClockCircleOutlined />} valueStyle={{ color: '#faad14' }} /></Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small"><Statistic title="Completed" value={summary.completed} prefix={<CheckCircleOutlined />} valueStyle={{ color: '#52c41a' }} /></Card>
        </Col>
      </Row>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={7}>
            <Input
              placeholder="Search reference, description, company..."
              prefix={<SearchOutlined />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select placeholder="Module" value={moduleFilter} onChange={setModuleFilter} allowClear style={{ width: '100%' }}>
              <Option value="TDEC">TDEC</Option>
              <Option value="HKCO">HKCO</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select placeholder="Status" value={statusFilter} onChange={setStatusFilter} allowClear style={{ width: '100%' }}>
              {allStatuses.map((s) => <Option key={s} value={s}>{STATUS_LABELS[s] || s}</Option>)}
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <RangePicker style={{ width: '100%' }} onChange={setDateRange} />
          </Col>
        </Row>
      </Card>

      <Table
        dataSource={filtered}
        columns={columns}
        rowKey="key"
        scroll={{ x: 1100 }}
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t) => `Total ${t} documents` }}
        onRow={(record) => ({
          onClick: () => handleRowClick(record),
          style: { cursor: 'pointer' },
        })}
      />
    </div>
  );
}
