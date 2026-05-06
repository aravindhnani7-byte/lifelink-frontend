import { useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { bloodGroups, emergencyRequests } from '../data/mockData';
import { formatDateTime } from '../utils/formatters';
import styles from './EmergencyPage.module.css';

const EmergencyPage = () => {
  const [requests, setRequests] = useState(() => emergencyRequests);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    requesterName: '',
    bloodGroup: 'O+',
    units: 1,
    priority: 'Critical',
    hospitalName: '',
    reason: '',
  });

  const sortedRequests = useMemo(() => {
    const copy = [...requests];
    copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return copy;
  }, [requests]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextRequest = {
      id: `request-${Date.now()}`,
      requesterName: form.requesterName.trim() || 'Anonymous requester',
      bloodGroup: form.bloodGroup,
      units: Number(form.units) || 1,
      priority: form.priority,
      hospitalName: form.hospitalName.trim(),
      reason: form.reason.trim(),
      status: 'Open',
      isFlagged: false,
      createdAt: new Date().toISOString(),
      distanceKm: 0,
      location: { lat: 0, lng: 0 },
    };

    setRequests((current) => [nextRequest, ...current]);
    setMessage('Emergency request added (demo-only; stored in local state).');
    setForm((current) => ({
      ...current,
      requesterName: '',
      hospitalName: '',
      reason: '',
      units: 1,
    }));
  };

  return (
    <section className="section container">
      <SectionHeader
        eyebrow="Emergency"
        title="Post an urgent blood request"
        description="This is a simplified demo: submitting the form adds a new request to the list below."
      />

      <div className={styles.layout}>
        <form className={`${styles.form} surface`} onSubmit={handleSubmit}>
          <div className="formGrid">
            <label className="label">
              Requester name
              <input
                className="input"
                value={form.requesterName}
                onChange={(event) => setForm((current) => ({ ...current, requesterName: event.target.value }))}
                placeholder="e.g., CityCare Hospital Desk"
              />
            </label>
            <label className="label">
              Blood group needed
              <select
                className="select"
                value={form.bloodGroup}
                onChange={(event) => setForm((current) => ({ ...current, bloodGroup: event.target.value }))}
              >
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </label>
            <label className="label">
              Units required
              <input
                className="input"
                type="number"
                min="1"
                max="6"
                value={form.units}
                onChange={(event) => setForm((current) => ({ ...current, units: event.target.value }))}
              />
            </label>
            <label className="label">
              Priority
              <select
                className="select"
                value={form.priority}
                onChange={(event) => setForm((current) => ({ ...current, priority: event.target.value }))}
              >
                <option value="Critical">Critical</option>
                <option value="Normal">Normal</option>
              </select>
            </label>
            <label className="label">
              Hospital or blood bank
              <input
                className="input"
                value={form.hospitalName}
                onChange={(event) => setForm((current) => ({ ...current, hospitalName: event.target.value }))}
                required
              />
            </label>
          </div>
          <label className="label">
            Clinical reason or request context
            <textarea
              className="textarea"
              value={form.reason}
              onChange={(event) => setForm((current) => ({ ...current, reason: event.target.value }))}
              required
            />
          </label>
          {message ? <p className={styles.message}>{message}</p> : null}
          <button type="submit" className="button">
            Add request
          </button>
        </form>

        <article className="surface" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginTop: 0 }}>Quick checklist</h3>
          <ul>
            <li>Write the hospital/blood bank name clearly.</li>
            <li>Include a short reason (accident, surgery, etc.).</li>
            <li>Use “Critical” only for real urgency.</li>
          </ul>
          <p style={{ marginBottom: 0, color: 'var(--color-text-soft)' }}>
            In a real app, this would notify donors and run verification checks.
          </p>
        </article>
      </div>

      <div className="section">
        <SectionHeader
          eyebrow="Requests"
          title="Recent requests"
          description="Newest first. Demo data is intentionally small and readable."
        />
        <div className="gridAuto">
          {sortedRequests.map((request) => (
            <article key={request.id} className={`${styles.requestCard} card ${request.isFlagged ? styles.flagged : ''}`}>
              <div className={styles.row}>
                <span className={`pill ${request.priority === 'Critical' ? 'statusDanger' : 'statusWarning'}`}>{request.priority}</span>
                <span className="pill">{request.status}</span>
              </div>
              <h3>{request.requesterName}</h3>
              <p>
                <strong>{request.bloodGroup}</strong> · {request.units} unit(s)
              </p>
              <p>{request.reason}</p>
              <small>
                {request.hospitalName} · {formatDateTime(request.createdAt)}
              </small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmergencyPage;
