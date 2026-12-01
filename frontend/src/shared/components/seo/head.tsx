import { Helmet, HelmetData } from 'react-helmet-async';

type HeadProps = {
  title?: string;
  description?: string;
};

const helmetData = new HelmetData({});

export const Head = ({
  title = 'StockUp',
  description = 'StockUp Dashboard'
}: HeadProps = {}) => {
  return (
    <Helmet
      helmetData={helmetData}
      title={title ? `${title}` : undefined}
      defaultTitle="StockUp Dashboard"
    >
      <meta name="description" content={description} />
    </Helmet>
  );
};
