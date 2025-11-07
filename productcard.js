  class ProductCard extends HTMLElement {
  static get observedAttributes() {
    return ['name', 'price'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.addEventListeners();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
      this.addEventListeners();
    }
  }

  render() {
    const name = this.getAttribute('name') || 'Product Name';
    const price = this.getAttribute('price') || '0.00';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 1rem;
          margin: 1rem;
          max-width: 300px;
          font-family: Arial, sans-serif;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          transition: box-shadow 0.3s ease;
          background: white;
        }

        :host(:hover) {
          box-shadow: 0 4px 8px rgba(0,0,0,0.15);
        }

        .product-image-container {
          width: 100%;
          height: 200px;
          background: #f5f5f5;
          border-radius: 4px;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .product-info {
          margin-bottom: 1rem;
        }

        .product-name {
          font-size: 1.2rem;
          font-weight: bold;
          margin: 0 0 0.5rem 0;
          color: #333;
        }

        .product-price {
          font-size: 1.1rem;
          color: #2c5aa0;
          font-weight: bold;
          margin: 0;
        }

        .product-description {
          color: #666;
          margin: 0.5rem 0;
          line-height: 1.4;
          min-height: 60px;
        }

        .buy-button {
          background: #2c5aa0;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1rem;
          width: 100%;
          transition: background 0.3s ease;
        }

        .buy-button:hover {
          background: #1e3d6f;
        }

       
        slot[name="image"]::slotted(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        /* Alternative: If the above doesn't work, try this */
        .product-image-container ::slotted(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        
        .fallback-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: #999;
          font-size: 0.9rem;
        }

        
        slot[name="image"]:not(:empty) + .fallback-text {
          display: none;
        }
      </style>

      <div class="product-card">
        <div class="product-image-container">
          <slot name="image"></slot>
          <div class="fallback-text">No Image Available</div>
        </div>
        
        <div class="product-info">
          <h3 class="product-name">${name}</h3>
          <p class="product-price">$${price}</p>
          <div class="product-description">
            <slot name="description">No description available</slot>
          </div>
        </div>
        
        <button class="buy-button">Add to Cart</button>
      </div>
    `;
  }

  addEventListeners() {
    const button = this.shadowRoot.querySelector('.buy-button');
    if (button) {
      button.addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('purchase', {
          detail: {
            name: this.getAttribute('name'),
            price: this.getAttribute('price'),
            timestamp: new Date().toISOString()
          },
          bubbles: true,
          composed: true
        }));
      });
    }
  }
}

customElements.define('product-card', ProductCard);