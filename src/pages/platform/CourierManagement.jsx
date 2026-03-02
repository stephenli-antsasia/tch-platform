import React, { useState, useMemo } from 'react';
import {
  Table, Card, Button, Input, Select, Tag, Space, Modal, Form,
  Typography, Row, Col, DatePicker, Timeline, message, Tooltip,
} from 'antd';
import {
  PlusOutlined, SearchOutlined, SendOutlined, EnvironmentOutlined,
  CheckCircleOutlined, ClockCircleOutlined, CarOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth } from '../../contexts/AuthContext';
import { courierShipments as initialShipments } from '../../data/mockData';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const STATUS_CONFIG = {
  pending: { color: 'orange', label: 'Pending', icon: <ClockCircleOutlined /> },
  in_transit: { color: 'blue', label: 'In Transit', icon: <CarOutlined /> },
  delivered: { color: 'green', label: 'Delivered', icon: <CheckCircleOutlined /> },
};

function buildTrackingTimeline(record) {
  const events = [
    { time: record.createdAt, label: 'Shipment created', color: 'blue' },
  ];
  if (record.status === 'in_transit' || record.status === 'delivered') {
    events.push({
      time: dayjs(record.createdAt).add(2, 'hour').toISOString(),
      label: 'Picked up by courier',
      color: 'blue',
    });
    events.push({
      time: dayjs(record.createdAt).add(4, 'hour').toISOString(),
      label: 'In transit — arrived at sorting facility',
      color: 'blue',
    });
  }
  if (record.status === 'in_transit') {
    events.push({
      time: dayjs(record.createdAt).add(8, 'hour').toISOString(),
      label: 'Out for delivery',
      color: 'blue',
    });
  }
  if (record.status === 'delivered') {
    events.push({
      time: dayjs(record.createdAt).add(6, 'hour').toISOString(),
      label: 'Out for delivery',
      color: 'blue',
    });
    events.push({
      time: record.deliveredAt,
      label: 'Delivered — signed by recipient',
      color: 'green',
    });
  }
  return events;
}

