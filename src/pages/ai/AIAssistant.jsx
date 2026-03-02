import React, { useState, useRef, useEffect } from 'react';
import {
  Tabs, Input, Button, Upload, Table, Tag, Space, Switch, Card, Progress,
  Typography, Alert, List, Spin, message,
} from 'antd';
import {
  SendOutlined, RobotOutlined, UserOutlined, InboxOutlined,
  CheckCircleOutlined, WarningOutlined, CloseCircleOutlined,
  FileSearchOutlined, SafetyCertificateOutlined, ThunderboltOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Dragger } = Upload;

const INITIAL_MESSAGES = [
  { role: 'ai', content: 'Hello! I\'m the TCH AI Assistant. I can help you with TDEC declarations, HKCO applications, HS code lookups, and more. How can I help you today?' },
  { role: 'user', content: '幫我 copy 上年三月去沙特的 CEPA CO' },
  { role: 'ai', content: 'I found your CEPA CO application from March 2025 to Saudi Arabia. Here\'s a summary:\n\n- Certificate: CEPA-2025-00234\n- Consignee: Riyadh General Trading\n- Goods: LED Light Bulbs\n- Value: HKD 280,000\n\nI\'ve pre-filled a new CEPA application with the same details. Would you like to review and update the quantities/values before submitting?' },
  { role: 'user', content: 'What HS code should I use for Bluetooth speakers?' },
  { role: 'ai', content: 'For Bluetooth speakers, the recommended HS code is:\n\n**8518.22** - Multiple loudspeakers, mounted in the same enclosure\n\nThis covers wireless/Bluetooth speakers. If they\'re single speakers, use 8518.21. Need me to auto-fill this into your current form?' },
];

const AI_RESPONSES = [
  'I\'ve looked into that for you. Based on your recent submissions, I can suggest the most appropriate configuration. Would you like me to proceed?',
  'Great question! Let me check our records. I found relevant information from your previous applications that might help.',
  'I can help with that. Based on the HS code classification rules, here\'s my recommendation. Please verify the details before submitting.',
  'I\'ve analyzed your request. Here\'s a summary of what I found in the system. Let me know if you need any changes.',
  'Sure! I\'ve pulled up the relevant data. Would you like me to pre-fill the form with these details?',
];

const OCR_FIELDS = [
  { key: '1', field: 'Invoice Number', value: 'INV-2026-0456', confidence: 98 },
  { key: '2', field: 'Invoice Date', value: '2026-02-15', confidence: 97 },
  { key: '3', field: 'Consignor', value: 'Shanghai Electronics Co.', confidence: 95 },
  { key: '4', field: 'Consignee', value: 'Acme Trading Ltd', confidence: 96 },
  { key: '5', field: 'Goods Description', value: 'Electronic Components - Semiconductors', confidence: 92 },
  { key: '6', field: 'HS Code', value: '8542.31', confidence: 89 },
  { key: '7', field: 'Quantity', value: '5,000 PCS', confidence: 94 },
  { key: '8', field: 'Total Value', value: 'HKD 125,000.00', confidence: 91 },
];

const PRECHECK_RESULTS = [
  { id: 1, type: 'error', message: 'HS Code 6204.43 does not match goods description \'Garments - Silk Dresses\'. Expected: 6206.xx for silk garments' },
  { id: 2, type: 'warning', message: 'Declared value HKD 320,000 appears high for 800 PCS. Historical average: HKD 180 per unit' },
  { id: 3, type: 'success', message: 'Consignor/Consignee information complete' },
  { id: 4, type: 'success', message: 'Port of loading/discharge valid' },
  { id: 5, type: 'success', message: 'Required fields all present' },
  { id: 6, type: 'warning', message: 'Vessel name \'MSC OSCAR\' - please verify voyage schedule for the declared port' },
  { id: 7, type: 'success', message: 'Country of origin code valid (HK)' },
];

