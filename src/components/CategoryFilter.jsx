import { useLanguage } from '../i18n/LanguageContext';

const CATEGORY_KEYS = ['all', 'outerwear', 'shirts', 'trousers', 'blazers', 'knitwear'];

export default function CategoryFilter({ active, onChange, counts = {} }) {
  const { t } = useLanguage();

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none sm:flex-wrap sm:justify-center sm:overflow-visible">
      {CATEGORY_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`category-pill active:scale-95 ${active === key ? 'category-pill-active' : ''}`}
        >
          {t.categories[key]}
          {counts[key] !== undefined && (
            <span
              className={`ms-2 text-[10px] ${active === key ? 'text-shazar-beige/70' : 'text-shazar-cream/35'}`}
            >
              ({counts[key]})
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
