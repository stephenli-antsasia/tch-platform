import React, { useState, useMemo } from 'react';
import {
  Table, Card, Button, Tag, Modal, Form, Select, Typography,
  Row, Col, Descriptions, List, Badge, message,
} from 'antd';
import {
  CrownOutlined, EditOutlined, BellOutlined, CheckCircleOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth, ROLES } from '../../contexts/AuthContext';
import { membershipTiers, companies as initialCompanies } from '../../data/mockData';

const { Title, Text } = Typography;
const { Option } = Select;

const TIER_COLORS = {
  Standard: 'default',
  Silver: 'blue',
  Gold: 'gold',
  Platinum: 'purple',
};

export default function MembershipManagement() {
  const { user: currentUser, isInternal } = useAuth();
  const [companyData, setCompanyData] = useState(initialCompanies);
  const [editModal, setEditModal] = useState({ open: false, record: null });
  const [editForm] = Form.useForm();

  const internal = isInternal();
  const isCompanyAdmin = currentUser?.role === ROLES.COMPANY_ADMIN;

  const companyList = useMemo(() => {
    if (isCompanyAdmin) return companyData.filter((c) => c.id === currentUser?.companyId);
    return companyData;
  }, [companyData, isCompanyAdmin, currentUser]);

  const openEdit = (record) => {
    editForm.setFieldsValue({
      membershipTier: record.membershipTier,
      membershipExpiry: record.membershipExpiry,
    });
    setEditModal({ open: true, record });
  };

  const handleEditSave = () => {
    editForm.validateFields().then((values) => {
      setCompanyData((prev) =>
        prev.map((c) =>
          c.id === editModal.record.id
            ? { ...c, membershipTier: values.membershipTier, membershipExpiry: values.membershipExpiry }
            : c,
        ),
      );
      message.success(`Membership updated for ${editModal.record.name}`);
      setEditModal({ open: false, record: null });
    });
  };

  const tierColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 100 },
    {
      title: 'Tier', dataIndex: 'tier', key: 'tier',
      render: (t) => <Tag color={TIER_COLORS[t]}>{t}</Tag>,
    },
    {
      title: 'Discount %', dataIndex: 'discount', key: 'discount',
      render: (v) => `${v}%`,
    },
    {
      title: 'Annual Fee (HKD)', dataIndex: 'annualFee', key: 'annualFee',
      render: (v) => (v === 0 ? 'Free' : `$${v.toLocaleString()}`),
    },
    { title: 'Benefits', dataIndex: 'benefits', key: 'benefits', ellipsis: true },
  ];

  const companyColumns = [
    { title: 'Company', dataIndex: 'name', key: 'name' },
    {
      title: 'Current Tier', dataIndex: 'membershipTier', key: 'membershipTier',
      render: (t) => <Tag color={TIER_COLORS[t]}>{t}</Tag>,
    },
    {
      title: 'Expiry Date', dataIndex: 'membershipExpiry', key: 'membershipExpiry',
      render: (v) => {
        const exp = dayjs(v);
        const soon = exp.diff(dayjs(), 'day') <= 90;
        return <Text type={soon ? 'danger' : undefined}>{exp.format('YYYY-MM-DD')}{soon ? ' (Expiring soon)' : ''}</Text>;
      },
      sorter: (a, b) => dayjs(a.membershipExpiry).unix() - dayjs(b.membershipExpiry).unix(),
    },
    {
      title: 'Discount %', key: 'discount',
      render: (_, r) => {
        const tier = membershipTiers.find((t) => t.tier === r.membershipTier);
        return `${tier?.discount || 0}%`;
      },
    },
    ...(internal ? [{
      title: 'Action', key: 'action', width: 100,
      render: (_, record) => (
        <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(record)}>Edit</Button>
      ),
    }] : []),
  ];

  const renewalCompanies = companyData.filter(
    (c) => dayjs(c.membershipExpiry).diff(dayjs(), 'day') <= 90,
  );

  return (
    <div>
      <Title level={3}><CrownOutlined /> Membership Management</Title>

      {/* Tier Comparison Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {membershipTiers.map((tier) => (
          <Col xs={24} sm={12} md={6} key={tier.id}>
            <Card
              title={<><Tag color={TIER_COLORS[tier.tier]}>{tier.tier}</Tag></>}
              size="small"
              hoverable
              styles={{ body: { minHeight: 120 } }}
            >
              <p><Text strong>Discount:</Text> {tier.discount}%</p>
              <p><Text strong>Annual Fee:</Text> {tier.annualFee === 0 ? 'Free' : `HKD $${tier.annualFee.toLocaleString()}`}</p>
              <p><Text type="secondary">{tier.benefits}</Text></p>
            </Card>
          </Col>
        ))}
      </Row>

      <Card title="Membership Tiers" style={{ marginBottom: 24 }}>
        <Table
          dataSource={membershipTiers}
          columns={tierColumns}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Card>

      <Card title="Company Memberships" style={{ marginBottom: 24 }}>
        <Table
          dataSource={companyList}
          columns={companyColumns}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Card>

      {/* Renewal Notifications */}
      {renewalCompanies.length > 0 && (
        <Card title={<><BellOutlined /> Renewal Notifications</>}>
          <List
            dataSource={renewalCompanies}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  avatar={<Badge status="warning" />}
                  title={item.name}
                  description={
                    <>
                      <Tag color={TIER_COLORS[item.membershipTier]}>{item.membershipTier}</Tag>
                      membership expires on <Text strong>{dayjs(item.membershipExpiry).format('YYYY-MM-DD')}</Text>
                      {' '}({dayjs(item.membershipExpiry).diff(dayjs(), 'day')} days remaining)
                    </>
                  }
                />
                {internal && (
                  <Button size="small" type="primary" icon={<CheckCircleOutlined />} onClick={() => {
                    setCompanyData((prev) =>
                      prev.map((c) =>
                        c.id === item.id
                          ? { ...c, membershipExpiry: dayjs(c.membershipExpiry).add(1, 'year').format('YYYY-MM-DD') }
                          : c,
                      ),
                    );
                    message.success(`Renewed membership for ${item.name}`);
                  }}>
                    Renew
                  </Button>
                )}
              </List.Item>
            )}
          />
        </Card>
      )}

      {/* Edit Modal */}
      <Modal
        title={`Edit Membership — ${editModal.record?.name || ''}`}
        open={editModal.open}
        onCancel={() => setEditModal({ open: false, record: null })}
        onOk={handleEditSave}
        okText="Save"
      >
        <Form form={editForm} layout="vertical">
          <Form.Item name="membershipTier" label="Membership Tier" rules={[{ required: true }]}>
            <Select>
              {membershipTiers.map((t) => (
                <Option key={t.tier} value={t.tier}>{t.tier} — {t.discount}% discount</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="membershipExpiry" label="Expiry Date" rules={[{ required: true }]}>
            <Select>
              {[0, 1, 2, 3].map((y) => {
                const d = dayjs().add(y, 'year').endOf('year').format('YYYY-12-31');
                return <Option key={d} value={d}>{d}</Option>;
              })}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
