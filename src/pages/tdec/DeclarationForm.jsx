import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Steps, Button, Card, Form, Radio, Input, Select, InputNumber, Switch, Row, Col,
  Descriptions, Checkbox, Space, Upload, Alert, Result, Typography, Divider, message,
} from 'antd';
import {
  InboxOutlined, CheckCircleOutlined, WarningOutlined, CloseCircleOutlined,
  RobotOutlined, ThunderboltOutlined, EditOutlined, FileTextOutlined,
  DollarOutlined, SafetyCertificateOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useAuth } from '../../contexts/AuthContext';
import {
  tdecDeclarations,
  TDEC_FORM_TYPES,
  hsCodes,
  countries,
  paymentMethods,
  currencies,
  quantityUnits,
  companies,
} from '../../data/mockData';

const { Dragger } = Upload;
const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const STEP_ICONS = [
  <FileTextOutlined />,
  <EditOutlined />,
  <RobotOutlined />,
  <SafetyCertificateOutlined />,
  <DollarOutlined />,
];

const STEP_TITLES = [
  'Form Type',
  'Declaration Details',
  'AI Assistance',
  'Review & Sign',
  'Payment & Submit',
];

export default function DeclarationForm() {
  const navigate = useNavigate();
  const { user, hasPermission } = useAuth();
  const [form] = Form.useForm();

  const [current, setCurrent] = useState(0);
  const [formType, setFormType] = useState(null);
  const [isETAS, setIsETAS] = useState(false);
  const [etasCompanyId, setEtasCompanyId] = useState(null);
  const [signed, setSigned] = useState(false);
  const [signedAt, setSignedAt] = useState(null);
  const [payMethod, setPayMethod] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [newId, setNewId] = useState(null);

  const [aiCheckRan, setAiCheckRan] = useState(false);
  const [aiCheckResults, setAiCheckResults] = useState(null);
  const [ocrUploaded, setOcrUploaded] = useState(false);

  const canETAS = hasPermission('tdec', 'etas');

  const next = async () => {
    if (current === 0 && !formType) {
      message.warning('Please select a form type');
      return;
    }
    if (current === 1) {
      try {
        await form.validateFields();
      } catch {
        return;
      }
    }
    if (current === 3 && !signed) {
      message.warning('Please sign the declaration before proceeding');
      return;
    }
    setCurrent((c) => c + 1);
  };

  const prev = () => setCurrent((c) => c - 1);

  const handleSign = () => {
    setSigned(true);
    setSignedAt(dayjs().format('YYYY-MM-DD HH:mm:ss'));
    message.success('Declaration digitally signed');
  };

  const runAIPreCheck = () => {
    setAiCheckRan(true);
    setAiCheckResults({
      warnings: ['Quantity unit should be verified against HS code standard unit'],
      errors: [],
      success: ['HS code matches goods description', 'Country of origin is valid', 'Port codes are recognised'],
    });
    message.success('AI pre-check completed');
  };

  const handleAIAutoFill = () => {
    form.setFieldsValue({
      consignor: 'Sample Supplier Co. Ltd',
      goodsDesc: 'Electronic Components',
      hsCode: '8542.31',
      quantity: 1000,
      unit: 'PCS',
    });
    message.success('AI auto-fill applied — please review and adjust');
  };

  const handleSubmit = async () => {
    if (!payMethod) {
      message.warning('Please select a payment method');
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));

    const values = form.getFieldsValue(true);
    const seq = String(tdecDeclarations.length + 1).padStart(5, '0');
    const id = `TDEC-2026-${seq}`;
    const selectedCompany = isETAS && etasCompanyId
      ? companies.find((c) => c.id === etasCompanyId)
      : null;

    const newDecl = {
      id,
      formType,
      status: 'submitted',
      companyId: isETAS ? etasCompanyId : user.companyId,
      companyName: selectedCompany ? selectedCompany.name : user.company,
      consignor: values.consignor || '',
      consignee: values.consignee || '',
      goodsDesc: values.goodsDesc || '',
      hsCode: values.hsCode || '',
      quantity: values.quantity || 0,
      unit: values.unit || 'PCS',
      value: values.value || 0,
      currency: values.currency || 'HKD',
      countryOrigin: values.countryOrigin || '',
      portLoading: values.portLoading || '',
      portDischarge: values.portDischarge || '',
      vesselName: values.vesselName || '',
      voyageNo: values.voyageNo || '',
      blNo: values.blNo || '',
      createdBy: user.id,
      createdByName: user.name,
      createdAt: dayjs().toISOString(),
      submittedAt: dayjs().toISOString(),
      tswRef: `TSW-${formType?.startsWith('F1') ? 'IMP' : 'EXP'}-2026-${seq}`,
      tswResponseAt: null,
      paymentMethod: payMethod,
      paymentAmount: 34,
      isETAS,
      branch: user.branch,
      ...(isETAS ? { etasStaffId: user.id, etasStaffName: user.name } : {}),
    };

    tdecDeclarations.push(newDecl);
    setNewId(id);
    setSubmitted(true);
    setSubmitting(false);
    message.success(`Declaration ${id} submitted successfully`);
  };

  const formValues = form.getFieldsValue(true);

  const renderStep0 = () => (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <Title level={4}>Select Declaration Form Type</Title>
      <Radio.Group
        value={formType}
        onChange={(e) => setFormType(e.target.value)}
        style={{ width: '100%' }}
      >
        <Row gutter={[16, 16]}>
          {TDEC_FORM_TYPES.map((ft) => (
            <Col xs={24} sm={12} key={ft.value}>
              <Card
                hoverable
                style={{
                  borderColor: formType === ft.value ? '#1677ff' : undefined,
                  background: formType === ft.value ? '#e6f4ff' : undefined,
                }}
              >
                <Radio value={ft.value} style={{ width: '100%' }}>
                  <Text strong>{ft.value}</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    {ft.label.split(' - ')[1] || ft.label}
                  </Text>
                </Radio>
              </Card>
            </Col>
          ))}
        </Row>
      </Radio.Group>
    </div>
  );

  const renderStep1 = () => (
    <Form form={form} layout="vertical" style={{ maxWidth: 900, margin: '0 auto' }}>
      {canETAS && (
        <Card size="small" style={{ marginBottom: 16, background: '#f0f5ff' }}>
          <Row gutter={16} align="middle">
            <Col>
              <Form.Item label="ETAS Mode" style={{ marginBottom: 0 }}>
                <Switch
                  checked={isETAS}
                  onChange={setIsETAS}
                  checkedChildren="ETAS"
                  unCheckedChildren="Self"
                />
              </Form.Item>
            </Col>
            {isETAS && (
              <Col flex="auto">
                <Form.Item label="Company (on behalf of)" style={{ marginBottom: 0 }}>
                  <Select
                    placeholder="Select company"
                    value={etasCompanyId}
                    onChange={setEtasCompanyId}
                    options={companies.map((c) => ({ value: c.id, label: c.name }))}
                    showSearch
                    optionFilterProp="label"
                    style={{ width: 300 }}
                  />
                </Form.Item>
              </Col>
            )}
          </Row>
        </Card>
      )}

      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Form.Item name="consignor" label="Consignor" rules={[{ required: true }]}>
            <Input placeholder="Consignor name" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12}>
          <Form.Item name="consignee" label="Consignee" rules={[{ required: true }]}>
            <Input placeholder="Consignee name" />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item name="goodsDesc" label="Goods Description" rules={[{ required: true }]}>
        <TextArea rows={3} placeholder="Describe the goods" />
      </Form.Item>

      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item name="hsCode" label="HS Code" rules={[{ required: true }]}>
            <Select
              showSearch
              placeholder="Search HS code"
              optionFilterProp="label"
              options={hsCodes.map((h) => ({
                value: h.code,
                label: `${h.code} — ${h.description}`,
              }))}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={5}>
          <Form.Item name="quantity" label="Quantity" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} placeholder="Qty" />
          </Form.Item>
        </Col>
        <Col xs={24} md={3}>
          <Form.Item name="unit" label="Unit" rules={[{ required: true }]}>
            <Select
              options={quantityUnits.map((u) => ({ value: u, label: u }))}
              placeholder="Unit"
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={5}>
          <Form.Item name="value" label="Value" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} placeholder="Value" />
          </Form.Item>
        </Col>
        <Col xs={24} md={3}>
          <Form.Item name="currency" label="Currency" initialValue="HKD">
            <Select options={currencies.map((c) => ({ value: c, label: c }))} />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item name="countryOrigin" label="Country of Origin" rules={[{ required: true }]}>
            <Select
              showSearch
              optionFilterProp="label"
              placeholder="Select country"
              options={countries.map((c) => ({ value: c.code, label: `${c.code} — ${c.name}` }))}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item name="portLoading" label="Port of Loading">
            <Input placeholder="e.g. Shanghai" />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item name="portDischarge" label="Port of Discharge">
            <Input placeholder="e.g. Hong Kong" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item name="vesselName" label="Vessel Name">
            <Input placeholder="Vessel name" />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item name="voyageNo" label="Voyage No.">
            <Input placeholder="Voyage number" />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item name="blNo" label="B/L No.">
            <Input placeholder="Bill of Lading number" />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );

  const renderStep2 = () => (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <Title level={4}>AI-Powered Assistance</Title>

      <Card title="OCR Document Upload" style={{ marginBottom: 16 }}>
        <Dragger
          accept=".pdf,.jpg,.jpeg,.png"
          maxCount={1}
          beforeUpload={() => {
            setOcrUploaded(true);
            message.success('Document scanned — data extracted');
            return false;
          }}
          showUploadList={ocrUploaded}
        >
          <p className="ant-upload-drag-icon"><InboxOutlined /></p>
          <p className="ant-upload-text">Click or drag invoice / packing list to upload</p>
          <p className="ant-upload-hint">AI OCR will extract data automatically</p>
        </Dragger>
      </Card>

      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Card>
            <Space direction="vertical" style={{ width: '100%' }} align="center">
              <ThunderboltOutlined style={{ fontSize: 32, color: '#1677ff' }} />
              <Title level={5} style={{ margin: 0 }}>AI Pre-Check</Title>
              <Paragraph type="secondary" style={{ textAlign: 'center' }}>
                Validate declaration data against TSW rules before submission
              </Paragraph>
              <Button type="primary" onClick={runAIPreCheck} disabled={aiCheckRan}>
                {aiCheckRan ? 'Check Complete' : 'Run Pre-Check'}
              </Button>
            </Space>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card>
            <Space direction="vertical" style={{ width: '100%' }} align="center">
              <RobotOutlined style={{ fontSize: 32, color: '#722ed1' }} />
              <Title level={5} style={{ margin: 0 }}>AI Auto-Fill</Title>
              <Paragraph type="secondary" style={{ textAlign: 'center' }}>
                Let AI suggest values based on uploaded documents and history
              </Paragraph>
              <Button onClick={handleAIAutoFill}>Auto-Fill Suggestions</Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {aiCheckResults && (
        <div style={{ marginTop: 16 }}>
          {aiCheckResults.errors.length > 0 && (
            <Alert
              type="error"
              showIcon
              icon={<CloseCircleOutlined />}
              message="Errors Found"
              description={
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {aiCheckResults.errors.map((e, i) => <li key={i}>{e}</li>)}
                </ul>
              }
              style={{ marginBottom: 8 }}
            />
          )}
          {aiCheckResults.warnings.length > 0 && (
            <Alert
              type="warning"
              showIcon
              icon={<WarningOutlined />}
              message="Warnings"
              description={
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {aiCheckResults.warnings.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              }
              style={{ marginBottom: 8 }}
            />
          )}
          {aiCheckResults.success.length > 0 && (
            <Alert
              type="success"
              showIcon
              icon={<CheckCircleOutlined />}
              message="Passed Checks"
              description={
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {aiCheckResults.success.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              }
            />
          )}
        </div>
      )}
    </div>
  );

  const renderStep3 = () => {
    const v = form.getFieldsValue(true);
    const ftLabel = TDEC_FORM_TYPES.find((f) => f.value === formType)?.label || formType;
    const hsLabel = hsCodes.find((h) => h.code === v.hsCode)?.description || '';
    const originLabel = countries.find((c) => c.code === v.countryOrigin)?.name || v.countryOrigin;

    return (
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <Title level={4}>Review Declaration</Title>
        <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small">
          <Descriptions.Item label="Form Type">{ftLabel}</Descriptions.Item>
          <Descriptions.Item label="ETAS">{isETAS ? 'Yes' : 'No'}</Descriptions.Item>
          <Descriptions.Item label="Consignor">{v.consignor}</Descriptions.Item>
          <Descriptions.Item label="Consignee">{v.consignee}</Descriptions.Item>
          <Descriptions.Item label="Goods Description" span={2}>{v.goodsDesc}</Descriptions.Item>
          <Descriptions.Item label="HS Code">{v.hsCode} {hsLabel && `— ${hsLabel}`}</Descriptions.Item>
          <Descriptions.Item label="Quantity">{v.quantity} {v.unit}</Descriptions.Item>
          <Descriptions.Item label="Value">{v.currency} {v.value?.toLocaleString()}</Descriptions.Item>
          <Descriptions.Item label="Country of Origin">{originLabel}</Descriptions.Item>
          <Descriptions.Item label="Port of Loading">{v.portLoading || '—'}</Descriptions.Item>
          <Descriptions.Item label="Port of Discharge">{v.portDischarge || '—'}</Descriptions.Item>
          <Descriptions.Item label="Vessel">{v.vesselName || '—'}</Descriptions.Item>
          <Descriptions.Item label="Voyage No.">{v.voyageNo || '—'}</Descriptions.Item>
          <Descriptions.Item label="B/L No.">{v.blNo || '—'}</Descriptions.Item>
        </Descriptions>

        <Divider />

        <Card size="small">
          <Checkbox checked={signed} onChange={() => (signed ? null : handleSign())}>
            I confirm that the information provided is true and correct.
            I digitally sign this declaration.
          </Checkbox>
          {signedAt && (
            <Text type="secondary" style={{ display: 'block', marginTop: 8 }}>
              Signed at: {signedAt} by {user?.name}
            </Text>
          )}
        </Card>
      </div>
    );
  };

  const renderStep4 = () => {
    if (submitted) {
      return (
        <Result
          status="success"
          title="Declaration Submitted Successfully"
          subTitle={`Reference: ${newId}`}
          extra={[
            <Button type="primary" key="view" onClick={() => navigate(`/tdec/${newId}`)}>
              View Declaration
            </Button>,
            <Button key="list" onClick={() => navigate('/tdec')}>
              Back to List
            </Button>,
          ]}
        />
      );
    }

    return (
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <Title level={4}>Payment & Submit</Title>

        <Descriptions bordered column={1} size="small" style={{ marginBottom: 16 }}>
          <Descriptions.Item label="Fee Amount">HKD 34.00</Descriptions.Item>
          <Descriptions.Item label="Form Type">
            {TDEC_FORM_TYPES.find((f) => f.value === formType)?.label}
          </Descriptions.Item>
        </Descriptions>

        <Form.Item label="Payment Method" required>
          <Select
            placeholder="Select payment method"
            value={payMethod}
            onChange={setPayMethod}
            options={paymentMethods.map((m) => ({ value: m, label: m }))}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Button
          type="primary"
          size="large"
          block
          loading={submitting}
          onClick={handleSubmit}
        >
          Submit Declaration to TSW
        </Button>
      </div>
    );
  };

  const stepRenderers = [renderStep0, renderStep1, renderStep2, renderStep3, renderStep4];

  return (
    <div>
      <Card>
        <Steps
          current={current}
          items={STEP_TITLES.map((title, i) => ({ title, icon: STEP_ICONS[i] }))}
          style={{ marginBottom: 32 }}
        />

        <div style={{ minHeight: 400, padding: '16px 0' }}>
          {stepRenderers[current]()}
        </div>

        {!submitted && (
          <>
            <Divider />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button disabled={current === 0} onClick={prev}>Previous</Button>
              {current < 4 ? (
                <Button type="primary" onClick={next}>Next</Button>
              ) : null}
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
