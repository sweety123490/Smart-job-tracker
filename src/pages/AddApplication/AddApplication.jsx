import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdArrowBack, MdSave } from 'react-icons/md';
import useApplications from '../../hooks/useApplications';
import { STATUS_OPTIONS, PLATFORM_OPTIONS, LOCATION_TYPE_OPTIONS } from '../../utils/constants';
import './AddApplication.css';

const schema = yup.object().shape({
  company: yup.string().required('Company name is required'),
  role: yup.string().required('Job role is required'),
  location: yup.string().required('Location is required'),
  locationType: yup.string().required('Location type is required'),
  salary: yup.number().typeError('Salary must be a number').required('Salary is required'),
  platform: yup.string().required('Application platform is required'),
  status: yup.string().required('Application status is required'),
  appliedDate: yup.string().required('Applied date is required'),
  interviewDate: yup.string().nullable(),
  notes: yup.string().max(500, 'Notes must be less than 500 characters'),
});

const AddApplication = ({ isEdit = false }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addApplication, updateApplication, getApplicationById } = useApplications();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      locationType: 'Remote',
      status: 'Applied',
      platform: 'LinkedIn',
      appliedDate: new Date().toISOString().split('T')[0],
    }
  });

  useEffect(() => {
    if (isEdit && id) {
      const application = getApplicationById(id);
      if (application) {
        Object.keys(schema.fields).forEach((key) => {
          setValue(key, application[key]);
        });
      } else {
        navigate('/applications');
      }
    }
  }, [isEdit, id, getApplicationById, setValue, navigate]);

  const onSubmit = async (data) => {
    if (isEdit) {
      updateApplication(id, data);
    } else {
      addApplication(data);
    }
    navigate('/applications');
  };

  return (
    <motion.div 
      className="add-application-page"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <MdArrowBack /> Back
        </button>
        <h1 className="page-title">{isEdit ? 'Edit Application' : 'Add New Application'}</h1>
        <p className="page-subtitle">
          {isEdit ? 'Keep your application status up to date.' : 'Let’s track your next career move!'}
        </p>
      </header>

      <form className="application-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-grid">
          {/* Company */}
          <div className="form-group">
            <label>Company Name *</label>
            <input 
              type="text" 
              placeholder="e.g. Google"
              className={errors.company ? 'input-error' : ''}
              {...register('company')} 
            />
            {errors.company && <span className="error-msg">{errors.company.message}</span>}
          </div>

          {/* Role */}
          <div className="form-group">
            <label>Job Role *</label>
            <input 
              type="text" 
              placeholder="e.g. Frontend Engineer"
              className={errors.role ? 'input-error' : ''}
              {...register('role')} 
            />
            {errors.role && <span className="error-msg">{errors.role.message}</span>}
          </div>

          {/* Location */}
          <div className="form-group">
            <label>Location *</label>
            <input 
              type="text" 
              placeholder="e.g. Bangalore, Remote"
              className={errors.location ? 'input-error' : ''}
              {...register('location')} 
            />
            {errors.location && <span className="error-msg">{errors.location.message}</span>}
          </div>

          {/* Location Type */}
          <div className="form-group">
            <label>Location Type *</label>
            <select {...register('locationType')}>
              {LOCATION_TYPE_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Salary */}
          <div className="form-group">
            <label>Salary (Annual Budget) *</label>
            <input 
              type="number" 
              placeholder="e.g. 2500000"
              className={errors.salary ? 'input-error' : ''}
              {...register('salary')} 
            />
            {errors.salary && <span className="error-msg">{errors.salary.message}</span>}
          </div>

          {/* Platform */}
          <div className="form-group">
            <label>Application Platform *</label>
            <select {...register('platform')}>
              {PLATFORM_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div className="form-group">
            <label>Status *</label>
            <select {...register('status')}>
              {STATUS_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Applied Date */}
          <div className="form-group">
            <label>Applied Date *</label>
            <input 
              type="date" 
              className={errors.appliedDate ? 'input-error' : ''}
              {...register('appliedDate')} 
            />
            {errors.appliedDate && <span className="error-msg">{errors.appliedDate.message}</span>}
          </div>

          {/* Interview Date */}
          <div className="form-group">
            <label>Interview Date</label>
            <input type="date" {...register('interviewDate')} />
          </div>

          {/* Notes */}
          <div className="form-group full-width">
            <label>Notes</label>
            <textarea 
              rows="4" 
              placeholder="Add relevant notes, recruiter info, tasks, or follow-ups here."
              {...register('notes')}
            />
            {errors.notes && <span className="error-msg">{errors.notes.message}</span>}
          </div>
        </div>

        <div className="form-actions">
           <button type="button" className="cancel-btn" onClick={() => navigate(-1)}>Cancel</button>
           <button type="submit" className="save-btn" disabled={isSubmitting}>
             <MdSave size={18} /> {isEdit ? 'Update Application' : 'Save Application'}
           </button>
        </div>
      </form>
    </motion.div>
  );
};

export default AddApplication;
