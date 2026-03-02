import React, { useState, useMemo } from 'react';
import {
  Card, Button, List, Tag, Badge, Typography, Row, Col, Select,
  Space, message, Empty, Modal, Segmented,
} from 'antd';
import {
  BellOutlined, CheckOutlined, DeleteOutlined, MailOutlined,
  ReadOutlined, EyeOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { notifications as initialNotifications } from '../../data/mockData';

dayjs.extend(relativeTime);

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

const TYPE_CONFIG = {
  tdec: { color: 'blue', label: 'TDEC' },
  hkco: { color: 'purple', label: 'HKCO' },
  payment: { color: 'green', label: 'Payment' },
  system: { color: 'orange', label: 'System' },
};

export default function NotificationCentre() {
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [notifData, setNotifData] = useState(initialNotifications);
  const [filterTab, setFilterTab] = useState('All');
  const [typeFilter, setTypeFilter] = useState(null);
  const [detailModal, setDetailModal] = useState({ open: false, record: null });

  const myNotifications = useMemo(() => {
    let list = notifData.filter((n) => n.userId === currentUser?.id);
    if (filterTab === 'Unread') list = list.filter((n) => !n.read);
    if (typeFilter) list = list.filter((n) => n.type === typeFilter);
    return list.sort((a, b) => dayjs(b.createdAt).unix() - dayjs(a.createdAt).unix());
  }, [notifData, currentUser, filterTab, typeFilter]);

  const unreadCount = useMemo(
    () => notifData.filter((n) => n.userId === currentUser?.id && !n.read).length,
    [notifData, currentUser],
  );

  const markAsRead = (id) => {
    setNotifData((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifData((prev) =>
      prev.map((n) => (n.userId === currentUser?.id ? { ...n, read: true } : n)),
    );
    message.success('All notifications marked as read');
  };

  const deleteNotification = (id) => {
    setNotifData((prev) => prev.filter((n) => n.id !== id));
    message.success('Notification deleted');
  };

  const handleNavigate = (notif) => {
    markAsRead(notif.id);
    if (!notif.refId) return;
    if (notif.type === 'tdec' && notif.refId.startsWith('TDEC')) {
      navigate(`/tdec/${notif.refId}`);
    } else if (notif.type === 'hkco' && notif.refId.startsWith('HKCO')) {
      navigate(`/hkco/${notif.refId}`);
    }
  };

  const openDetail = (notif) => {
    markAsRead(notif.id);
    setDetailModal({ open: true, record: notif });
  };

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
        <Col>
          <Title level={3} style={{ margin: 0 }}>
            <BellOutlined /> Notification Centre{' '}
            <Badge count={unreadCount} style={{ marginLeft: 8 }} />
          </Title>
        </Col>
        <Col>
          <Button icon={<CheckOutlined />} onClick={markAllRead} disabled={unreadCount === 0}>
            Mark All as Read
          </Button>
        </Col>
      </Row>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={10}>
            <Segmented
              options={['All', 'Unread']}
              value={filterTab}
              onChange={setFilterTab}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Select
              placeholder="Filter by type"
              value={typeFilter}
              onChange={setTypeFilter}
              allowClear
              style={{ width: '100%' }}
            >
              <Option value="tdec">TDEC</Option>
              <Option value="hkco">HKCO</Option>
              <Option value="payment">Payment</Option>
              <Option value="system">System</Option>
            </Select>
          </Col>
        </Row>
      </Card>

      {myNotifications.length === 0 ? (
        <Empty description="No notifications" />
      ) : (
        <List
          dataSource={myNotifications}
          renderItem={(item) => (
            <Card
              size="small"
              style={{
                marginBottom: 8,
                backgroundColor: item.read ? '#fff' : '#e6f4ff',
                borderLeft: item.read ? '3px solid transparent' : '3px solid #1677ff',
                cursor: 'pointer',
              }}
              onClick={() => openDetail(item)}
            >
              <Row justify="space-between" align="top">
                <Col flex="auto">
                  <Space>
                    {!item.read && <Badge status="processing" />}
                    <Tag color={TYPE_CONFIG[item.type]?.color}>{TYPE_CONFIG[item.type]?.label}</Tag>
                    <Text strong>{item.title}</Text>
                  </Space>
                  <br />
                  <Text type="secondary" style={{ fontSize: 13 }}>{item.message}</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 12 }}>{dayjs(item.createdAt).fromNow()}</Text>
                  {item.refId && (
                    <Text type="secondary" style={{ fontSize: 12, marginLeft: 12 }}>Ref: {item.refId}</Text>
                  )}
                </Col>
                <Col>
                  <Space>
                    {!item.read && (
                      <Button
                        size="small"
                        icon={<ReadOutlined />}
                        onClick={(e) => { e.stopPropagation(); markAsRead(item.id); }}
                      />
                    )}
                    {item.refId && (
                      <Button
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={(e) => { e.stopPropagation(); handleNavigate(item); }}
                      />
                    )}
                    <Button
                      size="small"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={(e) => { e.stopPropagation(); deleteNotification(item.id); }}
                    />
                  </Space>
                </Col>
              </Row>
            </Card>
          )}
        />
      )}

      <Modal
        title={detailModal.record?.title}
        open={detailModal.open}
        onCancel={() => setDetailModal({ open: false, record: null })}
        footer={
          <Space>
            {detailModal.record?.refId && (
              <Button type="primary" onClick={() => { setDetailModal({ open: false, record: null }); handleNavigate(detailModal.record); }}>
                Go to Reference
              </Button>
            )}
            <Button onClick={() => setDetailModal({ open: false, record: null })}>Close</Button>
          </Space>
        }
      >
        {detailModal.record && (
          <>
            <Space style={{ marginBottom: 16 }}>
              <Tag color={TYPE_CONFIG[detailModal.record.type]?.color}>
                {TYPE_CONFIG[detailModal.record.type]?.label}
              </Tag>
              <Text type="secondary">{dayjs(detailModal.record.createdAt).format('YYYY-MM-DD HH:mm:ss')}</Text>
            </Space>
            <Paragraph>{detailModal.record.message}</Paragraph>
            {detailModal.record.refId && (
              <Paragraph>
                <Text strong>Reference ID:</Text> {detailModal.record.refId}
              </Paragraph>
            )}
          </>
        )}
      </Modal>
    </div>
  );
}
