import React, { useState } from 'react';
import {
  Steps, Button, Card, Radio, Form, Input, Select, InputNumber, DatePicker,
  Upload, Space, Typography, Row, Col, Descriptions, Checkbox, message, Result,
  Divider, Alert, Switch, Tag, Spin,
} from 'antd';
import {
  SafetyCertificateOutlined, ArrowLeftOutlined, ArrowRightOutlined, CloudUploadOutlined,
  RobotOutlined, CheckCircleOutlined, FileTextOutlined, DollarOutlined,
  EditOutlined, ExperimentOutlined, ThunderboltOutlined, SendOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  HKCO_TYPES, hsCodes, countries, paymentMethods, currencies, quantityUnits, companies,
} from '../../data/mockData';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Dragger } = Upload;

const STEP_TITLES = [
  'CO Type',
  'Application Type',
  'Exporter Details',
  'Manufacturer',
  'Goods & Consignee',
  'AI Assistance',
  'Review & Sign',
  'Payment & Submit',
];

export default function ApplicationForm() {
  const { user, hasPermission } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const [current, setCurrent] = useState(0);
  const [formData, setFormData] = useState({
    coType: '',
    appType: 'full',
    exporterName: user?.company || '',
    exporterAddr: '',
    exporterContact: '',
    exporterEmail: user?.email || '',
    manufacturerName: '',
    manufacturerAddr: '',
    subcontractorName: '',
    subcontractorAddr: '',
    goodsDesc: '',
    hsCode: undefined,
    quantity: null,
    unit: 'PCS',
    fobValue: null,
    currency: 'HKD',
    consigneeName: '',
    consigneeAddr: '',
    countryDest: undefined,
    portDischarge: '',
    invoiceNo: '',
    invoiceDate: null,
    digitalSign: false,
    deliveryMethod: 'electronic',
    paymentMethod: undefined,
    isETAS: false,
    etasCompanyId: undefined,
  });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResults, setAiResults] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [newAppId, setNewAppId] = useState('');

  const update = (fields) => setFormData(prev => ({ ...prev, ...fields }));

  const canNext = () => {
    switch (current) {
      case 0: return !!formData.coType;
      case 1: return !!formData.appType;
      case 2: return formData.exporterName && formData.exporterAddr;
      case 3: return formData.appType === 'partial' || (formData.manufacturerName && formData.manufacturerAddr);
      case 4: return formData.goodsDesc && formData.hsCode && formData.quantity && formData.consigneeName && formData.countryDest && formData.invoiceNo;
      case 5: return true;
      case 6: return formData.digitalSign;
      case 7: return !!formData.paymentMethod;
      default: return true;
    }
  };

  const next = () => { if (canNext()) setCurrent(c => c + 1); };
  const prev = () => setCurrent(c => c - 1);

  const runAiPrecheck = () => {
    setAiLoading(true);
    setTimeout(() => {
      setAiResults({
        hsValid: true,
        originMatch: true,
        valueCheck: formData.fobValue > 1000000 ? 'warning' : 'pass',
        suggestions: [
          { field: 'HS Code', status: 'pass', note: `${formData.hsCode} matches goods description` },
          { field: 'Country of Destination', status: 'pass', note: 'Valid destination for selected CO type' },
          { field: 'FOB Value', status: formData.fobValue > 1000000 ? 'warning' : 'pass', note: formData.fobValue > 1000000 ? 'High value — additional documentation may be required' : 'Within normal range' },
          { field: 'Invoice Date', status: 'pass', note: 'Invoice date is within acceptable range' },
        ],
      });
      setAiLoading(false);
    }, 2000);
  };

  const handleSubmit = () => {
    const id = `HKCO-2026-${String(Math.floor(Math.random() * 90000) + 10000).padStart(5, '0')}`;
    setNewAppId(id);
    setSubmitted(true);
    message.success('Application submitted successfully!');
  };

  const coTypeLabel = HKCO_TYPES.find(t => t.value === formData.coType)?.label || formData.coType;
  const hsDesc = hsCodes.find(h => h.code === formData.hsCode)?.description || '';
  const destName = countries.find(c => c.code === formData.countryDest)?.name || formData.countryDest;

  if (submitted) {
    return (
      <Card>
        <Result
          status="success"
          title="Application Submitted Successfully"
          subTitle={`Application ID: ${newAppId} has been submitted for processing.`}
          extra={[
            <Button type="primary" key="view" onClick={() => navigate(`/hkco/${newAppId}`)}>
              View Application
            </Button>,
            <Button key="list" onClick={() => navigate('/hkco')}>
              Back to List
            </Button>,
            <Button key="new" onClick={() => { setSubmitted(false); setCurrent(0); setFormData({ ...formData, coType: '' }); }}>
              Create Another
            </Button>,
          ]}
        />
      </Card>
    );
  }

  const stepContent = [
    // Step 0: CO Type
    <div key="step0">
      <Title level={4}>Select Certificate of Origin Type</Title>
      <Row gutter={[16, 16]}>
        {HKCO_TYPES.map(t => (
          <Col xs={24} sm={12} key={t.value}>
            <Card
              hoverable
              onClick={() => update({ coType: t.value })}
              style={{
                borderColor: formData.coType === t.value ? '#1a3c6e' : undefined,
                borderWidth: formData.coType === t.value ? 2 : 1,
                background: formData.coType === t.value ? '#f0f5ff' : undefined,
              }}
            >
              <Space>
                <SafetyCertificateOutlined style={{ fontSize: 28, color: '#1a3c6e' }} />
                <div>
                  <Text strong style={{ fontSize: 15 }}>{t.value}</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 13 }}>{t.label.split(' - ')[1] || t.label}</Text>
                </div>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>
    </div>,

    // Step 1: Application Type
    <div key="step1">
      <Title level={4}>Application Type</Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12}>
          <Card
            hoverable
            onClick={() => update({ appType: 'full' })}
            style={{
              borderColor: formData.appType === 'full' ? '#1a3c6e' : undefined,
              borderWidth: formData.appType === 'full' ? 2 : 1,
              background: formData.appType === 'full' ? '#f0f5ff' : undefined,
            }}
          >
            <FileTextOutlined style={{ fontSize: 32, color: '#1a3c6e', marginBottom: 8 }} />
            <Title level={5} style={{ marginTop: 8 }}>Full Application</Title>
            <Text type="secondary">
              Complete application with full exporter, manufacturer, and goods details.
              Suitable for most certificate of origin applications.
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12}>
          <Card
            hoverable
            onClick={() => update({ appType: 'partial' })}
            style={{
              borderColor: formData.appType === 'partial' ? '#1a3c6e' : undefined,
              borderWidth: formData.appType === 'partial' ? 2 : 1,
              background: formData.appType === 'partial' ? '#f0f5ff' : undefined,
            }}
          >
            <EditOutlined style={{ fontSize: 32, color: '#1a3c6e', marginBottom: 8 }} />
            <Title level={5} style={{ marginTop: 8 }}>Partial Application</Title>
            <Text type="secondary">
              Partial application where the exporter is also the manufacturer.
              Manufacturer details can be skipped.
            </Text>
          </Card>
        </Col>
      </Row>

      {hasPermission('hkco', 'etas') && (
        <Card size="small" style={{ marginTop: 24, background: '#f9f0ff', borderColor: '#d3adf7' }}>
          <Space>
            <ThunderboltOutlined style={{ color: '#722ed1', fontSize: 18 }} />
            <Text strong>ETAS Mode</Text>
            <Switch
              checked={formData.isETAS}
              onChange={(v) => update({ isETAS: v })}
            />
          </Space>
          {formData.isETAS && (
            <div style={{ marginTop: 12 }}>
              <Select
                placeholder="Select company for ETAS"
                style={{ width: 300 }}
                value={formData.etasCompanyId}
                onChange={(v) => {
                  const comp = companies.find(c => c.id === v);
                  update({
                    etasCompanyId: v,
                    exporterName: comp?.name || '',
                    exporterAddr: comp?.addr || '',
                  });
                }}
                options={companies.map(c => ({ value: c.id, label: c.name }))}
              />
            </div>
          )}
        </Card>
      )}
    </div>,

    // Step 2: Exporter Details
    <div key="step2">
      <Title level={4}>Exporter Details</Title>
      <Form layout="vertical">
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item label="Exporter Name" required>
              <Input
                value={formData.exporterName}
                onChange={e => update({ exporterName: e.target.value })}
                placeholder="Company name"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item label="Contact Person">
              <Input
                value={formData.exporterContact}
                onChange={e => update({ exporterContact: e.target.value })}
                placeholder="Contact name"
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Address" required>
          <TextArea
            rows={3}
            value={formData.exporterAddr}
            onChange={e => update({ exporterAddr: e.target.value })}
            placeholder="Full address"
          />
        </Form.Item>
        <Form.Item label="Email">
          <Input
            value={formData.exporterEmail}
            onChange={e => update({ exporterEmail: e.target.value })}
            placeholder="Email address"
          />
        </Form.Item>
      </Form>
    </div>,

    // Step 3: Manufacturer Details
    <div key="step3">
      <Title level={4}>Manufacturer Details</Title>
      {formData.appType === 'partial' ? (
        <Alert
          type="info"
          showIcon
          message="Partial Application"
          description="For partial applications where the exporter is the manufacturer, manufacturer details are optional. You may skip this step."
          style={{ marginBottom: 16 }}
        />
      ) : null}
      <Form layout="vertical">
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item label="Manufacturer Name" required={formData.appType === 'full'}>
              <Input
                value={formData.manufacturerName}
                onChange={e => update({ manufacturerName: e.target.value })}
                placeholder="Factory / manufacturer name"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item label="Subcontractor Name">
              <Input
                value={formData.subcontractorName}
                onChange={e => update({ subcontractorName: e.target.value })}
                placeholder="Subcontractor name (if any)"
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Manufacturer Address" required={formData.appType === 'full'}>
          <TextArea
            rows={3}
            value={formData.manufacturerAddr}
            onChange={e => update({ manufacturerAddr: e.target.value })}
            placeholder="Full factory address"
          />
        </Form.Item>
        <Form.Item label="Subcontractor Address">
          <TextArea
            rows={2}
            value={formData.subcontractorAddr}
            onChange={e => update({ subcontractorAddr: e.target.value })}
            placeholder="Subcontractor address (if any)"
          />
        </Form.Item>
      </Form>
    </div>,

    // Step 4: Goods & Consignee
    <div key="step4">
      <Title level={4}>Goods Description & Consignee</Title>
      <Form layout="vertical">
        <Divider orientation="left">Goods Information</Divider>
        <Form.Item label="Goods Description" required>
          <TextArea
            rows={3}
            value={formData.goodsDesc}
            onChange={e => update({ goodsDesc: e.target.value })}
            placeholder="Describe the goods"
          />
        </Form.Item>
        <Row gutter={16}>
          <Col xs={24} sm={8}>
            <Form.Item label="HS Code" required>
              <Select
                showSearch
                placeholder="Search HS code"
                value={formData.hsCode}
                onChange={v => update({ hsCode: v })}
                filterOption={(input, option) =>
                  option.label.toLowerCase().includes(input.toLowerCase())
                }
                options={hsCodes.map(h => ({
                  value: h.code,
                  label: `${h.code} - ${h.description}`,
                }))}
              />
            </Form.Item>
          </Col>
          <Col xs={12} sm={5}>
            <Form.Item label="Quantity" required>
              <InputNumber
                style={{ width: '100%' }}
                min={1}
                value={formData.quantity}
                onChange={v => update({ quantity: v })}
              />
            </Form.Item>
          </Col>
          <Col xs={12} sm={3}>
            <Form.Item label="Unit">
              <Select value={formData.unit} onChange={v => update({ unit: v })} options={quantityUnits.map(u => ({ value: u, label: u }))} />
            </Form.Item>
          </Col>
          <Col xs={12} sm={5}>
            <Form.Item label="FOB Value" required>
              <InputNumber
                style={{ width: '100%' }}
                min={0}
                value={formData.fobValue}
                onChange={v => update({ fobValue: v })}
                formatter={v => v ? `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : ''}
                parser={v => v.replace(/,/g, '')}
              />
            </Form.Item>
          </Col>
          <Col xs={12} sm={3}>
            <Form.Item label="Currency">
              <Select value={formData.currency} onChange={v => update({ currency: v })} options={currencies.map(c => ({ value: c, label: c }))} />
            </Form.Item>
          </Col>
        </Row>

        <Divider orientation="left">Consignee</Divider>
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item label="Consignee Name" required>
              <Input value={formData.consigneeName} onChange={e => update({ consigneeName: e.target.value })} placeholder="Buyer / consignee name" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item label="Country of Destination" required>
              <Select
                showSearch
                placeholder="Select country"
                value={formData.countryDest}
                onChange={v => update({ countryDest: v })}
                filterOption={(input, option) => option.label.toLowerCase().includes(input.toLowerCase())}
                options={countries.map(c => ({ value: c.code, label: `${c.name} (${c.code})` }))}
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Consignee Address">
          <TextArea rows={2} value={formData.consigneeAddr} onChange={e => update({ consigneeAddr: e.target.value })} placeholder="Full address" />
        </Form.Item>
        <Row gutter={16}>
          <Col xs={24} sm={8}>
            <Form.Item label="Port of Discharge">
              <Input value={formData.portDischarge} onChange={e => update({ portDischarge: e.target.value })} placeholder="Port name" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8}>
            <Form.Item label="Invoice No." required>
              <Input value={formData.invoiceNo} onChange={e => update({ invoiceNo: e.target.value })} placeholder="INV-XXXX" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8}>
            <Form.Item label="Invoice Date">
              <DatePicker style={{ width: '100%' }} value={formData.invoiceDate} onChange={v => update({ invoiceDate: v })} />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>,

    // Step 5: AI Assistance
    <div key="step5">
      <Title level={4}><RobotOutlined /> AI Assistance</Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="OCR Document Upload" size="small">
            <Dragger
              name="file"
              multiple={false}
              accept=".pdf,.jpg,.jpeg,.png"
              beforeUpload={() => false}
              onChange={(info) => {
                if (info.file) {
                  message.success(`${info.file.name} ready for OCR processing`);
                  setTimeout(() => {
                    message.info('AI OCR extracted invoice data. Review auto-filled fields.');
                    update({
                      invoiceNo: formData.invoiceNo || 'INV-2026-OCR-001',
                      goodsDesc: formData.goodsDesc || 'Auto-extracted goods description',
                    });
                  }, 1500);
                }
              }}
            >
              <p className="ant-upload-drag-icon"><CloudUploadOutlined /></p>
              <p className="ant-upload-text">Drag invoice / packing list here</p>
              <p className="ant-upload-hint">PDF, JPG or PNG. AI will extract data automatically.</p>
            </Dragger>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="AI Pre-Check" size="small">
            <Paragraph type="secondary">
              Run an AI validation check on your application data before submission.
              The system will verify HS code accuracy, destination eligibility, and value consistency.
            </Paragraph>
            <Button
              type="primary"
              icon={<ExperimentOutlined />}
              onClick={runAiPrecheck}
              loading={aiLoading}
              disabled={!formData.goodsDesc || !formData.hsCode}
              block
            >
              Run AI Pre-Check
            </Button>

            {aiResults && (
              <div style={{ marginTop: 16 }}>
                {aiResults.suggestions.map((s, i) => (
                  <div key={i} style={{ padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}>
                    <Space>
                      <Tag color={s.status === 'pass' ? 'green' : 'orange'}>
                        {s.status === 'pass' ? '✓ PASS' : '⚠ WARNING'}
                      </Tag>
                      <Text strong>{s.field}</Text>
                    </Space>
                    <br />
                    <Text type="secondary" style={{ fontSize: 12, marginLeft: 8 }}>{s.note}</Text>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>
        <Col xs={24}>
          <Card size="small" style={{ background: '#fffbe6', borderColor: '#ffe58f' }}>
            <Space>
              <RobotOutlined style={{ color: '#faad14' }} />
              <div>
                <Text strong>AI Behaviour Learning</Text>
                <br />
                <Text type="secondary" style={{ fontSize: 12 }}>
                  The AI system continuously learns from your submission patterns, corrections, and
                  preferences to provide increasingly accurate auto-fill suggestions and pre-checks
                  over time.
                </Text>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>,

    // Step 6: Review & Sign
    <div key="step6">
      <Title level={4}>Review & Digital Signature</Title>
      <Card size="small" style={{ marginBottom: 16 }}>
        <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
          <Descriptions.Item label="CO Type">{coTypeLabel}</Descriptions.Item>
          <Descriptions.Item label="Application Type">
            <Tag color={formData.appType === 'full' ? 'blue' : 'cyan'}>
              {formData.appType === 'full' ? 'Full' : 'Partial'}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Exporter">{formData.exporterName}</Descriptions.Item>
          <Descriptions.Item label="Exporter Address">{formData.exporterAddr}</Descriptions.Item>
          {formData.manufacturerName && (
            <Descriptions.Item label="Manufacturer">{formData.manufacturerName}</Descriptions.Item>
          )}
          {formData.manufacturerAddr && (
            <Descriptions.Item label="Manufacturer Address">{formData.manufacturerAddr}</Descriptions.Item>
          )}
          <Descriptions.Item label="Goods">{formData.goodsDesc}</Descriptions.Item>
          <Descriptions.Item label="HS Code">{formData.hsCode} — {hsDesc}</Descriptions.Item>
          <Descriptions.Item label="Quantity">{formData.quantity?.toLocaleString()} {formData.unit}</Descriptions.Item>
          <Descriptions.Item label="FOB Value">{formData.currency} {formData.fobValue?.toLocaleString()}</Descriptions.Item>
          <Descriptions.Item label="Consignee">{formData.consigneeName}</Descriptions.Item>
          <Descriptions.Item label="Destination">{destName}</Descriptions.Item>
          <Descriptions.Item label="Port of Discharge">{formData.portDischarge}</Descriptions.Item>
          <Descriptions.Item label="Invoice">{formData.invoiceNo} ({formData.invoiceDate ? formData.invoiceDate.format('YYYY-MM-DD') : '—'})</Descriptions.Item>
          {formData.isETAS && (
            <Descriptions.Item label="ETAS">
              <Tag color="purple" icon={<ThunderboltOutlined />}>ETAS — {user?.name}</Tag>
            </Descriptions.Item>
          )}
        </Descriptions>
      </Card>

      <Card size="small" style={{ marginBottom: 16 }}>
        <Title level={5}>Delivery Method</Title>
        <Radio.Group
          value={formData.deliveryMethod}
          onChange={e => update({ deliveryMethod: e.target.value })}
        >
          <Space direction="vertical">
            <Radio value="electronic">Electronic Certificate (recommended)</Radio>
            <Radio value="paper">Paper Certificate (physical collection / courier)</Radio>
          </Space>
        </Radio.Group>
      </Card>

      <Card size="small">
        <Checkbox
          checked={formData.digitalSign}
          onChange={e => update({ digitalSign: e.target.checked })}
        >
          <Text strong>I confirm the information above is accurate and I authorise digital signing of this application.</Text>
        </Checkbox>
        {!formData.digitalSign && (
          <Alert
            type="warning"
            message="You must confirm and digitally sign before proceeding."
            showIcon
            style={{ marginTop: 12 }}
          />
        )}
      </Card>
    </div>,

    // Step 7: Payment & Submit
    <div key="step7">
      <Title level={4}><DollarOutlined /> Payment & Submit</Title>
      <Card size="small" style={{ marginBottom: 16 }}>
        <Descriptions bordered column={1} size="small">
          <Descriptions.Item label="Certificate Type">{coTypeLabel}</Descriptions.Item>
          <Descriptions.Item label="Fee Amount">
            <Text strong style={{ fontSize: 18, color: '#1a3c6e' }}>
              HKD {(formData.coType === 'CEPA' || formData.coType === 'FORM_AHK') ? '175.00' : '125.00'}
            </Text>
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Form layout="vertical">
        <Form.Item label="Payment Method" required>
          <Radio.Group
            value={formData.paymentMethod}
            onChange={e => update({ paymentMethod: e.target.value })}
          >
            <Space direction="vertical">
              {paymentMethods.map(m => (
                <Radio key={m} value={m}>{m}</Radio>
              ))}
            </Space>
          </Radio.Group>
        </Form.Item>
      </Form>

      <div style={{ textAlign: 'center', marginTop: 24 }}>
        <Button
          type="primary"
          size="large"
          icon={<SendOutlined />}
          disabled={!formData.paymentMethod}
          onClick={handleSubmit}
          style={{ minWidth: 200 }}
        >
          Submit Application
        </Button>
      </div>
    </div>,
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={3} style={{ margin: 0 }}>
          <SafetyCertificateOutlined style={{ marginRight: 8 }} />
          New HKCO Application
        </Title>
        <Button onClick={() => navigate('/hkco')}>Cancel</Button>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <Steps
          current={current}
          size="small"
          items={STEP_TITLES.map((t, i) => ({ title: t }))}
          responsive={false}
          style={{ marginBottom: 0 }}
        />
      </Card>

      <Card style={{ minHeight: 400 }}>
        {stepContent[current]}
      </Card>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
        <Button disabled={current === 0} onClick={prev} icon={<ArrowLeftOutlined />}>
          Previous
        </Button>
        <Space>
          <Text type="secondary">Step {current + 1} of {STEP_TITLES.length}</Text>
          {current < STEP_TITLES.length - 1 && (
            <Button type="primary" onClick={next} disabled={!canNext()}>
              Next <ArrowRightOutlined />
            </Button>
          )}
        </Space>
      </div>
    </div>
  );
}
