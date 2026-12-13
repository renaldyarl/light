import { type SubmitEvent, useEffect, useId, useRef, useState } from 'react';
import { joinModal } from '../../data/content';
import { submitInterest } from '../../lib/submitInterest';
import { Button } from './Button';
import { Eyebrow } from './Eyebrow';
import { CheckIcon, CloseIcon } from './icons';

interface JoinModalProps {
  /** Card title shown as the modal title. */
  role: string;
  /** Called after the dialog has closed (Esc, backdrop, close or Done button). */
  onClose: () => void;
}

const fieldClassName =
  'w-full rounded-xl border border-line bg-bg px-4 py-2.5 text-sm text-fg focus:outline-hidden focus:ring-2 focus:ring-gold';
const labelClassName = 'mb-1 block font-heading text-xs font-bold';

const readField = (data: FormData, key: string): string => {
  const value = data.get(key);
  return typeof value === 'string' ? value.trim() : '';
};

/** Native modal dialog; mount it to open, it unmounts through `onClose`. */
export function JoinModal({ role, onClose }: JoinModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const pressStartedOnBackdrop = useRef(false);
  const [submitted, setSubmitted] = useState(false);

  const titleId = useId();
  const nameId = useId();
  const contactId = useId();
  const messageId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    nameRef.current?.focus();
  }, []);

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void submitInterest({
      role,
      name: readField(data, 'name'),
      contact: readField(data, 'contact'),
      message: readField(data, 'message'),
    }).then(() => {
      setSubmitted(true);
    });
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      // The dialog box has no padding, so a press that starts and ends on the
      // <dialog> element itself is a backdrop click.
      onPointerDown={(event) => {
        pressStartedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressStartedOnBackdrop.current && event.target === event.currentTarget) closeDialog();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-line bg-surface p-0 text-fg shadow-modal backdrop:bg-black/60 backdrop:backdrop-blur-[2px]"
    >
      <div className="relative p-[clamp(24px,4vw,32px)]">
        <button
          type="button"
          aria-label={joinModal.closeLabel}
          onClick={closeDialog}
          className="absolute top-3 right-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-fg"
        >
          <CloseIcon className="size-5" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
              <CheckIcon className="size-8" />
            </div>
            <h2 id={titleId} className="font-heading text-2xl font-extrabold">
              {joinModal.success.title}
            </h2>
            <p className="text-sm leading-[1.6] text-muted">{joinModal.success.text}</p>
            <Button variant="navy" className="px-6" onClick={closeDialog} autoFocus>
              {joinModal.success.done}
            </Button>
          </div>
        ) : (
          <div>
            <Eyebrow tracking="modal">{joinModal.eyebrow}</Eyebrow>
            <h2 id={titleId} className="mt-1 mb-2 pr-10 font-heading text-2xl font-extrabold">
              {role}
            </h2>
            <p className="mb-5 text-sm leading-[1.6] text-muted">{joinModal.text}</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor={nameId} className={labelClassName}>
                  {joinModal.fields.name.label}
                </label>
                <input
                  ref={nameRef}
                  id={nameId}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={joinModal.fields.name.placeholder}
                  className={fieldClassName}
                />
              </div>
              <div>
                <label htmlFor={contactId} className={labelClassName}>
                  {joinModal.fields.contact.label}
                </label>
                <input
                  id={contactId}
                  name="contact"
                  type="text"
                  required
                  placeholder={joinModal.fields.contact.placeholder}
                  className={fieldClassName}
                />
              </div>
              <div>
                <label htmlFor={messageId} className={labelClassName}>
                  {joinModal.fields.message.label}
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={3}
                  placeholder={joinModal.fields.message.placeholder}
                  className={`${fieldClassName} resize-y`}
                />
              </div>
              <Button type="submit" effect="fade" fullWidth>
                {joinModal.submit}
              </Button>
            </form>
          </div>
        )}
      </div>
    </dialog>
  );
}
