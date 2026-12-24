import '../css/Card.css';

const Starred = () => {
  return ([<span key="0">&nbsp;</span>, <i key="1" className='Starred fa fa-star'></i>]);
};

const SimpleType = props => {
  return (<span>{props.children}</span>);
};

const GithubType = () => {
  return ([<i key="0" className="fa fa-brands fa-github fs-4 me-1"></i>, <span key="1">Github</span>]);
};

const types = {
  'github': () => <GithubType />,
  'link':   () => <SimpleType>Link</SimpleType>,
  'pypi':   () => <SimpleType>PyPi</SimpleType>,
  'latest': () => <SimpleType>Latest release</SimpleType>
};

const Card = props => {
  const links = [];

  for (let i = 0; i < props.item.links.length; i++) {
    const link = props.item.links[i];

    const typeComp = types[link.type]();

    links.push(<a 
      key={i} 
      href={link.url} 
      className='btn btn-sm btn-secondary d-inline-flex justify-content-center text-center fs-6' 
      target='_blank' 
      rel='noreferrer'>{typeComp}</a>);
  }

  return (
    <div className='Card w-100 h-100 p-2'>
      <div className='d-flex flex-column align-items-start text-secondary h-100 p-2 pt-3'>
        <h3 className='fs-4 fw-medium'>{props.item.title}{(props.item.starred ? <Starred /> : undefined)}</h3>
        <p className='fs-6 fw-400 text-justify'>{props.item.description}</p>
        <div className='flex-grow-1'></div>
        <div className='d-flex flex-row gap-2'>
          {links}
        </div>
      </div>
    </div>
  );
}

export default Card;
