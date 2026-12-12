const productId = Number(new URLSearchParams(location.search).get('id'));
const product = window.MONALISA_PRODUCTS.find(item => item.id === productId);
const detail = document.querySelector('#productDetail');
const missing = document.querySelector('#detailMissing');
const priceFormat = new Intl.NumberFormat('fa-AF');

if (!product) {
  missing.hidden = false;
} else {
  detail.hidden = false;
  document.title = `${product.name} | گالری مونالیزا`;
  document.querySelector('#crumbName').textContent = product.name;
  document.querySelector('#detailName').textContent = product.name;
  document.querySelector('#detailImage').src = `images/products/${product.image}?v=4`;
  document.querySelector('#detailImage').alt = product.alt;
  document.querySelector('#detailType').textContent = product.type === 'triptych' ? 'مجموعه تابلوهای سه‌تکه' : 'تابلوی تکی';
  document.querySelector('#detailCategory').textContent = product.category === 'nature' ? 'طبیعت' : product.category === 'abstract' ? 'آبستره' : product.category === 'classic' ? 'کلاسیک' : 'مینیمال';
  document.querySelector('#detailPrice').textContent = `${priceFormat.format(product.price)} افغانی`;
  const orderMessage = `سلام، می‌خواهم «${product.name}» را سفارش بدهم. قیمت: ${product.price} افغانی. لطفاً دربارهٔ موجودی و شیوهٔ ارسال راهنمایی کنید.`;
  const encodedOrderMessage = encodeURIComponent(orderMessage);
  document.querySelector('#whatsappOrder').href = `https://wa.me/93795242337?text=${encodedOrderMessage}`;
  document.querySelector('#telegramOrder').href = `https://t.me/+93795242337?text=${encodedOrderMessage}`;
  document.querySelector('#detailDescription').textContent = product.type === 'triptych'
    ? `«${product.name}» یک مجموعهٔ سه‌تکه است که با سه قاب هماهنگ، دیوار خانه را به یک ترکیب هنری یکپارچه تبدیل می‌کند. قیمت درج‌شده برای هر سه تابلو باهم است.`
    : `«${product.name}» از مجموعهٔ ${product.label} گالری مونالیزاست؛ انتخابی دلنشین برای افزودن رنگ و شخصیت به فضای خانه یا محل کار. اثر به‌صورت تکی عرضه می‌شود.`;
  document.querySelector('#detailAdd').addEventListener('click', () => {
    const cart = JSON.parse(localStorage.getItem('monalisa-cart') || '[]');
    const found = cart.find(item => item.id === product.id);
    found ? found.qty++ : cart.push({ id: product.id, qty: 1 });
    localStorage.setItem('monalisa-cart', JSON.stringify(cart));
    const toast = document.querySelector('#detailToast');
    toast.textContent = 'تابلو به سبد خرید اضافه شد';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2300);
  });
}
