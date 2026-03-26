import AddApplication from '../AddApplication/AddApplication';

/**
 * EditApplication - Wrapper that uses AddApplication component in edit mode
 */
const EditApplication = () => {
  return <AddApplication isEdit={true} />;
};

export default EditApplication;
