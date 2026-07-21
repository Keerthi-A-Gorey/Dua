import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import medicineService from '../services/medicineService';

function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('');
  const [duration, setDuration] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await medicineService.getMedicines();
      setMedicines(data);
    } catch (err) {
      console.error(err);
      setError('Failed to retrieve medications. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!name || !dosage || !frequency || !duration) {
      setFormError('All fields are required.');
      return;
    }

    setFormLoading(true);
    try {
      const newMedicine = {
        name,
        dosage,
        frequency,
        duration: Number(duration),
      };

      await medicineService.createMedicine(newMedicine);
      
      // Reset form
      setName('');
      setDosage('');
      setFrequency('');
      setDuration('');
      
      // Refresh list
      fetchMedicines();
    } catch (err) {
      console.error(err);
      setFormError('Failed to create medicine. Please try again.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this medication and delete its schedule?')) {
      return;
    }
    
    setDeleteLoading(id);
    try {
      await medicineService.deleteMedicine(id);
      fetchMedicines();
    } catch (err) {
      console.error(err);
      alert('Failed to delete medication. Please try again.');
    } finally {
      setDeleteLoading(null);
    }
  };

  return (
    <div className="app-container fade-in">
      <Sidebar />

      <main className="main-content">
        <header className="page-header">
          <div>
            <h1 className="page-title">Medications</h1>
            <p className="page-subtitle">Add and review your active prescriptions and schedules.</p>
          </div>
        </header>

        {error && (
          <div className="meds-error-banner">
            <span>{error}</span>
            <Button variant="accent" size="sm" onClick={fetchMedicines}>Retry</Button>
          </div>
        )}

        <div className="meds-layout-grid">
          {/* Add Medicine Form Card */}
          <section className="meds-form-container">
            <Card variant="solid" className="meds-form-card">
              <h3 className="form-card-title">Add Medication</h3>
              <p className="form-card-subtitle">Register a new schedule routine.</p>

              {formError && <div className="form-validation-error">{formError}</div>}

              <form onSubmit={handleSubmit} className="meds-creation-form">
                <Input
                  label="Medicine Name"
                  placeholder="e.g. Metformin"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

                <Input
                  label="Dosage"
                  placeholder="e.g. 500mg, 1 tablet"
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  required
                />

                <Input
                  label="Frequency"
                  type="select"
                  placeholder="Choose frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  options={[
                    { value: 'once a day', label: 'Once a day' },
                    { value: 'twice a day', label: 'Twice a day' },
                    { value: 'three times a day', label: 'Three times a day' }
                  ]}
                  required
                />

                <Input
                  label="Duration (Days)"
                  type="number"
                  placeholder="e.g. 30"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  min="1"
                  required
                />

                <Button 
                  type="submit" 
                  variant="primary" 
                  loading={formLoading}
                  className="form-submit-btn"
                >
                  Create Medication Routine
                </Button>
              </form>
            </Card>
          </section>

          {/* Medicines List Card Grid */}
          <section className="meds-list-container">
            <h3 className="section-heading">Active Medications ({medicines.length})</h3>

            {loading ? (
              <div className="meds-skeleton-grid">
                <div className="skeleton-med-card"></div>
                <div className="skeleton-med-card"></div>
                <div className="skeleton-med-card"></div>
              </div>
            ) : medicines.length === 0 ? (
              <div className="meds-empty-state">
                <div className="meds-empty-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/>
                    <path d="m8.5 8.5 7 7"/>
                  </svg>
                </div>
                <h4>No medications configured</h4>
                <p>Add your prescription details using the form on the left to start tracking schedule compliance.</p>
              </div>
            ) : (
              <div className="meds-cards-grid">
                {medicines.map((med) => (
                  <Card key={med._id} variant="solid" className="medicine-info-card">
                    <div className="medicine-card-header">
                      <div className="medicine-avatar">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                          <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
                        </svg>
                      </div>
                      <button 
                        className="delete-med-btn" 
                        disabled={deleteLoading === med._id}
                        onClick={() => handleDelete(med._id)}
                        title="Remove Medicine"
                      >
                        {deleteLoading === med._id ? '...' : '✕'}
                      </button>
                    </div>

                    <h4 className="medicine-name">{med.name}</h4>
                    <div className="medicine-specs">
                      <div className="spec-row">
                        <span className="spec-label">Dosage</span>
                        <span className="spec-value">{med.dosage}</span>
                      </div>
                      <div className="spec-row">
                        <span className="spec-label">Frequency</span>
                        <span className="spec-value">{med.frequency}</span>
                      </div>
                      <div className="spec-row">
                        <span className="spec-label">Duration</span>
                        <span className="spec-value">{med.duration} days</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

// Styles inject for Medicines Page
const styleInject = `
  .meds-error-banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--error-bg);
    color: var(--error);
    padding: 16px 24px;
    border-radius: var(--radius-sm);
    font-weight: 600;
  }

  .meds-layout-grid {
    display: grid;
    grid-template-columns: 1fr 1.8fr;
    gap: 32px;
    align-items: start;
  }

  .meds-form-card {
    border: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
  }

  .form-card-title {
    font-size: 1.3rem;
    color: var(--primary);
    margin-bottom: 4px;
  }

  .form-card-subtitle {
    color: var(--text-muted);
    font-size: 0.88rem;
    margin-bottom: 24px;
  }

  .form-validation-error {
    background-color: var(--error-bg);
    color: var(--error);
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 18px;
  }

  .meds-creation-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .form-submit-btn {
    width: 100%;
    margin-top: 8px;
  }

  .meds-list-container {
    display: flex;
    flex-direction: column;
  }

  .meds-empty-state {
    background-color: var(--white);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 64px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 12px;
    box-shadow: var(--shadow-sm);
  }

  .meds-empty-icon {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background-color: var(--bg);
    color: var(--secondary);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .meds-empty-state h4 {
    font-size: 1.15rem;
    margin-top: 10px;
  }

  .meds-empty-state p {
    color: var(--text-muted);
    font-size: 0.92rem;
    max-width: 380px;
    line-height: 1.5;
  }

  .meds-cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 20px;
  }

  .medicine-info-card {
    border: 1px solid var(--border);
    background-color: var(--white);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .medicine-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .medicine-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: var(--bg);
    color: var(--secondary);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px;
  }

  .delete-med-btn {
    background: transparent;
    border: none;
    color: var(--text-muted);
    font-size: 1.1rem;
    font-weight: 800;
    cursor: pointer;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: var(--transition-fast);
  }

  .delete-med-btn:hover {
    color: var(--error);
    background-color: var(--error-bg);
  }

  .medicine-name {
    font-size: 1.2rem;
    margin-bottom: 16px;
  }

  .medicine-specs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    border-top: 1px solid var(--border);
    padding-top: 12px;
  }

  .spec-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.84rem;
  }

  .spec-label {
    color: var(--text-muted);
    font-weight: 500;
  }

  .spec-value {
    color: var(--primary);
    font-weight: 700;
  }

  /* Skeleton list styling */
  .meds-skeleton-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .skeleton-med-card {
    height: 180px;
    background-color: rgba(255, 255, 255, 0.6);
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    animation: skeleton-pulse 1.5s infinite;
  }

  @media (max-width: 900px) {
    .meds-layout-grid {
      grid-template-columns: 1fr;
    }
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Medicines;