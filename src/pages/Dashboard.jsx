import React from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Timeline, Typography, List, Button, Progress, Space } from 'antd';
import {
  FileTextOutlined, SafetyCertificateOutlined, DollarOutlined, CheckCircleOutlined,
  ClockCircleOutlined, WarningOutlined, CloseCircleOutlined, ArrowRightOutlined,
  BellOutlined, RiseOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../contexts/AuthContext';
import { tdecDeclarations, hkcoApplications, payments, notifications, auditTrail } from '../data/mockData';

const { Title, Text } = Typography;

export default function Dashboard() {
  const { user, isInternal } = useAuth();
  const navigate = useNavigate();

  const myTdec = isInternal() ? tdecDeclarations : tdecDeclarations.filter(d => d.companyId === user?.companyId);
  const myHkco = isInternal() ? hkcoApplications : hkcoApplications.filter(a => a.companyId === user?.companyId);
  const myNotifs = notifications.filter(n => n.userId === user?.id).slice(0, 5);
  const myPayments = isInternal() ? payments : payments.filter(p => p.companyId === user?.companyId);

  const tdecByStatus = (s) => myTdec.filter(d => d.status === s).length;
  const hkcoByStatus = (s) => myHkco.filter(a => a.status === s).length;

  const recentActivity = auditTrail
    .filter(a => isInternal() || a.userId === user?.id)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 8);

  const statCards = [
    { title: 'TDEC Total', value: myTdec.length, icon: <FileTextOutlined />, color: '#1a3c6e', link: '/tdec' },
    { title: 'HKCO Total', value: myHkco.length, icon: <SafetyCertificateOutlined />, color: '#52c41a', link: '/hkco' },
    { title: 'Pending Action', value: tdecByStatus('query') + hkcoByStatus('query') + tdecByStatus('draft') + hkcoByStatus('draft'), icon: <WarningOutlined />, color: '#faad14', link: '/documents' },
    { title: 'Total Payments', value: `$${myPayments.reduce((s, p) => s + p.amount, 0).toLocaleString()}`, icon: <DollarOutlined />, color: '#722ed1', link: '/payments', prefix: '' },
  ];

  const statusColumns = [
    { title: 'Status', dataIndex: 'status', render: (s, r) => <Tag color={r.color}>{s}</Tag> },
    { title: 'TDEC', dataIndex: 'tdec', align: 'center' },
    { title: 'HKCO', dataIndex: 'hkco', align: 'center' },
  ];

  const statusData = [
    { key: 'draft', status: 'Draft', tdec: tdecByStatus('draft'), hkco: hkcoByStatus('draft'), color: 'default' },
    { key: 'pending_sign', status: 'Pending Signature', tdec: tdecByStatus('pending_sign'), hkco: hkcoByStatus('pending_sign'), color: 'processing' },
    { key: 'submitted', status: 'Submitted', tdec: tdecByStatus('submitted'), hkco: hkcoByStatus('submitted'), color: 'cyan' },
    { key: 'acknowledged', status: 'Acknowledged', tdec: tdecByStatus('acknowledged'), hkco: hkcoByStatus('acknowledged'), color: 'blue' },
    { key: 'approved', status: 'Approved', tdec: '-', hkco: hkcoByStatus('approved'), color: 'green' },
    { key: 'query', status: 'Query', tdec: tdecByStatus('query'), hkco: hkcoByStatus('query'), color: 'orange' },
    { key: 'rejected', status: 'Rejected', tdec: tdecByStatus('rejected'), hkco: hkcoByStatus('rejected'), color: 'red' },
  ];

  return (
    <div>
      <div className="dashboard-welcome">
        <h2>Welcome back, {user?.name}</h2>
        <p>
          {isInternal()
            ? `HKGCC ${user?.branch} Branch — ${new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`
            : `${user?.company} — ${new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`
          }
        </p>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {statCards.map((s, i) => (
          <Col xs={12} sm={6} key={i}>
            <Card className="stat-card" hoverable onClick={() => navigate(s.link)} styles={{ body: { padding: 20 } }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div className="stat-label">{s.title}</div>
                  <div className="stat-value">{s.value}</div>
                </div>
                <div style={{ fontSize: 32, color: s.color, opacity: 0.2 }}>{s.icon}</div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Status Summary" extra={<Button type="link" onClick={() => navigate('/documents')}>View All <ArrowRightOutlined /></Button>}>
            <Table columns={statusColumns} dataSource={statusData} pagination={false} size="small" />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Notifications" extra={<Button type="link" onClick={() => navigate('/notifications')}>View All <ArrowRightOutlined /></Button>}>
            <List
              size="small"
              dataSource={myNotifs}
              locale={{ emptyText: 'No notifications' }}
              renderItem={(item) => (
                <List.Item style={{ cursor: 'pointer', background: item.read ? 'transparent' : '#f0f5ff', padding: '8px 12px', borderRadius: 6, marginBottom: 4 }}
                  onClick={() => {
                    if (item.refId?.startsWith('TDEC')) navigate(`/tdec/${item.refId}`);
                    else if (item.refId?.startsWith('HKCO')) navigate(`/hkco/${item.refId}`);
                  }}
                >
                  <List.Item.Meta
                    avatar={<BellOutlined style={{ color: item.read ? '#999' : '#1a3c6e' }} />}
                    title={<Text strong={!item.read} style={{ fontSize: 13 }}>{item.title}</Text>}
                    description={<Text type="secondary" style={{ fontSize: 12 }}>{item.message.substring(0, 80)}...</Text>}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card title="Recent Activity">
            <Timeline
              items={recentActivity.map(a => ({
                color: a.action === 'TSW_RESPONSE' ? 'blue' : a.action.includes('AI') ? 'purple' : a.action === 'SUBMIT' ? 'green' : a.action === 'PAYMENT' ? 'gold' : 'gray',
                children: (
                  <div>
                    <Text strong style={{ fontSize: 13 }}>{a.action.replace(/_/g, ' ')}</Text>
                    {a.refId && <Tag style={{ marginLeft: 8, fontSize: 11 }}>{a.refId}</Tag>}
                    <br />
                    <Text type="secondary" style={{ fontSize: 12 }}>{a.details}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      {new Date(a.timestamp).toLocaleString()} — {a.userName}
                    </Text>
                  </div>
                ),
              }))}
            />
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Quick Actions" style={{ marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button block type="primary" icon={<FileTextOutlined />} onClick={() => navigate('/tdec/create')}>
                New TDEC Declaration
              </Button>
              <Button block icon={<SafetyCertificateOutlined />} onClick={() => navigate('/hkco/create')}>
                New HKCO Application
              </Button>
              <Button block icon={<DollarOutlined />} onClick={() => navigate('/payments')}>
                View Payments
              </Button>
            </Space>
          </Card>

          {isInternal() && (
            <Card title="Today's Summary" size="small">
              <div style={{ marginBottom: 12 }}>
                <Text type="secondary" style={{ fontSize: 12 }}>TDEC Submissions Today</Text>
                <Progress percent={72} strokeColor="#1a3c6e" format={() => '36/50'} />
              </div>
              <div style={{ marginBottom: 12 }}>
                <Text type="secondary" style={{ fontSize: 12 }}>HKCO Applications Today</Text>
                <Progress percent={45} strokeColor="#52c41a" format={() => '9/20'} />
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>ETAS Walk-ins Today</Text>
                <Progress percent={30} strokeColor="#722ed1" format={() => '6/20'} />
              </div>
            </Card>
          )}
        </Col>
      </Row>
    </div>
  );
}
