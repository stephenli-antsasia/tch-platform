import React, { useState } from 'react';
import {
  Table, Button, Tag, Modal, Form, Input, InputNumber, Select, DatePicker,
  Space, Alert, Popconfirm, Drawer, Timeline, Typography, message,
} from 'antd';
import {
  PlusOutlined, EditOutlined, CheckCircleOutlined, HistoryOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth, ROLES } from '../../contexts/AuthContext';
import { feeConfig, auditTrail } from '../../data/mockData';

const { Title, Text } = Typography;

const STATUS_COLORS = { published: 'green', draft: 'orange', archived: 'default' };

export default function FeeConfig() {
  const { user, hasPermission } = useAuth();
  const [fees, setFees] = useState(feeConfig);
  const [modalOpen, setModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [historyDrawer, setHistoryDrawer] = useState({ open: false, record: null });
  const [publishModal, setPublishModal] = useState({ open: false, record: null });
  const [form] = Form.useForm();

  const hasDrafts = fees.some((f) => f.status === 'draft');
  const canPublish = user?.role === ROLES.ADMIN || user?.role === ROLES.SUPERVISOR;

  const openCreate = () => {
    setEditRecord(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setEditRecord(record);
    form.setFieldsValue({
      ...record,
      effectiveFrom: dayjs(record.effectiveFrom),
      effectiveTo: dayjs(record.effectiveTo),
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      const entry = {
        ...values,
        effectiveFrom: values.effectiveFrom.format('YYYY-MM-DD'),
        effectiveTo: values.effectiveTo.format('YYYY-MM-DD'),
        status: 'draft',
        lastUpdatedBy: user?.name || 'Unknown',
        lastUpdatedAt: dayjs().format('YYYY-MM-DD'),
      };

      if (editRecord) {
        setFees((prev) =>
          prev.map((f) => (f.id === editRecord.id ? { ...f, ...entry } : f)),
        );
        message.success('Fee configuration updated as draft');
      } else {
        const newId = `FEE-${String(fees.length + 1).padStart(3, '0')}`;
        setFees((prev) => [...prev, { id: newId, ...entry }]);
        message.success('New fee configuration created as draft');
      }
      setModalOpen(false);
    });
  };

  const handlePublish = (record) => {
    setFees((prev) =>
      prev.map((f) => (f.id === record.id ? { ...f, status: 'published' } : f)),
    );
    message.success(`Fee "${record.feeType}" published successfully`);
    setPublishModal({ open: false, record: null });
  };

  const configAudit = auditTrail.filter(
    (a) => a.action === 'CONFIG_UPDATE' || a.module === 'SYSTEM',
  );

  const feeHistory = (record) =>
    auditTrail.filter(
      (a) =>
        a.refId === record.id ||
        (a.action === 'CONFIG_UPDATE' && a.details.toLowerCase().includes(record.module.toLowerCase())),
    );

  const columns = [
    { title: 'Module', dataIndex: 'module', width: 90, filters: [{ text: 'TDEC', value: 'TDEC' }, { text: 'HKCO', value: 'HKCO' }], onFilter: (v, r) => r.module === v },
    { title: 'Fee Type', dataIndex: 'feeType', ellipsis: true },
    { title: 'Member Rate (HKD)', dataIndex: 'memberRate', render: (v) => `$${v.toFixed(2)}`, align: 'right' },
    { title: 'Non-Member Rate (HKD)', dataIndex: 'nonMemberRate', render: (v) => `$${v.toFixed(2)}`, align: 'right' },
    { title: 'Effective From', dataIndex: 'effectiveFrom', render: (v) => dayjs(v).format('DD MMM YYYY') },
    { title: 'Effective To', dataIndex: 'effectiveTo', render: (v) => dayjs(v).format('DD MMM YYYY') },
    {
      title: 'Status', dataIndex: 'status', width: 110,
      render: (s) => <Tag color={STATUS_COLORS[s] || 'default'}>{s.charAt(0).toUpperCase() + s.slice(1)}</Tag>,
    },
    { title: 'Last Updated By', dataIndex: 'lastUpdatedBy' },
    {
      title: 'Actions', key: 'actions', width: 200,
      render: (_, record) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(record)}>Edit</Button>
          {record.status === 'draft' && canPublish && (
            <Button
              size="small"
              type="primary"
              icon={<CheckCircleOutlined />}
              onClick={() => setPublishModal({ open: true, record })}
            >
              Publish
            </Button>
          )}
          <Button
            size="small"
            icon={<HistoryOutlined />}
            onClick={() => setHistoryDrawer({ open: true, record })}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>Fee Configuration</Title>
        {canPublish && (
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
            Create New Fee
          </Button>
        )}
      </div>

      {hasDrafts && (
        <Alert
          className="config-draft-banner"
          message="Draft fee changes pending review"
          description="One or more fee configurations are in draft status. Please review and publish when ready."
          type="warning"
          showIcon
          icon={<ExclamationCircleOutlined />}
          style={{ marginBottom: 16 }}
        />
      )}

      <Table
        rowKey="id"
        columns={columns}
        dataSource={fees}
        pagination={{ pageSize: 10 }}
        size="middle"
      />

      <Title level={5} style={{ marginTop: 32 }}>Configuration Change History</Title>
      <Timeline
        items={configAudit.map((a) => ({
          children: (
            <div>
              <Text strong>{a.action}</Text>{' '}
              <Text type="secondary">{dayjs(a.timestamp).format('DD MMM YYYY HH:mm')}</Text>
              <br />
              <Text>{a.details}</Text>
              <br />
              <Text type="secondary">by {a.userName}</Text>
            </div>
          ),
        }))}
      />

      <Modal
        title={editRecord ? 'Edit Fee Configuration' : 'Create New Fee Configuration'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        okText={editRecord ? 'Update (Draft)' : 'Create (Draft)'}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="module" label="Module" rules={[{ required: true }]}>
            <Select options={[{ value: 'TDEC', label: 'TDEC' }, { value: 'HKCO', label: 'HKCO' }]} />
          </Form.Item>
          <Form.Item name="feeType" label="Fee Type" rules={[{ required: true }]}>
            <Input placeholder="e.g. F1 Declaration" />
          </Form.Item>
          <Form.Item name="memberRate" label="Member Rate (HKD)" rules={[{ required: true }]}>
            <InputNumber min={0} precision={2} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="nonMemberRate" label="Non-Member Rate (HKD)" rules={[{ required: true }]}>
            <InputNumber min={0} precision={2} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="effectiveFrom" label="Effective From" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="effectiveTo" label="Effective To" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Confirm Publish"
        open={publishModal.open}
        onOk={() => handlePublish(publishModal.record)}
        onCancel={() => setPublishModal({ open: false, record: null })}
        okText="Publish"
        okType="primary"
      >
        <p>
          Are you sure you want to publish the fee configuration for{' '}
          <strong>{publishModal.record?.feeType}</strong>?
        </p>
        <p>This will make the new rates effective immediately.</p>
      </Modal>

      <Drawer
        title={`Change History - ${historyDrawer.record?.feeType || ''}`}
        open={historyDrawer.open}
        onClose={() => setHistoryDrawer({ open: false, record: null })}
        width={480}
      >
        {historyDrawer.record && (
          <Timeline
            items={
              feeHistory(historyDrawer.record).length > 0
                ? feeHistory(historyDrawer.record).map((a) => ({
                    children: (
                      <div>
                        <Text strong>{a.action}</Text>{' '}
                        <Text type="secondary">
                          {dayjs(a.timestamp).format('DD MMM YYYY HH:mm')}
                        </Text>
                        <br />
                        <Text>{a.details}</Text>
                        <br />
                        <Text type="secondary">by {a.userName}</Text>
                      </div>
                    ),
                  }))
                : [
                    {
                      children: (
                        <Text type="secondary">
                          Created by {historyDrawer.record.lastUpdatedBy} on{' '}
                          {dayjs(historyDrawer.record.lastUpdatedAt).format('DD MMM YYYY')}
                        </Text>
                      ),
                    },
                  ]
            }
          />
        )}
      </Drawer>
    </div>
  );
}
