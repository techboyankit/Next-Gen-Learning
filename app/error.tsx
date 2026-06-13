"use client";

import React from 'react';

export default function Error(props: any) {
  const { reset } = props;

  return React.createElement(
    'main',
    { className: 'min-h-screen flex items-center justify-center bg-zinc-950' },
    React.createElement(
      'div',
      { className: 'text-center' },
      React.createElement(
        'h2',
        { className: 'text-2xl font-bold text-white mb-4' },
        'Failed to load dashboard'
      ),
      React.createElement(
        'button',
        {
          onClick: reset,
          className: 'px-4 py-2 bg-cyan-500 rounded-lg',
        },
        'Retry'
      )
    )
  );
}