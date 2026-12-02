import { useEffect, useState } from 'react';
import Handlebars from 'handlebars';
import './App.css';

Handlebars.registerHelper('formatCurrency', function (price) {
  return '$' + Number(price).toFixed(2);
});

const templateSource = `
  <div class="card">
    <h2>{{title}}</h2>
    <span class="discount">Discount: {{discountPercentage}} % OFF</span>
    <p class="price">Price: {{formatCurrency price}}</p>

    <div class="tags">
      <span class="title">Tags:</span>
      {{#each tags}}
        <span class="tag {{#if @first}}{{/if}}">{{this}}</span>
      {{/each}}
    </div>
  </div>
`;

const template = Handlebars.compile(templateSource);

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products/1')
      .then((res) => res.json())
      .then((data) => {
        const filteredData = {
          title: data.title,
          price: data.price,
          discountPercentage: data.discountPercentage,
          tags: data.tags,
        };
        setProduct(filteredData);
        setLoading(false);
      })
      .catch((err) => {
        console.log('Error fetching product:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="loading">Loading product...</p>;
  }

  if (!product) {
    return <p className="loading">Failed to load product.</p>;
  }

  const htmlOutput = template(product);

  return (
    <div className="container">
      <div dangerouslySetInnerHTML={{ __html: htmlOutput }} />
    </div>
  );
}

export default App;
