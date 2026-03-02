import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card, Descriptions, Tag, Steps, Timeline, Alert, Button, Space, Breadcrumb, Result,
  Typography, Divider, Row, Col, message,
} from 'antd';
import {
  HomeOutlined, FileTextOutlined, CheckCircleOutlined, SendOutlined,
  ExclamationCircleOutlined, CloseCircleOutlined, EditOutlined,
  SafetyCertificateOutlined, RobotOutlined, ClockCircleOutlined, ArrowLeftOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth } from '../../contexts/AuthContext';
import {
  tdecDeclarations, TDEC_FORM_TYPES, TDEC_STATUSES, hsCodes, countries, auditTrail,
} from '../../data/mockData';

const { Title, Text } = Typography;

const statusMap = Object.fromEntries(TDEC_STATUSES.map((s) => [s.value, s]));

const WORKFLOW_STEPS = [
  { key: 'draft', title: 'Draft', icon: <EditOutlined /> },
  { key: 'signed', title: 'Signed', icon: <SafetyCertificateOutlined /> },
  { key: 'submitted', title: 'Submitted', icon: <SendOutlined /> },
  { key: 'final', title: 'Response', icon: <CheckCircleOutlined /> },
];

function getWorkflowCurrent(status) {
  if (status === 'draft' || status === 'pending_sign') return 0;
  if (status === 'signed') return 1;
  if (status === 'submitted' || status === 'resubmitted') return 2;
  return 3;
}

function getWorkflowStatus(status) {
  if (status === 'rejected') return 'error';
  if (status === 'query') return 'error';
  if (status === 'acknowledged') return 'finish';
  if (status === 'cancelled') return 'error';
  return 'process';
}

const ACTION_ICONS = {
  CREATE: <FileTextOutlined style={{ color: '#1677ff' }} />,
  EDIT: <EditOutlined style={{ color: '#faad14' }} />,
  SIGN: <SafetyCertificateOutlined style={{ color: '#52c41a' }} />,
  SUBMIT: <SendOutlined style={{ color: '#13c2c2' }} />,
  PAYMENT: <ClockCircleOutlined style={{ color: '#722ed1' }} />,
  TSW_RESPONSE: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
  AI_ASSIST: <RobotOutlined style={{ color: '#722ed1' }} />,
  AI_PRECHECK: <RobotOutlined style={{ color: '#1677ff' }} />,
  ETAS_CREATE: <RobotOutlined style={{ color: '#eb2f96' }} />,
  ETAS_SUBMIT: <SendOutlined style={{ color: '#eb2f96' }} />,
};

