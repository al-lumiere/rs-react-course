import classNames from 'classnames/bind';
import styles from './CategoryBar.module.css';

const cx = classNames.bind(styles);

type CategoryBarProps = {
  categories: string[];
};

export function CategoryBar({ categories }: CategoryBarProps) {
  return (
    <ul className={cx('category-bar')} aria-label="Product categories">
      <li>
        <button className={cx('category-bar__chip')} type="button" aria-pressed="true">
          All
        </button>
      </li>
      {categories.map((category) => {
        return (
          <li key={category}>
            <button className={cx('category-bar__chip')} type="button" aria-pressed="false">
              {category}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
