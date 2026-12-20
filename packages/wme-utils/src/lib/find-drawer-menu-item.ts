import { getWindow } from '@wme-enhanced-sdk/utils';

export interface FindDrawerMenuItemOptions {
  testId?: string;
  childSelector?: string;
}

export function findDrawerMenuItem(
  options: FindDrawerMenuItemOptions
): HTMLElement | null {
  const items = Array.from(
    getWindow().document.querySelectorAll<HTMLElement>(
      '#drawer wz-menu wz-menu-item'
    )
  );

  if (options.testId) {
    const byTestId = items.find(
      (item) => item.dataset.testid === options.testId
    );
    if (byTestId) {
      return byTestId;
    }
  }

  if (options.childSelector) {
    const { childSelector } = options;
    const byChild = items.find((item) =>
      Boolean(item.querySelector(childSelector))
    );
    if (byChild) {
      return byChild;
    }
  }

  return null;
}
