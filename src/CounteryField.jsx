import React from 'react';
import { Select } from 'antd';

const countryCodes = [
  { code: '+91', country: 'India' },
  { code: '+1', country: 'USA' },
  { code: '+44', country: 'UK' },
  { code: '+61', country: 'Australia' },
  { code: '+81', country: 'Japan' },
  { code: '+86', country: 'China' },
  { code: '+49', country: 'Germany' },
  { code: '+33', country: 'France' },
  { code: '+971', country: 'UAE' },
];

const CountryField = () => {
  return (
    <Select
      showSearch
      size="large"
      style={{ width: 100 }}
      placeholder="+Code"
      filterOption={(input, option) =>
        option?.label?.toLowerCase().includes(input.toLowerCase())
      }
      options={countryCodes.map(({ code, country }) => ({
        label: `${country} (${code})`,
        value: code,
      }))}
    />
  );
};

export default CountryField;
