import React, { useState, useMemo } from 'react';
import {
  Tabs, Card, Table, Tag, Row, Col, Statistic, DatePicker, Button, Space, Result,
  Typography, message,
} from 'antd';
import {
  BarChartOutlined, CalendarOutlined, DollarOutlined, WarningOutlined,
  AuditOutlined, DownloadOutlined, FileTextOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth } from '../../contexts/AuthContext';
import {
  tdecDeclarations, TDEC_FORM_TYPES, TDEC_STATUSES, auditTrail,
} from '../../data/mockData';

const { RangePicker } = DatePicker;
const { Title, Text } = Typography;

const statusMap = Object.fromEntries(TDEC_STATUSES.map((s) => [s.value, s]));

function ExportButton() {
  return (
    <Button
      size="small"
      icon={<DownloadOutlined />}
      onClick={() => message.info('Exported to CSV')}
    >
      Export
    </Button>
  );
}

function VolumeSummary({ data }) {
  const byStatus = useMemo(() => {
    const counts = {};
    TDEC_STATUSES.forEach((s) => { counts[s.value] = 0; });
    data.forEach((d) => { counts[d.status] = (counts[d.status] || 0) + 1; });
    return TDEC_STATUSES.map((s) => ({ ...s, count: counts[s.value] }));
  }, [data]);

  const byFormType = useMemo(() => {
    const counts = {};
    TDEC_FORM_TYPES.forEach((f) => { counts[f.value] = 0; });
    data.forEach((d) => { counts[d.formType] = (counts[d.formType] || 0) + 1; });
    return TDEC_FORM_TYPES.map((f) => ({ ...f, count: counts[f.value] }));
  }, [data]);

  const byBranch = useMemo(() => {
    const counts = {};
    data.forEach((d) => { counts[d.branch] = (counts[d.branch] || 0) + 1; });
    return Object.entries(counts).map(([branch, count]) => ({ branch, count }));
  }, [data]);

  return (
    <div>
      <Title level={5}>By Status</Title>
      <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
        {byStatus.map((s) => (
          <Col xs={12} sm={8} md={6} lg={4} key={s.value}>
            <Card size="small">
              <Statistic
                title={<Tag color={s.color}>{s.label}</Tag>}
                value={s.count}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Title level={5}>By Form Type</Title>
      <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
        {byFormType.map((f) => (
          <Col xs={12} sm={8} md={6} key={f.value}>
            <Card size="small">
              <Statistic title={f.value} value={f.count} />
            </Card>
          </Col>
        ))}
      </Row>

      <Title level={5}>By Branch</Title>
      <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
        {byBranch.map((b) => (
          <Col xs={12} sm={8} md={6} key={b.branch}>
            <Card size="small">
              <Statistic title={b.branch} value={b.count} />
            </Card>
          </Col>
        ))}
      </Row>

      <Title level={5}>Volume Chart (Status Breakdown)</Title>
      <Table
        rowKey="value"
        dataSource={byStatus.filter((s) => s.count > 0)}
        columns={[
          { title: 'Status', dataIndex: 'label', key: 'label', width: 160,
            render: (l, r) => <Tag color={r.color}>{l}</Tag> },
          { title: 'Count', dataIndex: 'count', key: 'count', width: 80 },
          { title: 'Bar', key: 'bar', render: (_, r) => {
            const max = Math.max(...byStatus.map((s) => s.count), 1);
            const pct = (r.count / max) * 100;
            return (
              <div style={{ width: '100%', background: '#f0f0f0', borderRadius: 4, height: 20 }}>
                <div style={{ width: `${pct}%`, background: '#1677ff', borderRadius: 4, height: 20, minWidth: r.count > 0 ? 8 : 0 }} />
              </div>
            );
          }},
        ]}
        pagination={false}
        size="small"
      />
    </div>
  );
}

function DailyReport({ data }) {
  const [selectedDate, setSelectedDate] = useState(dayjs('2026-02-18'));

  const dailyData = useMemo(() => {
    if (!selectedDate) return [];
    return data.filter((d) => dayjs(d.createdAt).isSame(selectedDate, 'day'));
  }, [data, selectedDate]);

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 180 },
    { title: 'Form', dataIndex: 'formType', key: 'formType', width: 80 },
    { title: 'Status', dataIndex: 'status', key: 'status', width: 130,
      render: (v) => { const s = statusMap[v]; return s ? <Tag color={s.color}>{s.label}</Tag> : v; } },
    { title: 'Company', dataIndex: 'companyName', key: 'companyName', ellipsis: true },
    { title: 'Goods', dataIndex: 'goodsDesc', key: 'goodsDesc', ellipsis: true },
    { title: 'Value', key: 'value', width: 140,
      render: (_, r) => `${r.currency} ${r.value?.toLocaleString()}` },
    { title: 'Created By', dataIndex: 'createdByName', key: 'createdByName', width: 130 },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <DatePicker value={selectedDate} onChange={setSelectedDate} />
        <ExportButton />
      </Space>
      <Table
        rowKey="id"
        dataSource={dailyData}
        columns={columns}
        pagination={false}
        size="small"
        locale={{ emptyText: 'No declarations for selected date' }}
      />
    </div>
  );
}

function FinancialReport({ data }) {
  const summary = useMemo(() => {
    const byMethod = {};
    data.forEach((d) => {
      if (!d.paymentMethod) return;
      if (!byMethod[d.paymentMethod]) {
        byMethod[d.paymentMethod] = { method: d.paymentMethod, count: 0, total: 0 };
      }
      byMethod[d.paymentMethod].count += 1;
      byMethod[d.paymentMethod].total += d.paymentAmount || 0;
    });
    return Object.values(byMethod);
  }, [data]);

  const grandTotal = summary.reduce((sum, s) => sum + s.total, 0);

  const columns = [
    { title: 'Payment Method', dataIndex: 'method', key: 'method' },
    { title: 'Transactions', dataIndex: 'count', key: 'count', width: 120 },
    { title: 'Total Amount (HKD)', dataIndex: 'total', key: 'total', width: 180,
      render: (v) => `HKD ${v.toFixed(2)}` },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}><ExportButton /></Space>
      <Table
        rowKey="method"
        dataSource={summary}
        columns={columns}
        pagination={false}
        size="small"
        summary={() => (
          <Table.Summary.Row>
            <Table.Summary.Cell index={0}><Text strong>Grand Total</Text></Table.Summary.Cell>
            <Table.Summary.Cell index={1}>
              <Text strong>{summary.reduce((s, r) => s + r.count, 0)}</Text>
            </Table.Summary.Cell>
            <Table.Summary.Cell index={2}>
              <Text strong>HKD {grandTotal.toFixed(2)}</Text>
            </Table.Summary.Cell>
          </Table.Summary.Row>
        )}
      />
    </div>
  );
}

