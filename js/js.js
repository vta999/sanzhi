// 商品数据数组
const products = [
  {
    id: 1,
    name: "三只松鼠坚果大礼包 8袋装 1488g",
    currentPrice: "¥158",
    originalPrice: "¥198",
    sales: "2586件",
    stock: "充足",
    rating: "★★★★★",
    description: `
                    <p>三只松鼠坚果大礼包精选全球优质坚果，包含碧根果、夏威夷果、巴旦木、开心果、腰果、核桃仁等多种坚果，满足您对健康零食的所有需求。</p>
                    <p>每颗坚果都经过严格筛选，确保颗颗饱满，口感香脆。采用先进的生产工艺，保留坚果原有的营养成分和天然风味。</p>
                    <p>独立小包装设计，方便携带，随时随地享受健康美味。无论是自己享用还是送礼，都是绝佳选择。</p>
                    <img src="images/a1.png" alt="产品详情图" style="width: 100%; margin-top: 16px;">
                `,
    specs: {
      name: "三只松鼠坚果大礼包",
      weight: "1488g",
      package: "8袋",
      shelfLife: "180天",
      storage: "阴凉干燥处",
      ingredients: "碧根果、夏威夷果、巴旦木、开心果、腰果、核桃仁",
      origin: "全球精选",
    },
    mainImage: "images/a1.png",
    thumbnails: [
      "images/a1.png",
      "images/a2.png",
      "images/a3.png",
      "images/a4.png",
    ],
    skuOptions: [
      {
        name: "包装规格",
        values: [
          { name: "8袋装", selected: true },
          { name: "12袋装", selected: false },
          { name: "16袋装", selected: false },
          { name: "20袋装", selected: false, disabled: true },
        ],
      },
      {
        name: "坚果种类",
        values: [
          { name: "经典混合", selected: true },
          { name: "高端精选", selected: false },
          { name: "儿童营养", selected: false },
        ],
      },
      {
        name: "包装风格",
        values: [
          { name: "节日礼盒", selected: true },
          { name: "日常分享", selected: false },
          { name: "商务送礼", selected: false, disabled: true },
        ],
      },
    ],
    reviews: [
      {
        author: "张**",
        date: "2025-10-15",
        rating: "★★★★★",
        content: "坚果非常新鲜，包装精美，送礼很有面子，家人都很喜欢！",
      },
      {
        author: "李**",
        date: "2025-10-10",
        rating: "★★★★☆",
        content: "口感很好，坚果种类丰富，就是价格稍微有点高，总体还不错。",
      },
      {
        author: "王**",
        date: "2025-10-05",
        rating: "★★★★★",
        content: "物流很快，包装完好，坚果品质很好，颗颗饱满，推荐购买！",
      },
    ],
  },
  {
    id: 2,
    name: "三只松鼠每日坚果 750g",
    currentPrice: "¥89",
    originalPrice: "¥109",
    sales: "1892件",
    stock: "充足",
    rating: "★★★★☆",
    description: `
                    <p>三只松鼠每日坚果科学配比，精选7种优质坚果果干，营养均衡。独立小包装设计，方便携带，每日一包，补充身体所需营养。</p>
                    <p>采用低温烘焙工艺，保留坚果原有营养成分，口感香脆不油腻。科学配比，营养均衡，适合全家人食用。</p>
                    <p>每包含有杏仁、核桃仁、腰果、蔓越莓干、蓝莓干等多种坚果果干，满足每日营养需求。</p>
                    <img src="images/b1.png" alt="产品详情图" style="width: 100%; margin-top: 16px;">
                `,
    specs: {
      name: "三只松鼠每日坚果",
      weight: "750g",
      package: "30小包",
      shelfLife: "150天",
      storage: "阴凉干燥处",
      ingredients: "杏仁、核桃仁、腰果、蔓越莓干、蓝莓干、南瓜子、花生",
      origin: "全球精选",
    },
    mainImage: "images/b1.png",
    thumbnails: [
      "images/b1.png",
      "images/b2.png",
      "images/b3.png",
      "images/b4.png",
    ],
    skuOptions: [
      {
        name: "包装规格",
        values: [
          { name: "30小包", selected: true },
          { name: "15小包", selected: false },
          { name: "45小包", selected: false },
        ],
      },
      {
        name: "口味",
        values: [
          { name: "经典原味", selected: true },
          { name: "蜂蜜烘焙", selected: false },
          { name: "盐焗风味", selected: false },
        ],
      },
    ],
    reviews: [
      {
        author: "陈**",
        date: "2025-10-12",
        rating: "★★★★☆",
        content: "每天一包很方便，营养均衡，就是希望果干能再多一点。",
      },
      {
        author: "刘**",
        date: "2025-10-08",
        rating: "★★★★★",
        content: "办公室必备零食，独立包装很卫生，同事们都很喜欢。",
      },
      {
        author: "赵**",
        date: "2025-10-03",
        rating: "★★★★☆",
        content: "给孩子买的，营养丰富，孩子很喜欢吃，会继续回购。",
      },
    ],
  },
  {
    id: 3,
    name: "三只松鼠碧根果 210g*3袋",
    currentPrice: "¥69",
    originalPrice: "¥89",
    sales: "1567件",
    stock: "充足",
    rating: "★★★★☆",
    description: `
                    <p>三只松鼠碧根果精选美国进口碧根果，果仁饱满，口感香脆。经过精心烘焙，保留了碧根果的天然风味和营养成分。</p>
                    <p>采用独特的开口工艺，轻松剥壳，方便食用。每一颗碧根果都经过严格筛选，确保品质优良。</p>
                    <p>碧根果富含不饱和脂肪酸、蛋白质、维生素等营养成分，是健康零食的优质选择。</p>
                    <img src="images/c1.png" alt="产品详情图" style="width: 100%; margin-top: 16px;">
                `,
    specs: {
      name: "三只松鼠碧根果",
      weight: "630g",
      package: "3袋",
      shelfLife: "120天",
      storage: "阴凉干燥处",
      ingredients: "美国进口碧根果",
      origin: "美国",
    },
    mainImage: "images/c1.png",
    thumbnails: [
      "images/c1.png",
      "images/c2.png",
      "images/c3.png",
      "images/c4.png",
    ],
    skuOptions: [
      {
        name: "包装规格",
        values: [
          { name: "3袋装", selected: true },
          { name: "6袋装", selected: false },
          { name: "12袋装", selected: false },
        ],
      },
      {
        name: "口味",
        values: [
          { name: "奶油味", selected: true },
          { name: "盐焗味", selected: false },
          { name: "原味", selected: false },
        ],
      },
    ],
    reviews: [
      {
        author: "孙**",
        date: "2025-10-14",
        rating: "★★★★★",
        content: "碧根果很新鲜，开口设计很贴心，吃起来很方便，味道很好！",
      },
      {
        author: "周**",
        date: "2025-10-09",
        rating: "★★★★☆",
        content: "果仁饱满，口感香脆，就是有点小贵，但品质确实不错。",
      },
      {
        author: "吴**",
        date: "2025-10-04",
        rating: "★★★★★",
        content: "家里人都很喜欢吃，已经回购好几次了，品质一直很稳定。",
      },
    ],
  },
];

