import classNames from 'classnames/bind';
import styles from './CategoryBar.module.css';

const cx = classNames.bind(styles);

type CategoryBarProps = {
  categories: string[];
  selectedCategory?: string;
  onCategoryChange: (category?: string) => void;
};

export function CategoryBar({ categories, selectedCategory, onCategoryChange }: CategoryBarProps) {
  return (
    <ul className={cx('category-bar')} aria-label="Product categories">
      <li>
        <button
          className={cx('category-bar__chip')}
          type="button"
          aria-pressed={!selectedCategory}
          onClick={() => onCategoryChange()}
        >
          all
        </button>
      </li>
      {categories.map((category) => {
        return (
          <li key={category}>
            <button
              className={cx('category-bar__chip')}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
