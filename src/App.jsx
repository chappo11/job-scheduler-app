import { useState } from 'react'

export default function App() {
  const [customers, setCustomers] = useState([])
  const [jobs, setJobs] = useState([])
  const [newCustomer, setNewCustomer] = useState({ name: '', category: '' })
  const [newJob, setNewJob] = useState({ title: '', date: '', customer: '' })

  const addCustomer = () => {
    if (!newCustomer.name) return
    setCustomers([...customers, { ...newCustomer, id: Date.now() }])
    setNewCustomer({ name: '', category: '' })
  }

  const addJob = () => {
    if (!newJob.title || !newJob.customer || !newJob.date) return
    setJobs([...jobs, { ...newJob, id: Date.now() }])
    setNewJob({ title: '', date: '', customer: '' })
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Job Scheduler & Customer Manager</h1>

      <h2>Add Customer</h2>
      <input
        placeholder="Customer Name"
        value={newCustomer.name}
        onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
      />
      <input
        placeholder="Category"
        value={newCustomer.category}
        onChange={(e) => setNewCustomer({ ...newCustomer, category: e.target.value })}
      />
      <button onClick={addCustomer}>Add Customer</button>

      <h3>Customer List</h3>
      <ul>
        {customers.map((c) => (
          <li key={c.id}>{c.name} ({c.category})</li>
        ))}
      </ul>

      <h2>Schedule Job</h2>
      <input
        placeholder="Job Title"
        value={newJob.title}
        onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
      />
      <select
        value={newJob.customer}
        onChange={(e) => setNewJob({ ...newJob, customer: e.target.value })}
      >
        <option value="">Select Customer</option>
        {customers.map((c) => (
          <option key={c.id} value={c.name}>{c.name}</option>
        ))}
      </select>
      <input
        type="date"
        value={newJob.date}
        onChange={(e) => setNewJob({ ...newJob, date: e.target.value })}
      />
      <button onClick={addJob}>Add Job</button>

      <h3>Scheduled Jobs</h3>
      <ul>
        {jobs.map((j) => (
          <li key={j.id}>{j.title} for {j.customer} on {j.date}</li>
        ))}
      </ul>
    </div>
  )
}
