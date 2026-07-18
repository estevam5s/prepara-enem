'use client';

import React from 'react';

interface MotionDrawerProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  width?: number;
  backgroundColor?: string;
  clsBtnClassName?: string;
  contentClassName?: string;
  btnClassName?: string;
}

export default function MotionDrawer({
  children,
  direction = 'left',
  width = 300,
  backgroundColor = '#ffffff',
  clsBtnClassName = '',
  contentClassName = '',
  btnClassName = '',
}: MotionDrawerProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={btnClassName}
        aria-label="Abrir menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50"
          style={{ background: 'rgba(0,0,0,0.4)' }}
          onClick={() => setOpen(false)}
        >
          <div
            className={`absolute top-0 h-full ${direction === 'left' ? 'left-0' : 'right-0'} ${contentClassName}`}
            style={{ width, backgroundColor }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className={`absolute top-2 ${direction === 'left' ? 'right-2' : 'left-2'} grid h-9 w-9 place-items-center rounded-full ${clsBtnClassName}`}
              aria-label="Fechar menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
            <div className="p-6">{children}</div>
          </div>
        </div>
      )}
    </>
  );
}
