import React from 'react';
import {
  Card, Descriptions, Tag, Steps, Timeline, Button, Alert, Space, Row, Col,
  Typography, Breadcrumb, Divider, message, Badge, Tooltip,
} from 'antd';
import {
  ArrowLeftOutlined, PrinterOutlined, DownloadOutlined, EditOutlined,
  ReloadOutlined, CheckCircleOutlined, ClockCircleOutlined,
  SafetyCertificateOutlined, ThunderboltOutlined, SendOutlined,
  FileTextOutlined, DollarOutlined, HomeOutlined, ExclamationCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { hkcoApplications, HKCO_TYPES, HKCO_STATUSES, auditTrail, countries } from '../../data/mockData';

const { Title, Text, Paragraph } = Typography;

const WORKFLOW_STEPS = [
  { title: 'Draft', icon: <EditOutlined /> },
  { title: 'Submitted', icon: <SendOutlined /> },
  { title: 'Acknowledged', icon: <ClockCircleOutlined /> },
  { title: 'Approved', icon: <CheckCircleOutlined /> },
];

const STATUS_TO_STEP = {
  draft: 0,
  pending_sign: 0,
  submitted: 1,
  acknowledged: 2,
  approved: 3,
  query: 1,
  rejected: 1,
  resubmitted: 1,
  cancelled: -1,
};

const AUDIT_ACTION_COLORS = {
  CREATE: 'gray',
  EDIT: 'blue',
  SIGN: 'blue',
  SUBMIT: 'green',
  PAYMENT: 'gold',
  TSW_RESPONSE: 'cyan',
  AI_ASSIST: 'purple',
  AI_PRECHECK: 'purple',
  ETAS_CREATE: 'purple',
  ETAS_SUBMIT: 'purple',
};

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isInternal } = useAuth();

  const app = hkcoApplications.find(a => a.id === id);
  if (!app) {
    return (
      <Card>
        <Alert type="error" message="Application Not Found" description={`No application found with ID: ${id}`} showIcon />
        <Button style={{ marginTop: 16 }} onClick={() => navigate('/hkco')}>Back to List</Button>
      </Card>
    );
  }

  const statusInfo = HKCO_STATUSES.find(s => s.value === app.status);
  const coTypeInfo = HKCO_TYPES.find(t => t.value === app.coType);
  const destCountry = countries.find(c => c.code === app.countryDest);
  const appAudit = auditTrail
    .filter(a => a.refId === app.id)
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  const currentStep = STATUS_TO_STEP[app.status] ?? 0;
  const stepStatus = app.status === 'rejected' ? 'error' : app.status === 'query' ? 'error' : 'process';

  return (
    <div>
      <Breadcrumb style={{ marginBottom: 16 }} items={[
        { title: <Link to="/"><HomeOutlined /> Home</Link> },
        { title: <Link to="/hkco">HKCO Applications</Link> },
        { title: app.id },
      ]} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/hkco')}>Back</Button>
          <Title level={3} style={{ margin: 0 }}>
            <SafetyCertificateOutlined style={{ marginRight: 8 }} />
            {app.id}
          </Title>
          <Tag color={statusInfo?.color} style={{ fontSize: 14, padding: '2px 12px' }}>
            {statusInfo?.label}
          </Tag>
          {app.isETAS && (
            <Tooltip title={`ETAS by ${app.etasStaffName}`}>
              <Tag color="purple" icon={<ThunderboltOutlined />}>ETAS</Tag>
            </Tooltip>
          )}
        </Space>
        <Space>
          {app.status === 'draft' && (
            <Button type="primary" icon={<EditOutlined />} onClick={() => message.info('Edit mode not available in demo')}>
              Edit
            </Button>
          )}
          {app.status === 'approved' && (
            <>
              <Button type="primary" icon={<PrinterOutlined />} onClick={() => message.info('Generating certificate PDF...')}>
                Print Certificate
              </Button>
              <Button icon={<DownloadOutlined />} onClick={() => message.info('Downloading PDF...')}>
                Download PDF
              </Button>
              {app.deliveryMethod === 'paper' && (
                <Button icon={<FileTextOutlined />} onClick={() => message.info('Generating collection note...')}>
                  Print Collection Note
                </Button>
              )}
            </>
          )}
          {app.status === 'query' && (
            <Button type="primary" icon={<ReloadOutlined />} onClick={() => message.info('Re-submit flow not available in demo')}>
              Re-submit
            </Button>
          )}
        </Space>
      </div>

      {app.status === 'query' && app.queryMessage && (
        <Alert
          type="warning"
          icon={<ExclamationCircleOutlined />}
          showIcon
          message="Query from Government"
          description={app.queryMessage}
          style={{ marginBottom: 16 }}
          action={
            <Button size="small" type="primary" icon={<ReloadOutlined />} onClick={() => message.info('Re-submit flow not available in demo')}>
              Re-submit
            </Button>
          }
        />
      )}

      {app.status === 'rejected' && app.rejectReason && (
        <Alert
          type="error"
          icon={<CloseCircleOutlined />}
          showIcon
          message="Application Rejected"
          description={app.rejectReason}
          style={{ marginBottom: 16 }}
        />
      )}

      <Card style={{ marginBottom: 16 }}>
        <Title level={5} style={{ marginBottom: 16 }}>Application Status</Title>
        <Steps
          current={currentStep}
          status={stepStatus}
          items={WORKFLOW_STEPS.map((s, i) => ({
            ...s,
            description: i === 0 && app.createdAt ? new Date(app.createdAt).toLocaleDateString('en-GB') :
              i === 1 && app.submittedAt ? new Date(app.submittedAt).toLocaleDateString('en-GB') :
              i === 3 && app.approvedAt ? new Date(app.approvedAt).toLocaleDateString('en-GB') : undefined,
          }))}
        />
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Application Details" style={{ marginBottom: 16 }}>
            <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
              <Descriptions.Item label="Application ID">{app.id}</Descriptions.Item>
              <Descriptions.Item label="CO Type">
                <Tag color={app.coType === 'CHKO' ? 'blue' : app.coType === 'CEPA' ? 'volcano' : app.coType === 'COP' ? 'cyan' : 'purple'}>
                  {coTypeInfo?.label || app.coType}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Application Type">
                <Tag color={app.appType === 'full' ? 'blue' : 'cyan'}>
                  {app.appType === 'full' ? 'Full' : 'Partial'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Company">{app.companyName}</Descriptions.Item>
              <Descriptions.Item label="Created By">{app.createdByName}</Descriptions.Item>
              <Descriptions.Item label="Created At">{new Date(app.createdAt).toLocaleString()}</Descriptions.Item>
              {app.submittedAt && <Descriptions.Item label="Submitted At">{new Date(app.submittedAt).toLocaleString()}</Descriptions.Item>}
              {app.approvedAt && <Descriptions.Item label="Approved At">{new Date(app.approvedAt).toLocaleString()}</Descriptions.Item>}
              <Descriptions.Item label="Branch">{app.branch}</Descriptions.Item>
            </Descriptions>
          </Card>

          <Card title="Exporter & Manufacturer" style={{ marginBottom: 16 }}>
            <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
              <Descriptions.Item label="Exporter">{app.exporterName}</Descriptions.Item>
              <Descriptions.Item label="Exporter Address">{app.exporterAddr}</Descriptions.Item>
              {app.manufacturerName && <Descriptions.Item label="Manufacturer">{app.manufacturerName}</Descriptions.Item>}
              {app.manufacturerAddr && <Descriptions.Item label="Manufacturer Address">{app.manufacturerAddr}</Descriptions.Item>}
            </Descriptions>
          </Card>

          <Card title="Goods & Consignee" style={{ marginBottom: 16 }}>
            <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
              <Descriptions.Item label="Goods Description" span={2}>{app.goodsDesc}</Descriptions.Item>
              <Descriptions.Item label="HS Code">{app.hsCode}</Descriptions.Item>
              <Descriptions.Item label="Quantity">{app.quantity?.toLocaleString()} {app.unit}</Descriptions.Item>
              <Descriptions.Item label="FOB Value">{app.currency} {app.fobValue?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="Invoice">{app.invoiceNo} ({app.invoiceDate})</Descriptions.Item>
              <Descriptions.Item label="Consignee">{app.consigneeName}</Descriptions.Item>
              <Descriptions.Item label="Consignee Address">{app.consigneeAddr}</Descriptions.Item>
              <Descriptions.Item label="Country of Destination">{destCountry?.name || app.countryDest}</Descriptions.Item>
              <Descriptions.Item label="Port of Discharge">{app.portDischarge}</Descriptions.Item>
            </Descriptions>
          </Card>

          {app.status === 'approved' && (
            <Card title={<><CheckCircleOutlined style={{ color: '#52c41a' }} /> Certificate Information</>} style={{ marginBottom: 16, borderColor: '#b7eb8f' }}>
              <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
                <Descriptions.Item label="Certificate Number">
                  <Text strong copyable style={{ color: '#52c41a' }}>{app.certNo}</Text>
                </Descriptions.Item>
                <Descriptions.Item label="Approved At">{new Date(app.approvedAt).toLocaleString()}</Descriptions.Item>
                <Descriptions.Item label="Delivery Method">
                  <Tag color={app.deliveryMethod === 'electronic' ? 'blue' : 'orange'}>
                    {app.deliveryMethod === 'electronic' ? 'Electronic' : 'Paper'}
                  </Tag>
                </Descriptions.Item>
                {app.tswRef && <Descriptions.Item label="TSW Reference">{app.tswRef}</Descriptions.Item>}
              </Descriptions>
            </Card>
          )}
        </Col>

        <Col xs={24} lg={8}>
          <Card title={<><DollarOutlined /> Payment Information</>} size="small" style={{ marginBottom: 16 }}>
            <Descriptions column={1} size="small">
              <Descriptions.Item label="Method">{app.paymentMethod || <Text type="secondary">Not paid</Text>}</Descriptions.Item>
              <Descriptions.Item label="Amount">
                {app.paymentAmount ? `HKD ${app.paymentAmount.toLocaleString()}.00` : '—'}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {app.isETAS && (
            <Card
              title={<><ThunderboltOutlined style={{ color: '#722ed1' }} /> ETAS Information</>}
              size="small"
              style={{ marginBottom: 16, borderColor: '#d3adf7' }}
            >
              <Descriptions column={1} size="small">
                <Descriptions.Item label="ETAS Staff">{app.etasStaffName}</Descriptions.Item>
                <Descriptions.Item label="Staff ID">{app.etasStaffId}</Descriptions.Item>
                <Descriptions.Item label="Branch">{app.branch}</Descriptions.Item>
              </Descriptions>
            </Card>
          )}

          {app.tswRef && (
            <Card title="TSW Response" size="small" style={{ marginBottom: 16 }}>
              <Descriptions column={1} size="small">
                <Descriptions.Item label="TSW Reference">{app.tswRef}</Descriptions.Item>
                <Descriptions.Item label="Status">
                  <Tag color={statusInfo?.color}>{statusInfo?.label}</Tag>
                </Descriptions.Item>
              </Descriptions>
            </Card>
          )}

          <Card title="Action History" size="small">
            {appAudit.length === 0 ? (
              <Text type="secondary">No audit records found.</Text>
            ) : (
              <Timeline
                items={appAudit.map(a => ({
                  color: AUDIT_ACTION_COLORS[a.action] || 'gray',
                  children: (
                    <div>
                      <Text strong style={{ fontSize: 12 }}>{a.action.replace(/_/g, ' ')}</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 11 }}>{a.details}</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        {new Date(a.timestamp).toLocaleString()} — {a.userName}
                      </Text>
                    </div>
                  ),
                }))}
              />
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
