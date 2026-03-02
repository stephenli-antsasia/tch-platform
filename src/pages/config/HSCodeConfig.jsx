import React, { useState, useMemo } from 'react';
import {
  Table, Button, Modal, Form, Input, Select, DatePicker, Space, Typography, Tag, message,
} from 'antd';
import {
  PlusOutlined, EditOutlined, SyncOutlined, ImportOutlined, ExportOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { hsCodes as hsCodesData } from '../../data/mockData';

const { Title, Text } = Typography;

export default function HSCodeConfig() {
  const [codes, setCodes] = useState(hsCodesData);
  const [modalOpen, setModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [chapterFilter, setChapterFilter] = useState(null);
  const [form] = Form.useForm();

  const chapters = useMemo(() => {
    const set = [...new Set(codes.map((c) => c.chapter))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    return set.map((ch) => ({ value: ch, label: `Chapter ${ch}` }));
  }, [codes]);

  const filteredCodes = useMemo(() => {
    let result = codes;
    if (searchText) {
      const lower = searchText.toLowerCase();
      result = result.filter(
        (c) => c.code.toLowerCase().includes(lower) || c.description.toLowerCase().includes(lower),
      );
    }
    if (chapterFilter) {
      result = result.filter((c) => c.chapter === chapterFilter);
    }
    return result;
  }, [codes, searchText, chapterFilter]);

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
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      const entry = {
        ...values,
        effectiveFrom: values.effectiveFrom.format('YYYY-MM-DD'),
        chapter: values.code.split('.')[0].replace(/^0+/, ''),
      };

      if (editRecord) {
        setCodes((prev) =>
          prev.map((c) => (c.code === editRecord.code ? { ...entry } : c)),
        );
        message.success('HS code updated successfully');
      } else {
        if (codes.some((c) => c.code === entry.code)) {
          message.error('HS code already exists');
          return;
        }
        setCodes((prev) => [...prev, entry]);
        message.success('HS code added successfully');
      }
      setModalOpen(false);
    });
  };

  const handleSync = () => {
    message.success('Synced HS codes from HK Government API');
  };

  const handleImport = () => {
    message.success('Import file dialog would open here');
  };

  const handleExport = () => {
    message.success('Exported HS codes to CSV');
  };

  const columns = [
    { title: 'HS Code', dataIndex: 'code', width: 120, sorter: (a, b) => a.code.localeCompare(b.code) },
    { title: 'Description', dataIndex: 'description', ellipsis: true },
    { title: 'Unit', dataIndex: 'unit', width: 80 },
    {
      title: 'Chapter', dataIndex: 'chapter', width: 100,
      render: (v) => <Tag>{`Ch. ${v}`}</Tag>,
    },
    {
      title: 'Effective From', dataIndex: 'effectiveFrom', width: 140,
      render: (v) => dayjs(v).format('DD MMM YYYY'),
    },
    {
      title: 'Actions', key: 'actions', width: 100,
      render: (_, record) => (
        <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(record)}>
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Space>
          <Title level={4} style={{ margin: 0 }}>HS Code Configuration</Title>
          <Tag color="blue">{filteredCodes.length} codes</Tag>
        </Space>
        <Space>
          <Button icon={<SyncOutlined />} onClick={handleSync}>Sync from HK Gov</Button>
          <Button icon={<ImportOutlined />} onClick={handleImport}>Import</Button>
          <Button icon={<ExportOutlined />} onClick={handleExport}>Export</Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>Add HS Code</Button>
        </Space>
      </div>

      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Search by code or description"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
          style={{ width: 300 }}
        />
        <Select
          placeholder="Filter by chapter"
          options={chapters}
          value={chapterFilter}
          onChange={setChapterFilter}
          allowClear
          style={{ width: 180 }}
        />
      </Space>

      <Table
        rowKey="code"
        columns={columns}
        dataSource={filteredCodes}
        pagination={{ pageSize: 15, showSizeChanger: true }}
        size="middle"
      />

      <div style={{ marginTop: 16, padding: '12px 16px', background: '#f5f5f5', borderRadius: 6 }}>
        <Text type="secondary">
          HS codes are auto-synced with HK Government data with effective dates
        </Text>
      </div>

      <Modal
        title={editRecord ? 'Edit HS Code' : 'Add New HS Code'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        okText="Save"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="code" label="HS Code" rules={[{ required: true }]}>
            <Input placeholder="e.g. 8542.31" disabled={!!editRecord} />
          </Form.Item>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <Input placeholder="e.g. Electronic integrated circuits" />
          </Form.Item>
          <Form.Item name="unit" label="Unit" rules={[{ required: true }]}>
            <Select
              options={['PCS', 'KGM', 'MTR', 'SET', 'PKG', 'LTR', 'DOZ', 'CTN'].map((u) => ({ value: u, label: u }))}
            />
          </Form.Item>
          <Form.Item name="effectiveFrom" label="Effective From" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
