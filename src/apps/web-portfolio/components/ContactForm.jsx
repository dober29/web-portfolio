import { useForm } from '@formspree/react';

import Page from './Page';

import '../css/ContactForm.css';

const ContactForm = props => {
  const [state, handleSubmit] = useForm('xqpzzdyv');

  if (state.succeeded) {
    return (
      <Page>
        <div className='container d-flex flex-column w-100 h-100 align-items-center justify-content-center mb-5'>
          <h1 className='text-secondary'>Thanks for joining!</h1>
        </div>
      </Page>
    );
  }

  return (
    <Page>
      <div className='container d-flex flex-column w-100 h-100 align-items-center justify-content-center mb-5'>
        <form className='fs-form col-11 col-md-6' onSubmit={handleSubmit}>
          <div className='d-flex flex-row w-100'>
            <div className='fs-field flex-grow-1'>
              <label className='fs-label text-secondary' htmlFor='name'>
                user.name
              </label>
              <input className='fs-input' id='name' name='name' />
            </div>
            <div className='mx-2'></div>
            <div className='fs-field flex-grow-1'>
              <label className='fs-label text-secondary' htmlFor='email'>
                user.email *
              </label>
              <input className='fs-input' id='email' name='email' required />
            </div>
          </div>
          <div className='fs-field'>
            <label className='fs-label text-secondary' htmlFor='message'>
              user.message
            </label>
            <textarea
              className='fs-textarea'
              id='message'
              name='message'
              placeholder='What would you like to discuss?'
              required
            />
          </div>
          <div className='d-flex justify-content-center'>
            <button className='btn btn-secondary fs-button' type='submit'>
              form.submit
            </button>
          </div>
        </form>
      </div>
    </Page>
  );
};

export default ContactForm;
