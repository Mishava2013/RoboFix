import React from 'react';

export function SupportRequestForm({ values, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <label>
        Category
        <select value={values.category} onChange={(e) => onChange('category', e.target.value)}>
          <option value="bug">Bug</option>
          <option value="billing">Billing</option>
          <option value="order">Order</option>
          <option value="account">Account</option>
          <option value="other">Other</option>
        </select>
      </label>
      <label>
        Subject
        <input value={values.subject} onChange={(e) => onChange('subject', e.target.value)} />
      </label>
      <label>
        Message
        <textarea value={values.message} onChange={(e) => onChange('message', e.target.value)} />
      </label>
      <button type="submit">Submit support request</button>
    </form>
  );
}
