export default class Accordion {
  private el: HTMLDetailsElement;
  private summary: HTMLElement;
  private content: HTMLElement;
  private contentPadding: number;
  private animDuration = 500;
  private animation: Animation | null = null;
  private isClosing = false;
  private isExpanding = false;

  constructor(el: HTMLDetailsElement) {
    this.el = el;
    this.summary = el.querySelector('summary') as HTMLElement;
    this.content = el.querySelector('div') as HTMLElement;
    this.contentPadding = this.getContentPadding();

    if (!this.el.hasAttribute('data-accordion')) {
      this.el.setAttribute('data-accordion', '');
      this.summary.addEventListener('click', (event) => this.onDetailsClick(event));
    }
  }

  private getContentPadding() {
    const contentStyle = window.getComputedStyle(this.content);
    return (
      Number.parseInt(contentStyle.marginTop, 10) + Number.parseInt(contentStyle.marginBottom, 10)
    );
  }

  private onDetailsClick(event: MouseEvent) {
    event.preventDefault();
    this.el.style.overflow = 'hidden';
    if (this.isClosing || !this.el.open) {
      this.open();
    } else if (this.isExpanding || this.el.open) {
      this.shrink();
    }
  }

  private shrink() {
    this.isClosing = true;
    const startHeight = `${this.el.offsetHeight - this.contentPadding + 8}px`;
    const endHeight = `${this.summary.offsetHeight}px`;

    this.animation?.cancel();
    this.animation = this.el.animate(
      { height: [startHeight, endHeight] },
      { duration: this.animDuration, easing: 'ease-in-out' },
    );
    this.animation.onfinish = () => this.onAnimationFinish(false);
    this.animation.oncancel = () => {
      this.isClosing = false;
    };
  }

  private open() {
    this.el.style.height = `${this.el.offsetHeight}px`;
    this.el.open = true;
    window.requestAnimationFrame(() => this.expand());
  }

  private expand() {
    this.isExpanding = true;
    const startHeight = `${this.el.offsetHeight}px`;
    const endHeight = `${this.summary.offsetHeight + this.content.offsetHeight + this.contentPadding - 8}px`;

    this.animation?.cancel();
    this.animation = this.el.animate(
      { height: [startHeight, endHeight] },
      { duration: this.animDuration, easing: 'ease-in-out' },
    );
    this.animation.onfinish = () => this.onAnimationFinish(true);
    this.animation.oncancel = () => {
      this.isExpanding = false;
    };
  }

  private onAnimationFinish(open: boolean) {
    this.el.open = open;
    this.animation = null;
    this.isClosing = false;
    this.isExpanding = false;
    this.el.style.height = '';
    this.el.style.overflow = '';
  }
}
