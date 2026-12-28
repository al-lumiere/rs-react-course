import classNames from 'classnames/bind';
import { createFileRoute } from '@tanstack/react-router';
import { useEffect } from 'react';
import { useShopStore } from '../store/useShopStore';
import { CartItem } from '../components/CartItem/CartItem';
import styles from '../styles/cart.module.css';

const cx = classNames.bind(styles);

export const Route = createFileRoute('/cart')({
  component: CartPage,
});

function CartPage() {
  const products = useShopStore((state) => state.products);
  const cart = useShopStore((state) => state.cart);
  const status = useShopStore((state) => state.status);
  const error = useShopStore((state) => state.error);
  const loadProducts = useShopStore((state) => state.loadProducts);
  const increaseQuantity = useShopStore((state) => state.increaseQuantity);
  const decreaseQuantity = useShopStore((state) => state.decreaseQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  if (status === 'idle' || status === 'loading') {
    return <p className={cx('cart__state', 'cart__message')}>Loading...</p>;
  }

  if (status === 'error') {
    return (
      <div className={cx('cart__state')}>
        <p className={cx('cart__message')}>{error}</p>
        <button className={cx('cart__retry')} type="button" onClick={loadProducts}>
          Try again
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return <p className={cx('cart__state', 'cart__empty')}>Your cart is empty</p>;
  }

  return (
    <div className={cx('cart')}>
      <ul className={cx('cart__list')}>
        {cart.map((item) => {
          const foundProduct = products.find((product) => product.id === item.id);

          if (!foundProduct)
            return (
              <li className={cx('cart__unavailable')} key={item.id}>
                {item.title} is currently unavailable
                <button
                  className={cx('cart__remove')}
                  type="button"
                  aria-label={`Remove ${item.title}`}
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </li>
            );
          return (
            <CartItem
              key={item.id}
              product={foundProduct}
              quantity={item.quantity}
              onIncrease={() => increaseQuantity(item.id)}
              onDecrease={() => decreaseQuantity(item.id)}
              onRemove={() => removeFromCart(item.id)}
            />
          );
        })}
      </ul>
    </div>
  );
}
