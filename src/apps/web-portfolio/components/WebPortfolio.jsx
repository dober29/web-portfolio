import '../css/WebPortfolio.css';

import Page from './Page.jsx';

const WebPortfolio = () => {
  return (
    <Page>
      <div className='h-75 h-md-100 mx-auto pb-0 pb-md-5'>
        <div className='d-flex flex-column flex-md-row flex-md-row justify-content-center align-items-center h-100 m-auto'>
          <img src='https://i.postimg.cc/j5c99dHZ/image.png' alt='logo' style={{borderRadius: '9999px', width: '14em', height: 'auto'}} />
          <div className='mx-3' />
          <span className='text-secondary text-center text-md-none fs-1'>Hi 👋 My name is Dmytro<br />and I'm a software engineer</span>
        </div>
      </div>
    </Page>
  );
};

export default WebPortfolio;
