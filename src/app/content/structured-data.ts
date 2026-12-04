import { DestroyRef } from '@angular/core';

/**
 * Adds a block of schema.org data to the page head for as long as the calling
 * component exists. Pre-rendered pages already hold the block, so it is replaced.
 */
export function addStructuredData(
  document: Document,
  destroyRef: DestroyRef,
  id: string,
  data: object,
): void {
  document.getElementById(id)?.remove();

  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  document.head.appendChild(script);
  destroyRef.onDestroy(() => script.remove());
}