function TSWErrors({ data }) {
  const errors = useMemo(
    () => data.filter((d) => d.status === 'rejected' || d.status === 'query'),
    [data],
  );

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 180 },
    { title: 'Form', dataIndex: 'formType', key: 'formType', width: 80 },
    { title: 'Status', dataIndex: 'status', key: 'status', width: 120,
      render: (v) => { const s = statusMap[v]; return s ? <Tag color={s.color}>{s.label}</Tag> : v; } },
    { title: 'Company', dataIndex: 'companyName', key: 'companyName', width: 180 },
    { title: 'Error Details', key: 'error', ellipsis: true,
      render: (_, r) => r.queryMessage || r.rejectReason || '—' },
    { title: 'Submitted', dataIndex: 'submittedAt', key: 'submittedAt', width: 150,
      render: (v) => v ? dayjs(v).format('YYYY-MM-DD HH:mm') : '—' },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}><ExportButton /></Space>
      <Table
        rowKey="id"
        dataSource={errors}
        columns={columns}
        pagination={false}
        size="small"
        locale={{ emptyText: 'No TSW errors found' }}
      />
    </div>
  );
}

function AuditLog() {
  const tdecAudit = useMemo(
    () => auditTrail.filter((a) => a.module === 'TDEC').sort(
      (a, b) => dayjs(b.timestamp).unix() - dayjs(a.timestamp).unix(),
    ),
    [],
  );

  const columns = [
    { title: 'Timestamp', dataIndex: 'timestamp', key: 'timestamp', width: 160,
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm') },
    { title: 'Action', dataIndex: 'action', key: 'action', width: 130,
      render: (v) => <Tag>{v.replace(/_/g, ' ')}</Tag> },
    { title: 'Reference', dataIndex: 'refId', key: 'refId', width: 180 },
    { title: 'User', dataIndex: 'userName', key: 'userName', width: 130 },
    { title: 'Details', dataIndex: 'details', key: 'details', ellipsis: true },
    { title: 'IP', dataIndex: 'ipAddress', key: 'ipAddress', width: 140 },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}><ExportButton /></Space>
      <Table
        rowKey="id"
        dataSource={tdecAudit}
        columns={columns}
        pagination={{ pageSize: 10 }}
        size="small"
        locale={{ emptyText: 'No audit entries' }}
      />
    </div>
  );
}

export default function TDECReports() {
  const { hasPermission } = useAuth();
  const [dateRange, setDateRange] = useState(null);

  if (!hasPermission('tdec', 'reports')) {
    return (
      <Result
        status="403"
        title="Access Denied"
        subTitle="You do not have permission to view TDEC reports."
      />
    );
  }

  const filteredData = useMemo(() => {
    let data = [...tdecDeclarations];
    if (dateRange && dateRange[0] && dateRange[1]) {
      const start = dateRange[0].startOf('day');
      const end = dateRange[1].endOf('day');
      data = data.filter((d) => {
        const created = dayjs(d.createdAt);
        return created.isAfter(start) && created.isBefore(end);
      });
    }
    return data;
  }, [dateRange]);

  const tabItems = [
    {
      key: 'volume',
      label: <span><BarChartOutlined /> Volume Summary</span>,
      children: <VolumeSummary data={filteredData} />,
    },
    {
      key: 'daily',
      label: <span><CalendarOutlined /> Daily Report</span>,
      children: <DailyReport data={filteredData} />,
    },
    {
      key: 'financial',
      label: <span><DollarOutlined /> Financial</span>,
      children: <FinancialReport data={filteredData} />,
    },
    {
      key: 'errors',
      label: <span><WarningOutlined /> TSW Errors</span>,
      children: <TSWErrors data={filteredData} />,
    },
    {
      key: 'audit',
      label: <span><AuditOutlined /> Audit Log</span>,
      children: <AuditLog />,
    },
  ];

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Title level={4} style={{ margin: 0 }}>
              <FileTextOutlined /> TDEC Reports
            </Title>
          </Col>
          <Col>
            <Space>
              <Text type="secondary">Date Range:</Text>
              <RangePicker value={dateRange} onChange={setDateRange} allowClear />
            </Space>
          </Col>
        </Row>
      </Card>

      <Card>
        <Tabs items={tabItems} />
      </Card>
    </div>
  );
}
