const products = [

  {
    title: "Cheese Burger",
    description: "Loaded with cheese and crispy chicken.",
    price: "$10",
    category: "burger",
    image: "images/burger.avif"
  },

  {
    title: "Pepperoni Pizza",
    description: "Hot cheesy pizza with pepperoni topping.",
    price: "$15",
    category: "pizza",
    image: "images/pizza.avif"
  },

  {
    title: "Creamy Pasta",
    description: "Creamy white sauce pasta with herbs.",
    price: "$12",
    category: "pasta",
    image: "images/pasta.avif"
  },

  {
    title: "Zinger Burger",
    description: "Crispy zinger burger with spicy mayo.",
    price: "$11",
    category: "burger",
    image: "images/zinger burger.avif"
  },

  {
    title: "French Fries",
    description: "Golden crispy fries with ketchup.",
    price: "$8",
    category: "fastfood",
    image: "images/fries.avif"
  },

  {
    title: "Chicken Noodles",
    description: "Spicy noodles with chicken chunks.",
    price: "$13",
    category: "fastfood",
    image: "images/noodles.avif"
  }

];


const productGrid = document.getElementById('product-grid');

let cartCount = 0;


function displayProducts(items){

  productGrid.innerHTML = '';

  if(items.length === 0){

    productGrid.innerHTML = `
      <p class="no-products">No Products Found</p>
    `;

    return;
  }


  items.forEach(product => {

    const card = document.createElement('div');

    card.classList.add('card');


    card.innerHTML = `

      <div class="card-image">
        <img src="${product.image}" alt="${product.title}">
      </div>

      <div class="card-content">

        <h2>${product.title}</h2>

        <p>${product.description}</p>

        <div class="price-row">
          <span class="price">${product.price}</span>
          <span class="rating">★★★★★</span>
        </div>

      </div>

      <button class="cart-btn">Add To Cart</button>
    `;


    const btn = card.querySelector('.cart-btn');


    btn.addEventListener('click', () => {

      cartCount++;

      document.getElementById('cart-count').innerText = cartCount;

    });


    productGrid.appendChild(card);

  });

}


displayProducts(products);


const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    document.querySelector('.active').classList.remove('active');

    button.classList.add('active');


    const category = button.dataset.category;


    if(category === 'all'){

      displayProducts(products);

    }

    else{

      const filteredProducts = products.filter(product =>
        product.category === category
      );

      displayProducts(filteredProducts);

    }

  });

});