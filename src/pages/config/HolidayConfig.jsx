import React, { useState } from 'react';
import {
  Table, Button, Tag, Modal, Form, Input, Select, DatePicker, Space, Calendar,
  Badge, Popconfirm, Typography, Segmented, message,
} from 'antd';
import {
  PlusOutlined, EditOutlined, DeleteOutlined, ImportOutlined,
  CalendarOutlined, UnorderedListOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { holidays as holidaysData } from '../../data/mockData';

const { Title, Text } = Typography;

const TYPE_CONFIG = {
  public_holiday: { color: 'blue', label: 'Public Holiday' },
  non_working: { color: 'orange', label: 'Non-Working Day' },
};

export default function HolidayConfig() {
  const [holidays, setHolidays] = useState(holidaysData);
  const [modalOpen, setModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [viewMode, setViewMode] = useState('table');
  const [yearFilter, setYearFilter] = useState(2026);
  const [form] = Form.useForm();

  const filteredHolidays = holidays.filter(
    (h) => dayjs(h.date).year() === yearFilter,
  );

  const holidayDates = new Map(
    filteredHolidays.map((h) => [h.date, h]),
  );

  const openCreate = () => {
    setEditRecord(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setEditRecord(record);
    form.setFieldsValue({
      ...record,
      date: dayjs(record.date),
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      const entry = {
        ...values,
        date: values.date.format('YYYY-MM-DD'),
      };

      if (editRecord) {
        setHolidays((prev) =>
          prev.map((h) => (h.id === editRecord.id ? { ...h, ...entry } : h)),
        );
        message.success('Holiday updated successfully');
      } else {
        const newId = `HOL-${String(holidays.length + 1).padStart(3, '0')}`;
        setHolidays((prev) => [...prev, { id: newId, ...entry }]);
        message.success('Holiday added successfully');
      }
      setModalOpen(false);
    });
  };

  const handleDelete = (id) => {
    setHolidays((prev) => prev.filter((h) => h.id !== id));
    message.success('Holiday deleted');
  };

  const handleImport = () => {
    message.success('Imported 17 public holidays from HK Gov');
  };

  const dateCellRender = (date) => {
    const dateStr = date.format('YYYY-MM-DD');
    const holiday = holidayDates.get(dateStr);
    if (!holiday) return null;
    const cfg = TYPE_CONFIG[holiday.type] || TYPE_CONFIG.public_holiday;
    return (
      <Badge
        color={cfg.color === 'blue' ? '#1677ff' : '#fa8c16'}
        text={<span style={{ fontSize: 11 }}>{holiday.name}</span>}
      />
    );
  };

  const columns = [
    {
      title: 'Date', dataIndex: 'date', sorter: (a, b) => a.date.localeCompare(b.date),
      render: (v) => dayjs(v).format('DD MMM YYYY (ddd)'),
    },
    { title: 'Name', dataIndex: 'name' },
    {
      title: 'Type', dataIndex: 'type',
      filters: [
        { text: 'Public Holiday', value: 'public_holiday' },
        { text: 'Non-Working Day', value: 'non_working' },
      ],
      onFilter: (v, r) => r.type === v,
      render: (t) => {
        const cfg = TYPE_CONFIG[t] || TYPE_CONFIG.public_holiday;
        return <Tag color={cfg.color}>{cfg.label}</Tag>;
      },
    },
    {
      title: 'Actions', key: 'actions', width: 160,
      render: (_, record) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(record)}>Edit</Button>
          <Popconfirm title="Delete this holiday?" onConfirm={() => handleDelete(record.id)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>Holiday Configuration</Title>
        <Space>
          <Select
            value={yearFilter}
            onChange={setYearFilter}
            options={[2025, 2026, 2027].map((y) => ({ value: y, label: String(y) }))}
            style={{ width: 100 }}
          />
          <Segmented
            options={[
              { value: 'table', icon: <UnorderedListOutlined /> },
              { value: 'calendar', icon: <CalendarOutlined /> },
            ]}
            value={viewMode}
            onChange={setViewMode}
          />
          <Button icon={<ImportOutlined />} onClick={handleImport}>Import from HK Gov</Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>Add Holiday</Button>
        </Space>
      </div>

      {viewMode === 'table' ? (
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredHolidays}
          pagination={false}
          size="middle"
        />
      ) : (
        <Calendar
          cellRender={(date, info) => {
            if (info.type === 'date') return dateCellRender(date);
            return null;
          }}
          value={dayjs(`${yearFilter}-01-01`)}
        />
      )}

      <div style={{ marginTop: 24, padding: '12px 16px', background: '#f5f5f5', borderRadius: 6 }}>
        <Text type="secondary">
          Non-working dates (e.g., Typhoon No. 8) are used for TDEC fee calculation
        </Text>
      </div>

      <Modal
        title={editRecord ? 'Edit Holiday' : 'Add Holiday'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        okText="Save"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="date" label="Date" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="name" label="Holiday Name" rules={[{ required: true }]}>
            <Input placeholder="e.g. New Year's Day" />
          </Form.Item>
          <Form.Item name="type" label="Type" rules={[{ required: true }]}>
            <Select
              options={[
                { value: 'public_holiday', label: 'Public Holiday' },
                { value: 'non_working', label: 'Non-Working Day' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