// 页面切换功能
function showPage(pageId, productId = null) {
  document.getElementById("home-page").style.display = "none";
  document.getElementById("product-page").style.display = "none";
  document.getElementById(pageId).style.display = "block";

  // 更新导航高亮状态
  updateNavHighlight(pageId);

  // 如果是商品详情页，更新商品数据
  if (pageId === "product-page" && productId) {
    updateProductDetail(productId);
  }
}

// 更新导航高亮状态
function updateNavHighlight(pageId) {
  const navLinks = document.querySelectorAll(".nav-menu a");
  navLinks.forEach((link) => {
    link.classList.remove("active");
  });

  if (pageId === "home-page") {
    navLinks[0].classList.add("active");
  }
}

// 更新商品详情页数据
function updateProductDetail(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  // 更新商品基本信息
  document.getElementById("product-title").textContent = product.name;
  document.getElementById("current-price").textContent = product.currentPrice;
  document.getElementById("original-price").textContent = product.originalPrice;
  document.getElementById(
    "product-sales"
  ).textContent = `销量: ${product.sales}`;
  document.getElementById(
    "product-stock"
  ).textContent = `库存: ${product.stock}`;
  document.getElementById(
    "product-rating"
  ).textContent = `评分: ${product.rating}`;
  document.getElementById("product-main-image").src = product.mainImage;

  // 更新缩略图
  updateThumbnails(product.thumbnails);

  // 更新规格选择器
  updateSkuSelector(product.skuOptions);

  // 更新商品详情
  document.getElementById("product-description").innerHTML =
    product.description;

  // 更新规格参数
  updateSpecsTable(product.specs);

  // 更新用户评价
  updateReviews(product.reviews);
}

