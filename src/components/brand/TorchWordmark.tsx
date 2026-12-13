/** "LIGHT" with a torch in place of the "I". Decorative: the parent link carries the name. */
export function TorchWordmark() {
  return (
    <span aria-hidden="true" className="flex flex-col">
      <span className="flex items-end gap-0.5 font-heading text-2xl leading-none font-black tracking-tight text-ink">
        <span>L</span>
        <svg viewBox="0 0 24 42" className="-mx-0.5 mb-0.5 h-7 w-4">
          <path
            className="torch-flame fill-gold"
            d="M12 1C12 1 19 8 19 13.5C19 17.2 16 19.5 12 19.5C8 19.5 5 17.2 5 13.5C5 10.5 7.5 7.5 8.5 6.5C8.2 9 9.5 10.5 10.5 10.5C9.5 7.5 12 1 12 1Z"
          />
          <polygon className="fill-mark" points="6,21 18,21 16,25 8,25" />
          <polygon className="fill-mark" points="8.5,26 15.5,26 14.5,41 9.5,41" />
        </svg>
        <span>GHT</span>
      </span>
      <span className="mt-0.5 h-0.5 w-full rounded-full bg-gold" />
    </span>
  );
}
