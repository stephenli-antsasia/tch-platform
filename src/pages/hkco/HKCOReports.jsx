import React, { useState, useMemo } from 'react';
import {
  Card, Tabs, Table, Tag, DatePicker, Button, Row, Col, Statistic, Space,
  Typography, message, Alert, Timeline,
} from 'antd';
import {
  BarChartOutlined, CalendarOutlined, DollarOutlined, SafetyCertificateOutlined,
  AuditOutlined, DownloadOutlined, FileExcelOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { hkcoApplications, HKCO_TYPES, HKCO_STATUSES, auditTrail, paymentMethods } from '../../data/mockData';

const { RangePicker } = DatePicker;
const { Title, Text } = Typography;

export default function HKCOReports() {
  const { hasPermission } = useAuth();
  const [dateRange, setDateRange] = useState(null);

  if (!hasPermission('hkco', 'reports')) {
    return (
      <Card>
        <Alert type="error" message="Access Denied" description="You do not have permission to view HKCO reports." showIcon />
      </Card>
    );
  }

  const filteredApps = useMemo(() => {
    if (!dateRange?.[0] || !dateRange?.[1]) return hkcoApplications;
    const start = dateRange[0].startOf('day').valueOf();
    const end = dateRange[1].endOf('day').valueOf();
    return hkcoApplications.filter(a => {
      const t = new Date(a.createdAt).getTime();
      return t >= start && t <= end;
    });
  }, [dateRange]);

  const hkcoAudit = useMemo(() => {
    const logs = auditTrail.filter(a => a.module === 'HKCO');
    if (!dateRange?.[0] || !dateRange?.[1]) return logs;
    const start = dateRange[0].startOf('day').valueOf();
    const end = dateRange[1].endOf('day').valueOf();
    return logs.filter(a => {
      const t = new Date(a.timestamp).getTime();
      return t >= start && t <= end;
    });
  }, [dateRange]);

  const exportCSV = (label) => message.info(`Exported ${label} to CSV`);

  // Volume Summary
  const statusCounts = HKCO_STATUSES.map(s => ({
    key: s.value,
    status: s.label,
    color: s.color,
    count: filteredApps.filter(a => a.status === s.value).length,
  })).filter(s => s.count > 0);

  const typeCounts = HKCO_TYPES.map(t => ({
    key: t.value,
    type: t.label,
    count: filteredApps.filter(a => a.coType === t.value).length,
  }));

  const branches = [...new Set(hkcoApplications.map(a => a.branch))];
  const branchCounts = branches.map(b => ({
    key: b,
    branch: b,
    total: filteredApps.filter(a => a.branch === b).length,
    approved: filteredApps.filter(a => a.branch === b && a.status === 'approved').length,
    pending: filteredApps.filter(a => a.branch === b && ['submitted', 'acknowledged', 'pending_sign'].includes(a.status)).length,
  }));

  // Daily Report
  const dailyData = filteredApps.map(a => ({
    key: a.id,
    id: a.id,
    coType: a.coType,
    status: a.status,
    companyName: a.companyName,
    goodsDesc: a.goodsDesc,
    fobValue: a.fobValue,
    currency: a.currency,
    createdAt: a.createdAt,
  }));

  // Financial
  const paymentSummary = paymentMethods.map(m => {
    const apps = filteredApps.filter(a => a.paymentMethod === m);
    return {
      key: m,
      method: m,
      count: apps.length,
      total: apps.reduce((s, a) => s + (a.paymentAmount || 0), 0),
    };
  }).filter(p => p.count > 0);

  const totalRevenue = filteredApps.reduce((s, a) => s + (a.paymentAmount || 0), 0);

  // Certificate Log
  const certApps = filteredApps.filter(a => a.status === 'approved' && a.certNo);

  const tabItems = [
    {
      key: 'volume',
      label: <><BarChartOutlined /> Volume Summary</>,
      children: (
        <div>
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={12} sm={6}>
              <Card><Statistic title="Total Applications" value={filteredApps.length} prefix={<SafetyCertificateOutlined />} /></Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card><Statistic title="Approved" value={filteredApps.filter(a => a.status === 'approved').length} valueStyle={{ color: '#52c41a' }} /></Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card><Statistic title="Pending" value={filteredApps.filter(a => ['submitted', 'acknowledged', 'pending_sign'].includes(a.status)).length} valueStyle={{ color: '#1890ff' }} /></Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card><Statistic title="Queries / Rejected" value={filteredApps.filter(a => ['query', 'rejected'].includes(a.status)).length} valueStyle={{ color: '#ff4d4f' }} /></Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Card title="By Status" size="small" extra={<Button size="small" icon={<DownloadOutlined />} onClick={() => exportCSV('Status Summary')}>Export</Button>}>
                <Table
                  dataSource={statusCounts}
                  columns={[
                    { title: 'Status', dataIndex: 'status', render: (s, r) => <Tag color={r.color}>{s}</Tag> },
                    { title: 'Count', dataIndex: 'count', align: 'center' },
                  ]}
                  pagination={false}
                  size="small"
                />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card title="By CO Type" size="small" extra={<Button size="small" icon={<DownloadOutlined />} onClick={() => exportCSV('CO Type Summary')}>Export</Button>}>
                <Table
                  dataSource={typeCounts}
                  columns={[
                    { title: 'CO Type', dataIndex: 'type', ellipsis: true },
                    { title: 'Count', dataIndex: 'count', align: 'center' },
                  ]}
                  pagination={false}
                  size="small"
                />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card title="By Branch" size="small" extra={<Button size="small" icon={<DownloadOutlined />} onClick={() => exportCSV('Branch Summary')}>Export</Button>}>
                <Table
                  dataSource={branchCounts}
                  columns={[
                    { title: 'Branch', dataIndex: 'branch' },
                    { title: 'Total', dataIndex: 'total', align: 'center' },
                    { title: 'Approved', dataIndex: 'approved', align: 'center' },
                    { title: 'Pending', dataIndex: 'pending', align: 'center' },
                  ]}
                  pagination={false}
                  size="small"
                />
              </Card>
            </Col>
          </Row>
        </div>
      ),
    },
    {
      key: 'daily',
      label: <><CalendarOutlined /> Daily Report</>,
      children: (
        <Card
          title="Daily Applications"
          extra={<Button icon={<FileExcelOutlined />} onClick={() => exportCSV('Daily Report')}>Export CSV</Button>}
        >
          <Table
            dataSource={dailyData}
            columns={[
              { title: 'ID', dataIndex: 'id', width: 160 },
              {
                title: 'CO Type',
                dataIndex: 'coType',
                width: 100,
                render: (t) => <Tag>{t}</Tag>,
              },
              {
                title: 'Status',
                dataIndex: 'status',
                width: 140,
                render: (s) => {
                  const st = HKCO_STATUSES.find(x => x.value === s);
                  return <Tag color={st?.color}>{st?.label || s}</Tag>;
                },
              },
              { title: 'Company', dataIndex: 'companyName', ellipsis: true },
              { title: 'Goods', dataIndex: 'goodsDesc', ellipsis: true },
              {
                title: 'FOB Value',
                dataIndex: 'fobValue',
                width: 120,
                render: (v, r) => `${r.currency} ${v?.toLocaleString()}`,
              },
              {
                title: 'Created',
                dataIndex: 'createdAt',
                width: 110,
                render: (d) => new Date(d).toLocaleDateString('en-GB'),
                sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
                defaultSortOrder: 'descend',
              },
            ]}
            size="small"
            pagination={{ pageSize: 10, showTotal: (t) => `${t} records` }}
          />
        </Card>
      ),
    },
    {
      key: 'financial',
      label: <><DollarOutlined /> Financial</>,
      children: (
        <div>
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={12} sm={8}>
              <Card><Statistic title="Total Revenue" value={totalRevenue} prefix="HKD" precision={0} /></Card>
            </Col>
            <Col xs={12} sm={8}>
              <Card><Statistic title="Paid Applications" value={filteredApps.filter(a => a.paymentMethod).length} /></Card>
            </Col>
            <Col xs={12} sm={8}>
              <Card><Statistic title="Unpaid / Pending" value={filteredApps.filter(a => !a.paymentMethod).length} valueStyle={{ color: '#faad14' }} /></Card>
            </Col>
          </Row>
          <Card
            title="Payment Summary by Method"
            extra={<Button icon={<FileExcelOutlined />} onClick={() => exportCSV('Financial Report')}>Export CSV</Button>}
          >
            <Table
              dataSource={paymentSummary}
              columns={[
                { title: 'Payment Method', dataIndex: 'method' },
                { title: 'Transactions', dataIndex: 'count', align: 'center' },
                { title: 'Total Amount (HKD)', dataIndex: 'total', align: 'right', render: (v) => `$${v.toLocaleString()}.00` },
              ]}
              pagination={false}
              size="small"
              summary={() => (
                <Table.Summary.Row>
                  <Table.Summary.Cell><Text strong>Grand Total</Text></Table.Summary.Cell>
                  <Table.Summary.Cell align="center"><Text strong>{paymentSummary.reduce((s, p) => s + p.count, 0)}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell align="right"><Text strong>${totalRevenue.toLocaleString()}.00</Text></Table.Summary.Cell>
                </Table.Summary.Row>
              )}
            />
          </Card>
        </div>
      ),
    },
    {
      key: 'certificates',
      label: <><SafetyCertificateOutlined /> Certificate Log</>,
      children: (
        <Card
          title="Approved Certificates"
          extra={<Button icon={<FileExcelOutlined />} onClick={() => exportCSV('Certificate Log')}>Export CSV</Button>}
        >
          <Table
            dataSource={certApps.map(a => ({ ...a, key: a.id }))}
            columns={[
              { title: 'Certificate No', dataIndex: 'certNo', width: 170, render: (v) => <Text copyable>{v}</Text> },
              { title: 'Application ID', dataIndex: 'id', width: 160 },
              { title: 'CO Type', dataIndex: 'coType', width: 100, render: (t) => <Tag>{t}</Tag> },
              { title: 'Company', dataIndex: 'companyName', ellipsis: true },
              { title: 'Goods', dataIndex: 'goodsDesc', ellipsis: true },
              {
                title: 'Approved Date',
                dataIndex: 'approvedAt',
                width: 120,
                render: (d) => d ? new Date(d).toLocaleDateString('en-GB') : '—',
                sorter: (a, b) => new Date(a.approvedAt) - new Date(b.approvedAt),
                defaultSortOrder: 'descend',
              },
              {
                title: 'Delivery',
                dataIndex: 'deliveryMethod',
                width: 100,
                render: (d) => <Tag color={d === 'electronic' ? 'blue' : 'orange'}>{d === 'electronic' ? 'Electronic' : 'Paper'}</Tag>,
              },
              { title: 'Branch', dataIndex: 'branch', width: 120 },
            ]}
            size="small"
            pagination={{ pageSize: 10, showTotal: (t) => `${t} certificates` }}
          />
        </Card>
      ),
    },
    {
      key: 'audit',
      label: <><AuditOutlined /> Audit Log</>,
      children: (
        <Card
          title="HKCO Audit Trail"
          extra={<Button icon={<FileExcelOutlined />} onClick={() => exportCSV('Audit Log')}>Export CSV</Button>}
        >
          {hkcoAudit.length === 0 ? (
            <Text type="secondary">No audit records found for the selected period.</Text>
          ) : (
            <Table
              dataSource={hkcoAudit.map(a => ({ ...a, key: a.id }))}
              columns={[
                {
                  title: 'Timestamp',
                  dataIndex: 'timestamp',
                  width: 170,
                  render: (t) => new Date(t).toLocaleString(),
                  sorter: (a, b) => new Date(a.timestamp) - new Date(b.timestamp),
                  defaultSortOrder: 'descend',
                },
                {
                  title: 'Action',
                  dataIndex: 'action',
                  width: 130,
                  render: (a) => <Tag>{a.replace(/_/g, ' ')}</Tag>,
                },
                { title: 'Reference', dataIndex: 'refId', width: 160 },
                { title: 'User', dataIndex: 'userName', width: 130 },
                { title: 'Details', dataIndex: 'details', ellipsis: true },
                { title: 'IP', dataIndex: 'ipAddress', width: 130 },
              ]}
              size="small"
              pagination={{ pageSize: 10, showTotal: (t) => `${t} records` }}
            />
          )}
        </Card>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={3} style={{ margin: 0 }}>
          <BarChartOutlined style={{ marginRight: 8 }} />
          HKCO Reports
        </Title>
        <Space>
          <Text type="secondary">Date Range:</Text>
          <RangePicker onChange={setDateRange} />
        </Space>
      </div>

      <Tabs items={tabItems} defaultActiveKey="volume" />
    </div>
  );
}
