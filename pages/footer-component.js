export class FooterComponent {
  constructor(page) {
    this.root = page.getByRole('contentinfo');
  }

  link(name, options) {
    return this.root.getByRole('link', { name, ...options });
  }
}
