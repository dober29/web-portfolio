import { useRootElementSizing, useRootElementFont, useRootElementColor } from '@common/customHooks';

import { usePreload } from './preload';

import Header from './Header.jsx';

import '../css/Page.css';

const Page = props => {
  usePreload();
  useRootElementFont("'Geologica', sans-serif");
  useRootElementColor('primary', '#2962FF', 'secondary', '#FAFAFA', 'tertiary', '#101010');
  useRootElementSizing('10px', 'sm', '12px', 'md', '12px', 'lg', '13px', 'xl', '14px', 'xxl', '16px');

  return (
    <div className="WebPortfolio d-flex flex-column min-vh-100 overflow-hidden">
      <Header />
      <div className='d-flex flex-column vh-100 pb-4' style={{paddingTop: '3.6rem'}}>
        {props.children}
      </div>
    </div>
  );
}

export default Page;