export default function CourierManagement() {
  const { user: currentUser } = useAuth();
  const [shipments, setShipments] = useState(initialShipments);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(null);
  const [dateRange, setDateRange] = useState(null);
  const [trackModal, setTrackModal] = useState({ open: false, record: null });
  const [createModal, setCreateModal] = useState(false);
  const [createForm] = Form.useForm();

  const filtered = useMemo(() => {
    let list = shipments;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.id.toLowerCase().includes(q) ||
          s.refId.toLowerCase().includes(q) ||
          s.recipientName.toLowerCase().includes(q) ||
          (s.trackingNo && s.trackingNo.toLowerCase().includes(q)),
      );
    }
    if (statusFilter) list = list.filter((s) => s.status === statusFilter);
    if (dateRange && dateRange[0] && dateRange[1]) {
      list = list.filter((s) => {
        const d = dayjs(s.createdAt);
        return d.isAfter(dateRange[0].startOf('day')) && d.isBefore(dateRange[1].endOf('day'));
      });
    }
    return list;
  }, [shipments, search, statusFilter, dateRange]);

  const handleCreate = () => {
    createForm.validateFields().then((values) => {
      const newShipment = {
        id: `SHIP-${String(shipments.length + 100).padStart(3, '0')}`,
        refId: values.refId,
        refType: 'HKCO',
        companyName: currentUser?.company || '',
        recipientName: values.recipientName,
        recipientAddr: values.recipientAddr,
        courier: values.courier || 'SF Express',
        trackingNo: `SF${Date.now().toString().slice(-10)}`,
        status: 'pending',
        createdAt: dayjs().toISOString(),
        deliveredAt: null,
        branch: currentUser?.branch || 'Central',
      };
      setShipments((prev) => [...prev, newShipment]);
      message.success('Shipment created successfully');
      createForm.resetFields();
      setCreateModal(false);
    });
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 100 },
    { title: 'Reference', dataIndex: 'refId', key: 'refId', width: 150 },
    { title: 'Company', dataIndex: 'companyName', key: 'companyName' },
    { title: 'Recipient', dataIndex: 'recipientName', key: 'recipientName' },
    { title: 'Courier', dataIndex: 'courier', key: 'courier', width: 110 },
    {
      title: 'Tracking No', dataIndex: 'trackingNo', key: 'trackingNo', width: 150,
      render: (v) => <Text copyable>{v}</Text>,
    },
    {
      title: 'Status', dataIndex: 'status', key: 'status', width: 110,
      render: (s) => {
        const cfg = STATUS_CONFIG[s] || {};
        return <Tag color={cfg.color} icon={cfg.icon}>{cfg.label}</Tag>;
      },
    },
    {
      title: 'Created', dataIndex: 'createdAt', key: 'createdAt', width: 150,
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm'),
      sorter: (a, b) => dayjs(a.createdAt).unix() - dayjs(b.createdAt).unix(),
    },
    {
      title: 'Delivered', dataIndex: 'deliveredAt', key: 'deliveredAt', width: 150,
      render: (v) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm') : '—'),
    },
    {
      title: 'Actions', key: 'actions', width: 80, fixed: 'right',
      render: (_, record) => (
        <Tooltip title="Track">
          <Button size="small" icon={<EnvironmentOutlined />} onClick={() => setTrackModal({ open: true, record })} />
        </Tooltip>
      ),
    },
  ];

  return (
    <div>
      <Title level={3}><SendOutlined /> Courier Management</Title>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={7}>
            <Input
              placeholder="Search ID, reference, recipient, tracking..."
              prefix={<SearchOutlined />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select
              placeholder="Status"
              value={statusFilter}
              onChange={setStatusFilter}
              allowClear
              style={{ width: '100%' }}
            >
              <Option value="pending">Pending</Option>
              <Option value="in_transit">In Transit</Option>
              <Option value="delivered">Delivered</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={7}>
            <RangePicker style={{ width: '100%' }} onChange={setDateRange} />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateModal(true)}>
              Create Shipment
            </Button>
          </Col>
        </Row>
      </Card>

      <Table
        dataSource={filtered}
        columns={columns}
        rowKey="id"
        scroll={{ x: 1200 }}
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t) => `Total ${t} shipments` }}
      />

      {/* Tracking Modal */}
      <Modal
        title={`Tracking — ${trackModal.record?.trackingNo || ''}`}
        open={trackModal.open}
        onCancel={() => setTrackModal({ open: false, record: null })}
        footer={<Button onClick={() => setTrackModal({ open: false, record: null })}>Close</Button>}
        width={550}
      >
        {trackModal.record && (
          <>
            <Card size="small" style={{ marginBottom: 16 }}>
              <Row gutter={16}>
                <Col span={12}><Text type="secondary">Courier:</Text> <Text strong>{trackModal.record.courier}</Text></Col>
                <Col span={12}><Text type="secondary">Tracking:</Text> <Text copyable strong>{trackModal.record.trackingNo}</Text></Col>
              </Row>
              <Row gutter={16} style={{ marginTop: 8 }}>
                <Col span={12}><Text type="secondary">Recipient:</Text> {trackModal.record.recipientName}</Col>
                <Col span={12}>
                  <Text type="secondary">Status:</Text>{' '}
                  <Tag color={STATUS_CONFIG[trackModal.record.status]?.color}>
                    {STATUS_CONFIG[trackModal.record.status]?.label}
                  </Tag>
                </Col>
              </Row>
            </Card>
            <Timeline
              items={buildTrackingTimeline(trackModal.record).map((e) => ({
                color: e.color,
                children: (
                  <>
                    <Text strong>{dayjs(e.time).format('YYYY-MM-DD HH:mm')}</Text>
                    <br />
                    {e.label}
                  </>
                ),
              }))}
            />
          </>
        )}
      </Modal>

      {/* Create Shipment Modal */}
      <Modal
        title="Create Shipment"
        open={createModal}
        onCancel={() => { createForm.resetFields(); setCreateModal(false); }}
        onOk={handleCreate}
        okText="Create"
      >
        <Form form={createForm} layout="vertical">
          <Form.Item name="refId" label="Reference ID" rules={[{ required: true, message: 'Reference ID is required' }]}>
            <Input placeholder="e.g. HKCO-2026-00001" />
          </Form.Item>
          <Form.Item name="recipientName" label="Recipient Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="recipientAddr" label="Delivery Address" rules={[{ required: true }]}>
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="courier" label="Courier" initialValue="SF Express">
            <Select>
              <Option value="SF Express">SF Express</Option>
              <Option value="DHL">DHL</Option>
              <Option value="FedEx">FedEx</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