// 更新缩略图
function updateThumbnails(thumbnails) {
  const thumbnailsContainer = document.getElementById("product-thumbnails");
  thumbnailsContainer.innerHTML = "";

  thumbnails.forEach((thumb, index) => {
    const thumbnail = document.createElement("img");
    thumbnail.src = thumb;
    thumbnail.alt = "商品缩略图";
    thumbnail.className = `product-thumbnail ${index === 0 ? "active" : ""}`;
    thumbnail.addEventListener("click", function () {
      // 移除所有缩略图的active类
      document
        .querySelectorAll(".product-thumbnail")
        .forEach((t) => t.classList.remove("active"));
      // 给当前点击的缩略图添加active类
      this.classList.add("active");
      // 更新主图
      document.getElementById("product-main-image").src = this.src;
    });
    thumbnailsContainer.appendChild(thumbnail);
  });
}

// 更新规格选择器
function updateSkuSelector(skuOptions) {
  const skuContainer = document.getElementById("sku-selector");
  skuContainer.innerHTML = "";

  skuOptions.forEach((option) => {
    const optionElement = document.createElement("div");
    optionElement.className = "sku-option";

    const optionTitle = document.createElement("h4");
    optionTitle.textContent = option.name;
    optionElement.appendChild(optionTitle);

    const valuesContainer = document.createElement("div");
    valuesContainer.className = "sku-values";

    option.values.forEach((value) => {
      const valueElement = document.createElement("div");
      valueElement.className = `sku-value ${value.selected ? "selected" : ""} ${
        value.disabled ? "disabled" : ""
      }`;
      valueElement.textContent = value.name;

      if (!value.disabled) {
        valueElement.addEventListener("click", function () {
          // 移除同一选项组中其他值的selected类
          const parent = this.parentElement;
          parent
            .querySelectorAll(".sku-value")
            .forEach((v) => v.classList.remove("selected"));
          // 给当前点击的值添加selected类
          this.classList.add("selected");
        });
      }

      valuesContainer.appendChild(valueElement);
    });

    optionElement.appendChild(valuesContainer);
    skuContainer.appendChild(optionElement);
  });
}

// 更新规格参数表格
function updateSpecsTable(specs) {
  const specsTable = document.getElementById("specs-table");
  specsTable.innerHTML = "";

  const specFields = [
    { label: "产品名称", value: specs.name },
    { label: "净含量", value: specs.weight },
    { label: "包装数量", value: specs.package },
    { label: "保质期", value: specs.shelfLife },
    { label: "储存条件", value: specs.storage },
    { label: "主要成分", value: specs.ingredients },
    { label: "产地", value: specs.origin },
  ];

  specFields.forEach((field) => {
    const row = document.createElement("tr");

    const labelCell = document.createElement("td");
    labelCell.style.padding = "8px";
    labelCell.style.borderBottom = "1px solid #eee";
    labelCell.textContent = field.label;

    const valueCell = document.createElement("td");
    valueCell.style.padding = "8px";
    valueCell.style.borderBottom = "1px solid #eee";
    valueCell.textContent = field.value;

    row.appendChild(labelCell);
    row.appendChild(valueCell);
    specsTable.appendChild(row);
  });
}

