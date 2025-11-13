import React, { useState } from 'react';
import { Button, Card, Form, Input } from 'antd';
import CountryField from './CounteryField'; // ✅ make sure filename is correct

const App = () => {
  const [mobile, setMobile] = useState('');
  const [form] = Form.useForm();

  const getValue = (values) => {
    const fullNumber = `${values.countryCode}${values.mobile}`;
    // console.log(' Full Mobile Number:', fullNumber);

    const payload = {
      mobile: fullNumber,
    };

    setMobile(JSON.stringify(payload, null, 2));
  };


  return (
    <div className="bg-gray-300 flex h-screen justify-center items-center">
      <Card className="w-[400px] shadow-lg">
        <Form
          form={form}
          layout="vertical"
          onFinish={getValue}
          initialValues={{ countryCode: '+91' }}
        >
          <Form.Item label="Mobile Number" required>
            <Input.Group compact>
              <Form.Item
                name="countryCode"
                noStyle
                rules={[{ required: true, message: 'Select country code' }]}
              >
                <CountryField />
              </Form.Item>

              <Form.Item
                name="mobile"
                noStyle
                rules={[
                  { required: true, message: 'Enter mobile number' },
                  { pattern: /^[0-9]{5,15}$/, message: 'Invalid mobile number' },
                ]}
              >
                <Input
                  placeholder="1234567890"
                  style={{ width: 'calc(100% - 100px)' }}
                  size="large"
                />
              </Form.Item>
            </Input.Group>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" size="large">
              Submit
            </Button>
          </Form.Item>

          {mobile && (
            <Form.Item>
              <div className="bg-white p-3 rounded border text-sm">
                <strong>Output:</strong>
                <pre>{mobile}</pre>
              </div>
            </Form.Item>
          )}
        </Form>
      </Card>
    </div>
  );
};

export default App;
