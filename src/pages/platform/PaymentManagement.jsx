import React, { useState, useMemo } from 'react';
import {
  Table, Card, Button, Select, Tag, Space, Modal, Descriptions, Typography,
  Row, Col, Statistic, DatePicker, Input, message, Divider, InputNumber,
} from 'antd';
import {
  DollarOutlined, ExportOutlined, SearchOutlined, EyeOutlined,
  CreditCardOutlined, WalletOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth } from '../../contexts/AuthContext';
import { payments as initialPayments, companies, paymentMethods } from '../../data/mockData';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const STATUS_COLORS = {
  completed: 'green',
  pending: 'orange',
  failed: 'red',
  refunded: 'blue',
};

export default function PaymentManagement() {
  const { user: currentUser, isInternal } = useAuth();
  const [paymentData] = useState(initialPayments);
  const [dateRange, setDateRange] = useState(null);
  const [methodFilter, setMethodFilter] = useState([]);
  const [moduleFilter, setModuleFilter] = useState(null);
  const [companyFilter, setCompanyFilter] = useState(null);
  const [detailModal, setDetailModal] = useState({ open: false, record: null });
  const [paysmartCompany, setPaysmartCompany] = useState(null);
  const [deductAmount, setDeductAmount] = useState(0);
  const [simBalances, setSimBalances] = useState({});

  const external = !isInternal();

  const filteredPayments = useMemo(() => {
    let list = paymentData;
    if (external) {
      list = list.filter((p) => p.companyId === currentUser?.companyId);
    }
    if (dateRange && dateRange[0] && dateRange[1]) {
      list = list.filter((p) => {
        const d = dayjs(p.createdAt);
        return d.isAfter(dateRange[0].startOf('day')) && d.isBefore(dateRange[1].endOf('day'));
      });
    }
    if (methodFilter.length) list = list.filter((p) => methodFilter.includes(p.method));
    if (moduleFilter) list = list.filter((p) => p.refType === moduleFilter);
    if (companyFilter) list = list.filter((p) => p.companyId === companyFilter);
    return list;
  }, [paymentData, dateRange, methodFilter, moduleFilter, companyFilter, external, currentUser]);

  const summaryCards = useMemo(() => {
    const totals = { total: 0, PaySmart: 0, Cash: 0, FPS: 0, Other: 0 };
    filteredPayments.forEach((p) => {
      totals.total += p.amount;
      if (p.method === 'PaySmart') totals.PaySmart += p.amount;
      else if (p.method === 'Cash') totals.Cash += p.amount;
      else if (p.method === 'FPS') totals.FPS += p.amount;
      else totals.Other += p.amount;
    });
    return totals;
  }, [filteredPayments]);

  const getPaysmartBalance = (companyId) => {
    if (simBalances[companyId] !== undefined) return simBalances[companyId];
    const c = companies.find((co) => co.id === companyId);
    return c?.paysmart_balance ?? 0;
  };

  const simulateDeduction = () => {
    if (!paysmartCompany) { message.warning('Select a company'); return; }
    if (deductAmount <= 0) { message.warning('Enter amount > 0'); return; }
    const bal = getPaysmartBalance(paysmartCompany);
    if (deductAmount > bal) { message.error('Insufficient balance'); return; }
    setSimBalances((prev) => ({ ...prev, [paysmartCompany]: bal - deductAmount }));
    message.success(`Simulated deduction of HKD ${deductAmount.toFixed(2)}`);
    setDeductAmount(0);
  };

  const handleExport = () => {
    message.success(`Exported ${filteredPayments.length} payment records`);
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 130 },
    { title: 'Reference', dataIndex: 'refId', key: 'refId', width: 160 },
    {
      title: 'Type', dataIndex: 'refType', key: 'refType', width: 80,
      render: (v) => <Tag color={v === 'TDEC' ? 'blue' : 'purple'}>{v}</Tag>,
    },
    { title: 'Company', dataIndex: 'companyName', key: 'companyName', hidden: external },
    { title: 'Method', dataIndex: 'method', key: 'method', width: 120 },
    {
      title: 'Amount', dataIndex: 'amount', key: 'amount', width: 120,
      render: (v, r) => `${r.currency} ${v.toFixed(2)}`,
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: 'Status', dataIndex: 'status', key: 'status', width: 110,
      render: (s) => <Tag color={STATUS_COLORS[s] || 'default'}>{s.charAt(0).toUpperCase() + s.slice(1)}</Tag>,
    },
    {
      title: 'Date', dataIndex: 'createdAt', key: 'createdAt', width: 160,
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm'),
      sorter: (a, b) => dayjs(a.createdAt).unix() - dayjs(b.createdAt).unix(),
    },
    { title: 'Branch', dataIndex: 'branch', key: 'branch', width: 120 },
    {
      title: 'Action', key: 'action', width: 70, fixed: 'right',
      render: (_, record) => (
        <Button size="small" icon={<EyeOutlined />} onClick={() => setDetailModal({ open: true, record })} />
      ),
    },
  ].filter((c) => !c.hidden);

  return (
    <div>
      <Title level={3}><DollarOutlined /> Payment Management</Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={8} md={5}>
          <Card size="small"><Statistic title="Total Revenue" value={summaryCards.total} prefix="HKD" precision={2} /></Card>
        </Col>
        <Col xs={12} sm={8} md={5}>
          <Card size="small"><Statistic title="PaySmart" value={summaryCards.PaySmart} prefix="HKD" precision={2} valueStyle={{ color: '#1890ff' }} /></Card>
        </Col>
        <Col xs={12} sm={8} md={5}>
          <Card size="small"><Statistic title="Cash" value={summaryCards.Cash} prefix="HKD" precision={2} valueStyle={{ color: '#52c41a' }} /></Card>
        </Col>
        <Col xs={12} sm={8} md={5}>
          <Card size="small"><Statistic title="FPS" value={summaryCards.FPS} prefix="HKD" precision={2} valueStyle={{ color: '#722ed1' }} /></Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small"><Statistic title="Other" value={summaryCards.Other} prefix="HKD" precision={2} /></Card>
        </Col>
      </Row>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={6}>
            <RangePicker style={{ width: '100%' }} onChange={setDateRange} />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select
              mode="multiple"
              placeholder="Payment method"
              value={methodFilter}
              onChange={setMethodFilter}
              style={{ width: '100%' }}
              allowClear
            >
              {paymentMethods.map((m) => <Option key={m} value={m}>{m}</Option>)}
            </Select>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select placeholder="Module" value={moduleFilter} onChange={setModuleFilter} allowClear style={{ width: '100%' }}>
              <Option value="TDEC">TDEC</Option>
              <Option value="HKCO">HKCO</Option>
            </Select>
          </Col>
          {!external && (
            <Col xs={24} sm={12} md={5}>
              <Select placeholder="Company" value={companyFilter} onChange={setCompanyFilter} allowClear style={{ width: '100%' }}>
                {companies.map((c) => <Option key={c.id} value={c.id}>{c.name}</Option>)}
              </Select>
            </Col>
          )}
          <Col xs={24} sm={12} md={4}>
            <Button icon={<ExportOutlined />} onClick={handleExport}>Export</Button>
          </Col>
        </Row>
      </Card>

      <Table
        dataSource={filteredPayments}
        columns={columns}
        rowKey="id"
        scroll={{ x: 1100 }}
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t) => `Total ${t} payments` }}
        onRow={(record) => ({ onClick: () => setDetailModal({ open: true, record }), style: { cursor: 'pointer' } })}
      />

      {!external && (
        <Card title={<><CreditCardOutlined /> PaySmart Balances</>} style={{ marginTop: 24 }}>
          <Table
            dataSource={companies}
            rowKey="id"
            size="small"
            pagination={false}
            columns={[
              { title: 'Company', dataIndex: 'name', key: 'name' },
              {
                title: 'Balance (HKD)', key: 'balance',
                render: (_, r) => {
                  const bal = getPaysmartBalance(r.id);
                  return <Text strong style={{ color: bal < 1000 ? '#ff4d4f' : '#52c41a' }}>{bal.toFixed(2)}</Text>;
                },
              },
            ]}
          />
          <Divider />
          <Row gutter={16} align="middle">
            <Col span={8}>
              <Select placeholder="Select company" value={paysmartCompany} onChange={setPaysmartCompany} style={{ width: '100%' }}>
                {companies.map((c) => <Option key={c.id} value={c.id}>{c.name}</Option>)}
              </Select>
            </Col>
            <Col span={6}>
              {paysmartCompany && (
                <Text>Balance: <Text strong>HKD {getPaysmartBalance(paysmartCompany).toFixed(2)}</Text></Text>
              )}
            </Col>
            <Col span={5}>
              <InputNumber
                min={0}
                placeholder="Deduct amount"
                value={deductAmount}
                onChange={(v) => setDeductAmount(v || 0)}
                style={{ width: '100%' }}
                prefix={<WalletOutlined />}
              />
            </Col>
            <Col span={5}>
              <Button type="primary" onClick={simulateDeduction}>Simulate Deduction</Button>
            </Col>
          </Row>
        </Card>
      )}

      <Modal
        title="Payment Details"
        open={detailModal.open}
        onCancel={() => setDetailModal({ open: false, record: null })}
        footer={<Button onClick={() => setDetailModal({ open: false, record: null })}>Close</Button>}
        width={600}
      >
        {detailModal.record && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="Payment ID">{detailModal.record.id}</Descriptions.Item>
            <Descriptions.Item label="Reference">{detailModal.record.refId}</Descriptions.Item>
            <Descriptions.Item label="Module"><Tag color={detailModal.record.refType === 'TDEC' ? 'blue' : 'purple'}>{detailModal.record.refType}</Tag></Descriptions.Item>
            <Descriptions.Item label="Company">{detailModal.record.companyName}</Descriptions.Item>
            <Descriptions.Item label="Method">{detailModal.record.method}</Descriptions.Item>
            <Descriptions.Item label="Amount">{detailModal.record.currency} {detailModal.record.amount.toFixed(2)}</Descriptions.Item>
            <Descriptions.Item label="Status"><Tag color={STATUS_COLORS[detailModal.record.status]}>{detailModal.record.status}</Tag></Descriptions.Item>
            <Descriptions.Item label="Created">{dayjs(detailModal.record.createdAt).format('YYYY-MM-DD HH:mm:ss')}</Descriptions.Item>
            <Descriptions.Item label="Processed">{detailModal.record.processedAt ? dayjs(detailModal.record.processedAt).format('YYYY-MM-DD HH:mm:ss') : '—'}</Descriptions.Item>
            <Descriptions.Item label="Branch">{detailModal.record.branch}</Descriptions.Item>
            <Descriptions.Item label="Staff ID">{detailModal.record.staffId || '—'}</Descriptions.Item>
            <Descriptions.Item label="Linked Declaration/Application">{detailModal.record.refId}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}