export default function DeclarationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const decl = useMemo(
    () => tdecDeclarations.find((d) => d.id === id),
    [id],
  );

  const history = useMemo(
    () =>
      auditTrail
        .filter((a) => a.refId === id)
        .sort((a, b) => dayjs(a.timestamp).unix() - dayjs(b.timestamp).unix()),
    [id],
  );

  if (!decl) {
    return (
      <Result
        status="404"
        title="Declaration Not Found"
        subTitle={`No declaration found with ID: ${id}`}
        extra={<Button type="primary" onClick={() => navigate('/tdec')}>Back to List</Button>}
      />
    );
  }

  const st = statusMap[decl.status];
  const ftLabel = TDEC_FORM_TYPES.find((f) => f.value === decl.formType)?.label || decl.formType;
  const hsLabel = hsCodes.find((h) => h.code === decl.hsCode)?.description || '';
  const originLabel = countries.find((c) => c.code === decl.countryOrigin)?.name || decl.countryOrigin;

  const handleResubmit = () => {
    decl.status = 'resubmitted';
    message.success('Declaration re-submitted to TSW');
    navigate('/tdec');
  };

  const handleSign = () => {
    decl.status = 'signed';
    message.success('Declaration signed');
    navigate(`/tdec/${id}`);
  };

  return (
    <div>
      <Breadcrumb
        style={{ marginBottom: 16 }}
        items={[
          { title: <span onClick={() => navigate('/')} style={{ cursor: 'pointer' }}><HomeOutlined /> Home</span> },
          { title: <span onClick={() => navigate('/tdec')} style={{ cursor: 'pointer' }}>TDEC</span> },
          { title: id },
        ]}
      />

      <Space style={{ marginBottom: 16 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/tdec')}>Back</Button>
      </Space>

      {decl.status === 'query' && (
        <Alert
          type="warning"
          showIcon
          icon={<ExclamationCircleOutlined />}
          message="TSW Query"
          description={decl.queryMessage}
          style={{ marginBottom: 16 }}
          action={
            <Button type="primary" size="small" onClick={handleResubmit}>
              Re-submit
            </Button>
          }
        />
      )}

      {decl.status === 'rejected' && (
        <Alert
          type="error"
          showIcon
          icon={<CloseCircleOutlined />}
          message="Declaration Rejected"
          description={decl.rejectReason}
          style={{ marginBottom: 16 }}
        />
      )}

      <Card style={{ marginBottom: 16 }}>
        <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
          <Col>
            <Space>
              <Title level={4} style={{ margin: 0 }}>{decl.id}</Title>
              <Tag color={st?.color}>{st?.label}</Tag>
              {decl.isETAS && <Tag color="geekblue"><RobotOutlined /> ETAS</Tag>}
            </Space>
          </Col>
          <Col>
            <Space>
              {(decl.status === 'draft' || decl.status === 'pending_sign') && (
                <>
                  <Button icon={<EditOutlined />} onClick={() => message.info('Edit mode not implemented in demo')}>Edit</Button>
                  <Button type="primary" icon={<SafetyCertificateOutlined />} onClick={handleSign}>Sign</Button>
                </>
              )}
            </Space>
          </Col>
        </Row>

        <Steps
          current={getWorkflowCurrent(decl.status)}
          status={getWorkflowStatus(decl.status)}
          items={WORKFLOW_STEPS.map((s) => ({
            title: s.title,
            icon: s.icon,
          }))}
          style={{ marginBottom: 24 }}
        />
      </Card>

      <Row gutter={16}>
        <Col xs={24} lg={16}>
          <Card title="Declaration Details" style={{ marginBottom: 16 }}>
            <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
              <Descriptions.Item label="Form Type">{ftLabel}</Descriptions.Item>
              <Descriptions.Item label="Company">{decl.companyName}</Descriptions.Item>
              <Descriptions.Item label="Consignor">{decl.consignor}</Descriptions.Item>
              <Descriptions.Item label="Consignee">{decl.consignee}</Descriptions.Item>
              <Descriptions.Item label="Goods Description" span={2}>{decl.goodsDesc}</Descriptions.Item>
              <Descriptions.Item label="HS Code">{decl.hsCode} {hsLabel && `— ${hsLabel}`}</Descriptions.Item>
              <Descriptions.Item label="Quantity">{decl.quantity?.toLocaleString()} {decl.unit}</Descriptions.Item>
              <Descriptions.Item label="Value">{decl.currency} {decl.value?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="Country of Origin">{originLabel}</Descriptions.Item>
              <Descriptions.Item label="Port of Loading">{decl.portLoading || '—'}</Descriptions.Item>
              <Descriptions.Item label="Port of Discharge">{decl.portDischarge || '—'}</Descriptions.Item>
              <Descriptions.Item label="Vessel">{decl.vesselName || '—'}</Descriptions.Item>
              <Descriptions.Item label="Voyage No.">{decl.voyageNo || '—'}</Descriptions.Item>
              <Descriptions.Item label="B/L No.">{decl.blNo || '—'}</Descriptions.Item>
              {decl.originalRef && (
                <Descriptions.Item label="Original Ref">
                  <a onClick={() => navigate(`/tdec/${decl.originalRef}`)}>{decl.originalRef}</a>
                </Descriptions.Item>
              )}
            </Descriptions>
          </Card>

          {(decl.tswRef || decl.tswResponseAt) && (
            <Card title="TSW Response" style={{ marginBottom: 16 }}>
              <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
                <Descriptions.Item label="TSW Reference">{decl.tswRef || '—'}</Descriptions.Item>
                <Descriptions.Item label="Submitted At">
                  {decl.submittedAt ? dayjs(decl.submittedAt).format('YYYY-MM-DD HH:mm') : '—'}
                </Descriptions.Item>
                <Descriptions.Item label="TSW Response At">
                  {decl.tswResponseAt ? dayjs(decl.tswResponseAt).format('YYYY-MM-DD HH:mm') : 'Pending'}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          )}

          {decl.paymentMethod && (
            <Card title="Payment Information" style={{ marginBottom: 16 }}>
              <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
                <Descriptions.Item label="Payment Method">{decl.paymentMethod}</Descriptions.Item>
                <Descriptions.Item label="Amount">HKD {decl.paymentAmount?.toFixed(2)}</Descriptions.Item>
              </Descriptions>
            </Card>
          )}

          {decl.isETAS && (
            <Card title="ETAS Information" style={{ marginBottom: 16 }}>
              <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
                <Descriptions.Item label="ETAS Staff">{decl.etasStaffName}</Descriptions.Item>
                <Descriptions.Item label="Staff ID">{decl.etasStaffId}</Descriptions.Item>
                <Descriptions.Item label="Branch">{decl.branch}</Descriptions.Item>
              </Descriptions>
            </Card>
          )}
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Action History">
            {history.length === 0 ? (
              <Text type="secondary">No audit records found</Text>
            ) : (
              <Timeline
                items={history.map((h) => ({
                  dot: ACTION_ICONS[h.action] || <ClockCircleOutlined />,
                  children: (
                    <div>
                      <Text strong style={{ fontSize: 13 }}>{h.action.replace(/_/g, ' ')}</Text>
                      <br />
                      <Text style={{ fontSize: 12 }}>{h.details}</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        {h.userName} · {dayjs(h.timestamp).format('YYYY-MM-DD HH:mm')}
                      </Text>
                    </div>
                  ),
                }))}
              />
            )}
          </Card>

          <Card title="Metadata" style={{ marginTop: 16 }}>
            <Descriptions column={1} size="small">
              <Descriptions.Item label="Created By">{decl.createdByName}</Descriptions.Item>
              <Descriptions.Item label="Created At">
                {dayjs(decl.createdAt).format('YYYY-MM-DD HH:mm')}
              </Descriptions.Item>
              <Descriptions.Item label="Branch">{decl.branch}</Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
