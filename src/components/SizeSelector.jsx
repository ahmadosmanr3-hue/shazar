const SIZES = ['S', 'M', 'L', 'XL'];

export default function SizeSelector({ selected, onChange, label }) {
  return (
    <div>
      {label && (
        <p className="mb-2 text-[10px] tracking-[0.2em] text-shazar-cream/40 uppercase">{label}</p>
      )}
      <div className="flex gap-2">
        {SIZES.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => onChange(size)}
            className={`flex h-9 w-9 items-center justify-center border text-[10px] font-medium transition-all active:scale-90 ${
              selected === size
                ? 'border-shazar-gold/60 bg-shazar-mocha/40 text-shazar-beige'
                : 'border-shazar-mocha/30 text-shazar-cream/50 hover:border-shazar-gold/30 hover:text-shazar-cream'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
