import { useRootElementFont, useRootElementColor } from '@common/customHooks';

import Card from './Card.jsx'
import Page from './Page.jsx';
import { usePreload } from './preload.js';

import data from '../data/projects.json';

const Projects = () => {
  const cards = [];

  for (let i = 0; i < data.length; i++) {
    cards.push(<div key={i} className='col-11 col-lg-6'><Card item={data[i]} /></div>);
  }

  let content;

  if (data.length === 0) {
    content = (<span className='m-auto text-dark' style={{fontSize: '6rem'}}>Coding soon :)</span>);
  } else {
    content = (<div className='container d-flex flex-wrap justify-content-center text-dark'>{cards}</div>);
  }

  usePreload();
  useRootElementFont("'Geologica', sans-serif");
  useRootElementColor('primary', '#2962FF', 'secondary', '#FAFAFA');

  return (
    <Page>
      {content}
    </Page>
  );
}

export default Projects;
