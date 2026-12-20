import { findDrawerMenuItem } from './find-drawer-menu-item.js';

describe('findDrawerMenuItem', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  afterEach(() => {
    delete (window as unknown as Record<string, unknown>).unsafeWindow;
  });

  it('prefers data-testid over childSelector when present', () => {
    document.body.innerHTML = `
      <div id="drawer">
        <wz-menu>
          <wz-menu-sub-menu>
            <wz-menu-item id="icon-only"><wz-icon name="school-zone"></wz-icon></wz-menu-item>
          </wz-menu-sub-menu>
          <wz-menu-sub-menu>
            <wz-menu-item id="beta-item" data-testid="school-zone-button"></wz-menu-item>
          </wz-menu-sub-menu>
        </wz-menu>
      </div>
    `;

    const result = findDrawerMenuItem({
      testId: 'school-zone-button',
      childSelector: 'wz-icon[name="school-zone"]',
    });

    expect(result?.id).toBe('beta-item');
  });

  it('falls back to childSelector when data-testid is absent', () => {
    document.body.innerHTML = `
      <div id="drawer">
        <wz-menu>
          <wz-menu-sub-menu>
            <wz-menu-item id="junction-box"><i class="w-icon w-icon-intersection"></i></wz-menu-item>
          </wz-menu-sub-menu>
          <wz-menu-sub-menu>
            <wz-menu-item id="school-zone"><wz-icon name="school-zone"></wz-icon></wz-menu-item>
          </wz-menu-sub-menu>
        </wz-menu>
      </div>
    `;

    expect(
      findDrawerMenuItem({
        testId: 'school-zone-button',
        childSelector: 'wz-icon[name="school-zone"]',
      })?.id
    ).toBe('school-zone');

    expect(
      findDrawerMenuItem({
        testId: 'roads-junction-box-button',
        childSelector: 'i.w-icon-intersection',
      })?.id
    ).toBe('junction-box');
  });

  it('reads from unsafeWindow.document when present', () => {
    const pageDoc = document.implementation.createHTMLDocument();
    pageDoc.body.innerHTML = `
      <div id="drawer">
        <wz-menu>
          <wz-menu-item id="page-item" data-testid="school-zone-button"></wz-menu-item>
        </wz-menu>
      </div>
    `;
    (window as unknown as Record<string, unknown>).unsafeWindow = {
      document: pageDoc,
    };

    expect(findDrawerMenuItem({ testId: 'school-zone-button' })?.id).toBe(
      'page-item'
    );
  });

  it('returns null when missing or outside #drawer wz-menu', () => {
    document.body.innerHTML = `
      <div id="other">
        <wz-menu-item data-testid="school-zone-button"><wz-icon name="school-zone"></wz-icon></wz-menu-item>
      </div>
      <div id="drawer"><wz-menu><wz-icon name="school-zone"></wz-icon></wz-menu></div>
    `;

    expect(
      findDrawerMenuItem({
        testId: 'school-zone-button',
        childSelector: 'wz-icon[name="school-zone"]',
      })
    ).toBeNull();
  });
});