// 更新用户评价
function updateReviews(reviews) {
  const reviewsContainer = document.getElementById("reviews-content");
  reviewsContainer.innerHTML = "";

  reviews.forEach((review) => {
    const reviewItem = document.createElement("div");
    reviewItem.className = "review-item";

    const reviewHeader = document.createElement("div");
    reviewHeader.className = "review-header";

    const author = document.createElement("span");
    author.className = "review-author";
    author.textContent = review.author;

    const date = document.createElement("span");
    date.className = "review-date";
    date.textContent = review.date;

    reviewHeader.appendChild(author);
    reviewHeader.appendChild(date);

    const rating = document.createElement("div");
    rating.className = "product-rating";
    rating.textContent = review.rating;

    const content = document.createElement("p");
    content.textContent = review.content;

    reviewItem.appendChild(reviewHeader);
    reviewItem.appendChild(rating);
    reviewItem.appendChild(content);

    reviewsContainer.appendChild(reviewItem);
  });
}

// 默认显示首页
showPage("home-page");

// 商品卡片点击事件 - 只有前三个可以跳转到商品详情页
document.querySelectorAll(".product-card").forEach((card, index) => {
  card.addEventListener("click", function (e) {
    // 只有前三个商品可以点击进入详情页
    if (index < 3 && !e.target.classList.contains("add-to-cart-btn")) {
      const productId = parseInt(this.getAttribute("data-product-id"));
      showPage("product-page", productId);
    }
  });
});

// 返回按钮功能
document.getElementById("back-button").addEventListener("click", function (e) {
  e.preventDefault();
  showPage("home-page");
});

// 商品详情页功能
document.addEventListener("DOMContentLoaded", function () {
  // 数量选择器
  const quantityInput = document.querySelector(".quantity-input");
  const minusBtn = document.querySelector(".quantity-btn:first-child");
  const plusBtn = document.querySelector(".quantity-btn:last-child");

  minusBtn.addEventListener("click", function () {
    let value = parseInt(quantityInput.value);
    if (value > 1) {
      quantityInput.value = value - 1;
    }
  });

  plusBtn.addEventListener("click", function () {
    let value = parseInt(quantityInput.value);
    quantityInput.value = value + 1;
  });

  // 选项卡切换
  const tabHeaders = document.querySelectorAll(".tab-header");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabHeaders.forEach((header) => {
    header.addEventListener("click", function () {
      const tabId = this.getAttribute("data-tab");

      // 移除所有选项卡的active类
      tabHeaders.forEach((h) => h.classList.remove("active"));
      tabPanels.forEach((p) => p.classList.remove("active"));

      // 给当前点击的选项卡添加active类
      this.classList.add("active");
      document.getElementById(tabId).classList.add("active");
    });
  });

  // 加入购物车功能 - 商品详情页
  const addToCartBtn = document.getElementById("add-to-cart-btn");
  addToCartBtn.addEventListener("click", function () {
    const quantity = parseInt(quantityInput.value);
    alert("已成功加入购物车！");

    // 更新按钮状态
    this.textContent = "已加入";
    this.classList.add("btn-added");
    this.disabled = true;

    // 更新购物车数量
    const cartCounts = document.querySelectorAll(".cart-count");
    cartCounts.forEach((count) => {
      let currentCount = parseInt(count.textContent);
      count.textContent = currentCount + quantity;
    });
  });

  // 加入购物车功能 - 商品展示区
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation(); // 阻止事件冒泡，避免触发商品卡片点击事件
      alert("已成功加入购物车！");

      // 更新按钮状态
      this.textContent = "已加入";
      this.classList.add("btn-added");
      this.disabled = true;

      // 更新购物车数量
      const cartCounts = document.querySelectorAll(".cart-count");
      cartCounts.forEach((count) => {
        let currentCount = parseInt(count.textContent);
        count.textContent = currentCount + 1;
      });
    });
  });

  // 首页轮播图功能
  const bannerSlides = document.querySelector(".banner-slides");
  const indicators = document.querySelectorAll(".banner-indicator");
  let currentSlide = 0;

  function showSlide(index) {
    bannerSlides.style.transform = `translateX(-${index * 100}%)`;

    // 更新指示器
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle("active", i === index);
    });

    currentSlide = index;
  }

  // 自动轮播
  setInterval(() => {
    let nextSlide = (currentSlide + 1) % indicators.length;
    showSlide(nextSlide);
  }, 5000);

  // 点击指示器切换轮播图
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      showSlide(index);
    });
  });
});
