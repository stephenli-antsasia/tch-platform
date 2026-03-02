import React, { useState } from 'react';
import {
  Card, Row, Col, Button, Modal, Form, Input, Switch, Tag, Space, Statistic,
  Typography, message,
} from 'antd';
import {
  PlusOutlined, EditOutlined, PhoneOutlined, ClockCircleOutlined,
  EnvironmentOutlined, UserOutlined, FileTextOutlined,
} from '@ant-design/icons';
import { branches as branchesData, tdecDeclarations, hkcoApplications } from '../../data/mockData';

const { Title, Text } = Typography;

const MOCK_STATS = {
  Central: { declarations: 247, applications: 83 },
  'Tsim Sha Tsui': { declarations: 189, applications: 61 },
  'Mong Kok': { declarations: 42, applications: 15 },
};

export default function BranchConfig() {
  const [branchList, setBranchList] = useState(branchesData);
  const [modalOpen, setModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [form] = Form.useForm();

  const openCreate = () => {
    setEditRecord(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setEditRecord(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      if (editRecord) {
        setBranchList((prev) =>
          prev.map((b) => (b.id === editRecord.id ? { ...b, ...values } : b)),
        );
        message.success('Branch updated successfully');
      } else {
        const newId = `BR-${String(branchList.length + 1).padStart(3, '0')}`;
        setBranchList((prev) => [...prev, { id: newId, status: 'active', ...values }]);
        message.success('Branch created successfully');
      }
      setModalOpen(false);
    });
  };

  const toggleStatus = (id) => {
    setBranchList((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b,
      ),
    );
    message.success('Branch status updated');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>Branch Configuration</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
          Add New Branch
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        {branchList.map((branch) => {
          const stats = MOCK_STATS[branch.name] || { declarations: 0, applications: 0 };
          return (
            <Col xs={24} md={12} lg={8} key={branch.id}>
              <Card
                title={
                  <Space>
                    <span>{branch.name}</span>
                    <Tag color={branch.status === 'active' ? 'green' : 'default'}>
                      {branch.status === 'active' ? 'Active' : 'Inactive'}
                    </Tag>
                  </Space>
                }
                extra={
                  <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(branch)}>
                    Edit
                  </Button>
                }
                actions={[
                  <Space key="toggle">
                    <Text type="secondary" style={{ fontSize: 12 }}>Active</Text>
                    <Switch
                      size="small"
                      checked={branch.status === 'active'}
                      onChange={() => toggleStatus(branch.id)}
                    />
                  </Space>,
                ]}
              >
                <Space direction="vertical" style={{ width: '100%' }} size={8}>
                  <div>
                    <EnvironmentOutlined style={{ marginRight: 8, color: '#1677ff' }} />
                    <Text>{branch.addr}</Text>
                  </div>
                  <div>
                    <PhoneOutlined style={{ marginRight: 8, color: '#1677ff' }} />
                    <Text>{branch.phone}</Text>
                  </div>
                  <div>
                    <ClockCircleOutlined style={{ marginRight: 8, color: '#1677ff' }} />
                    <Text>{branch.operatingHours}</Text>
                  </div>
                  <div>
                    <UserOutlined style={{ marginRight: 8, color: '#1677ff' }} />
                    <Text>Manager: {branch.manager}</Text>
                  </div>

                  <Row gutter={16} style={{ marginTop: 12 }}>
                    <Col span={12}>
                      <Statistic
                        title="Declarations"
                        value={stats.declarations}
                        prefix={<FileTextOutlined />}
                        valueStyle={{ fontSize: 18 }}
                      />
                    </Col>
                    <Col span={12}>
                      <Statistic
                        title="Applications"
                        value={stats.applications}
                        prefix={<FileTextOutlined />}
                        valueStyle={{ fontSize: 18 }}
                      />
                    </Col>
                  </Row>
                </Space>
              </Card>
            </Col>
          );
        })}
      </Row>

      <div
        style={{
          marginTop: 24, padding: 48, background: '#f0f2f5', borderRadius: 8,
          textAlign: 'center', border: '2px dashed #d9d9d9',
        }}
      >
        <EnvironmentOutlined style={{ fontSize: 48, color: '#bfbfbf' }} />
        <Title level={5} type="secondary" style={{ marginTop: 8 }}>Map View</Title>
        <Text type="secondary">Interactive branch location map placeholder</Text>
      </div>

      <Modal
        title={editRecord ? 'Edit Branch' : 'Add New Branch'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        okText="Save"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Branch Name" rules={[{ required: true }]}>
            <Input placeholder="e.g. Wan Chai" />
          </Form.Item>
          <Form.Item name="addr" label="Address" rules={[{ required: true }]}>
            <Input.TextArea rows={2} placeholder="Full address" />
          </Form.Item>
          <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
            <Input placeholder="+852 2823 XXXX" />
          </Form.Item>
          <Form.Item name="operatingHours" label="Operating Hours" rules={[{ required: true }]}>
            <Input placeholder="e.g. 09:00 - 17:30" />
          </Form.Item>
          <Form.Item name="manager" label="Manager" rules={[{ required: true }]}>
            <Input placeholder="Manager name" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
