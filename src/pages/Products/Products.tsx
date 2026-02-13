import React from 'react';
import './products.css';

interface Product {
  id: string;
  image: string;
  badge: 'FAOL' | 'QORALAMA';
  sku: string;
  title: string;
  price: string;
  priceColor: string;
  moq: string;
  views: string;
  isDraft?: boolean;
}

const Products: React.FC = () => {
  const products: Product[] = [
    {
      id: '1',
      image: '/images/tshirt.png',
      badge: 'FAOL',
      sku: 'SKU: MB-TSH-001',
      title: 'Erkaklar paxtali futbolkasi, Premium-Sifat',
      price: '15,000 - 20,000 UZS',
      priceColor: 'orange',
      moq: 'MOQ: 50 dona',
      views: '1.2k ko\'rilgan',
    },
    {
      id: '2',
      image: '/images/dress.png',
      badge: 'QORALAMA',
      sku: 'SKU: MB-DRS-042',
      title: 'Ayollar shoyi ko\'ylagi (Bahorgi kolleksiya)',
      price: 'Narx belgilanmagan',
      priceColor: 'gray',
      moq: 'MOQ: -',
      views: '2 soat oldin yangilangan',
      isDraft: true,
    },
    {
      id: '3',
      image: '/images/shoes.png',
      badge: 'FAOL',
      sku: 'SKU: MB-SHOE-11',
      title: 'Klassik charm poyabzal, Jigarrang',
      price: '120,000 - 150,000 UZS',
      priceColor: 'orange',
      moq: 'MOQ: 12 juft',
      views: '842 ko\'rilgan',
    },
    {
      id: '4',
      image: '/images/pants.png',
      badge: 'FAOL',
      sku: 'SKU: MB-SPRT-05',
      title: 'Sport kiyimi to\'plami, Mikrofibra',
      price: '85,000 - 95,000 UZS',
      priceColor: 'orange',
      moq: 'MOQ: 30 to\'plam',
      views: '2.1k ko\'rilgan',
    },
  ];

  return (
  <div className="product-list-container">
    <div className="products-header">
      <div className="tabs">
        <button className="tab active">Barchasi (24)</button>
        <button className="tab">Faol (18)</button>
        <button className="tab">Qoralama (6)</button>
      </div>

      <div className="header-actions">
        <button className="btn-filter">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4.16699 5.83333H15.8337" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M6.66699 10H13.3337" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M9.16699 14.1667H10.8337" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Filter
        </button>
        <button className="btn-sort">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4.16699 6.66667H15.8337" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M4.16699 10H15.8337" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M4.16699 13.3333H15.8337" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Saralash
        </button>
      </div>
    </div>
      <div className="products">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-container">
              <img src={product.image} alt={product.title} className="product-image" />
              {product.isDraft && <div className="draft-badge">DRAFT</div>}
            </div>

            <div className="product-content">
              <div className="product-header">
                <span className={`badge ${product.badge.toLowerCase()}`}>
                  {product.badge}
                </span>
                <span className="sku">{product.sku}</span>
              </div>

              <h3 className="product-title">{product.title}</h3>

              <p className={`product-price ${product.priceColor}`}>
                {product.price}
              </p>

              <div className="product-meta">
                <span className="moq">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="2" y="3" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M5 3V2M11 3V2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  {product.moq}
                </span>
                <span className="views">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 5.5C9.38071 5.5 10.5 6.61929 10.5 8C10.5 9.38071 9.38071 10.5 8 10.5C6.61929 10.5 5.5 9.38071 5.5 8C5.5 6.61929 6.61929 5.5 8 5.5Z" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M14 8C14 8 11.5 12 8 12C4.5 12 2 8 2 8C2 8 4.5 4 8 4C11.5 4 14 8 14 8Z" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                  {product.views}
                </span>
              </div>
            </div>

            <div className="product-actions">
              <button className="action-btn btn-edit">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M14.1667 2.5L17.5 5.83333L6.66667 16.6667H3.33333V13.3333L14.1667 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="action-btn btn-delete">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 7.5H15M8.33333 10V14.1667M11.6667 10V14.1667M15.8333 7.5L15 16.6667C15 17.1269 14.6269 17.5 14.1667 17.5H5.83333C5.3731 17.5 5 17.1269 5 16.6667L4.16667 7.5M12.5 7.5V4.16667C12.5 3.70643 12.1269 3.33333 11.6667 3.33333H8.33333C7.8731 3.33333 7.5 3.70643 7.5 4.16667V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="upload-section">
        <button className="btn-upload">Yana yuklash</button>
      </div>
    </div>
  );
};

export default Products