function ChatTab() {
  const { user } = useAuth();
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = () => {
    const text = inputValue.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
      setMessages((prev) => [...prev, { role: 'ai', content: response }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-container" style={{ display: 'flex', flexDirection: 'column', height: 520 }}>
      <div className="chat-messages" style={{ flex: 1, overflowY: 'auto', padding: '16px 0' }}>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chat-bubble ${msg.role}`}
            style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: 12,
              padding: '0 16px',
            }}
          >
            <div
              style={{
                maxWidth: '70%',
                padding: '10px 16px',
                borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                background: msg.role === 'user' ? '#1677ff' : '#f5f5f5',
                color: msg.role === 'user' ? '#fff' : 'rgba(0,0,0,0.88)',
              }}
            >
              <div style={{ marginBottom: 4 }}>
                {msg.role === 'ai' ? (
                  <RobotOutlined style={{ marginRight: 6, color: msg.role === 'user' ? '#fff' : '#1677ff' }} />
                ) : (
                  <UserOutlined style={{ marginRight: 6 }} />
                )}
                <Text strong style={{ color: msg.role === 'user' ? '#fff' : undefined, fontSize: 12 }}>
                  {msg.role === 'ai' ? 'AI Assistant' : user?.name || 'You'}
                </Text>
              </div>
              <div style={{ whiteSpace: 'pre-wrap', color: msg.role === 'user' ? '#fff' : undefined }}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <div style={{ background: '#f5f5f5', padding: '10px 16px', borderRadius: '16px 16px 16px 4px', display: 'inline-block' }}>
              <RobotOutlined style={{ marginRight: 6, color: '#1677ff' }} />
              <Spin size="small" /> <Text type="secondary" style={{ marginLeft: 6 }}>Thinking...</Text>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area" style={{ padding: '12px 16px', borderTop: '1px solid #f0f0f0' }}>
        <Space.Compact style={{ width: '100%' }}>
          <TextArea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message... (Shift+Enter for new line)"
            autoSize={{ minRows: 1, maxRows: 4 }}
            style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={sendMessage}
            disabled={!inputValue.trim() || isTyping}
            style={{ height: 'auto' }}
          >
            Send
          </Button>
        </Space.Compact>
      </div>
    </div>
  );
}

function OCRTab() {
  const [uploaded, setUploaded] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleUpload = () => {
    setUploaded(true);
    setProcessing(true);
    setShowResults(false);

    setTimeout(() => {
      setProcessing(false);
      setShowResults(true);
    }, 2000);
  };

  const ocrColumns = [
    { title: 'Field Name', dataIndex: 'field', width: 180 },
    { title: 'Extracted Value', dataIndex: 'value' },
    {
      title: 'Confidence %', dataIndex: 'confidence', width: 140, align: 'center',
      render: (v) => (
        <Progress
          percent={v}
          size="small"
          status={v >= 95 ? 'success' : v >= 85 ? 'normal' : 'exception'}
          style={{ width: 100 }}
        />
      ),
    },
  ];

  return (
    <div className="ocr-demo-area">
      <Dragger
        name="file"
        multiple={false}
        showUploadList={false}
        beforeUpload={() => {
          handleUpload();
          return false;
        }}
        style={{ marginBottom: 24 }}
      >
        <p className="ant-upload-drag-icon"><InboxOutlined /></p>
        <p className="ant-upload-text">Click or drag document to upload</p>
        <p className="ant-upload-hint">
          Supports: Invoice, Packing List, Bill of Lading, Waybill
        </p>
      </Dragger>

      {processing && (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <Spin size="large" />
          <div style={{ marginTop: 16 }}>
            <Text>Processing document with AI OCR...</Text>
          </div>
        </div>
      )}

      {showResults && (
        <>
          <Alert
            message="Document processed successfully"
            description="Extracted 8 fields from the uploaded document."
            type="success"
            showIcon
            style={{ marginBottom: 16 }}
          />

          <Table
            rowKey="key"
            columns={ocrColumns}
            dataSource={OCR_FIELDS}
            pagination={false}
            size="small"
          />

          <div style={{ marginTop: 16, textAlign: 'right' }}>
            <Button
              type="primary"
              icon={<CheckCircleOutlined />}
              onClick={() => message.success('Extracted data applied to the form successfully')}
            >
              Apply to Form
            </Button>
          </div>
        </>
      )}

      <div style={{ marginTop: 24, padding: '12px 16px', background: '#f5f5f5', borderRadius: 6 }}>
        <Text type="secondary">
          Supported document types: Invoice, Packing List, Bill of Lading, Waybill
        </Text>
      </div>
    </div>
  );
}

function PreCheckTab() {
  const [running, setRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [companyLearning, setCompanyLearning] = useState(true);

  const runPrecheck = () => {
    setRunning(true);
    setShowResults(false);

    setTimeout(() => {
      setRunning(false);
      setShowResults(true);
    }, 1500);
  };

  const errors = PRECHECK_RESULTS.filter((r) => r.type === 'error');
  const warnings = PRECHECK_RESULTS.filter((r) => r.type === 'warning');
  const passed = PRECHECK_RESULTS.filter((r) => r.type === 'success');

  const getIcon = (type) => {
    if (type === 'error') return <CloseCircleOutlined style={{ color: '#ff4d4f', fontSize: 18 }} />;
    if (type === 'warning') return <WarningOutlined style={{ color: '#fa8c16', fontSize: 18 }} />;
    return <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 18 }} />;
  };

  const getClassName = (type) => `pre-check-result ${type}`;

  return (
    <div>
      <Space direction="vertical" style={{ width: '100%' }} size={16}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Title level={5} style={{ margin: 0 }}>AI Pre-check</Title>
              <Text type="secondary">
                Validate your declaration against HS code rules, historical data, and compliance requirements
              </Text>
            </div>
            <Button
              type="primary"
              icon={<ThunderboltOutlined />}
              onClick={runPrecheck}
              loading={running}
              size="large"
            >
              Run Pre-check
            </Button>
          </div>
        </Card>

        <Card size="small">
          <Space>
            <Text>Company-specific learning:</Text>
            <Switch checked={companyLearning} onChange={setCompanyLearning} />
            <Text type="secondary" style={{ fontSize: 12, marginLeft: 8 }}>
              Uses your company's historical patterns. No cross-company data sharing.
            </Text>
          </Space>
        </Card>

        {running && (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin size="large" />
            <div style={{ marginTop: 16 }}>
              <Text>Running AI pre-check analysis...</Text>
            </div>
          </div>
        )}

        {showResults && (
          <>
            <Card>
              <Space size={24}>
                <Tag color="error" style={{ fontSize: 14, padding: '4px 12px' }}>
                  {errors.length} Error{errors.length !== 1 ? 's' : ''}
                </Tag>
                <Tag color="warning" style={{ fontSize: 14, padding: '4px 12px' }}>
                  {warnings.length} Warning{warnings.length !== 1 ? 's' : ''}
                </Tag>
                <Tag color="success" style={{ fontSize: 14, padding: '4px 12px' }}>
                  {passed.length} Passed
                </Tag>
              </Space>
            </Card>

            <List
              dataSource={PRECHECK_RESULTS}
              renderItem={(item) => (
                <div
                  className={getClassName(item.type)}
                  style={{
                    padding: '12px 16px',
                    marginBottom: 8,
                    borderRadius: 6,
                    border: `1px solid ${item.type === 'error' ? '#ffccc7' : item.type === 'warning' ? '#ffe7ba' : '#d9f7be'}`,
                    background: item.type === 'error' ? '#fff2f0' : item.type === 'warning' ? '#fffbe6' : '#f6ffed',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                  }}
                >
                  {getIcon(item.type)}
                  <Text>{item.message}</Text>
                </div>
              )}
            />
          </>
        )}

        <Alert
          message="Full AI Auditability"
          description="All AI-assisted actions are logged in the audit trail with full traceability. AI suggestions require human confirmation before submission."
          type="info"
          showIcon
          icon={<SafetyCertificateOutlined />}
        />
      </Space>
    </div>
  );
}

export default function AIAssistant() {
  const tabItems = [
    {
      key: 'chat',
      label: (
        <span><RobotOutlined /> Chat Assistant</span>
      ),
      children: <ChatTab />,
    },
    {
      key: 'ocr',
      label: (
        <span><FileSearchOutlined /> OCR Demo</span>
      ),
      children: <OCRTab />,
    },
    {
      key: 'precheck',
      label: (
        <span><ThunderboltOutlined /> Pre-check</span>
      ),
      children: <PreCheckTab />,
    },
  ];

  return (
    <div>
      <Title level={4}>AI Assistant</Title>
      <Tabs items={tabItems} defaultActiveKey="chat" />
    </div>
  );
}
