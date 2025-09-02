import { Directive, TemplateRef, ViewContainerRef, Input } from '@angular/core';
import { useIsBrowser } from './is-browser';

@Directive({
  selector: '[appBrowserOnly]',
  standalone: true,
})
export class BrowserOnlyDirective {
  private isBrowser = useIsBrowser();

  // Optional: else template support -> *appBrowserOnly="; else fallbackTpl"
  @Input('appBrowserOnlyElse') set elseTemplate(tpl: TemplateRef<unknown> | null) {
    this._elseTpl = tpl;
    this.render();
  }
  private _elseTpl: TemplateRef<unknown> | null = null;

  constructor(
    private vcr: ViewContainerRef,
    private tpl: TemplateRef<unknown>
  ) {
    this.render();
  }

  private render() {
    this.vcr.clear();
    if (this.isBrowser) {
      this.vcr.createEmbeddedView(this.tpl);
    } else if (this._elseTpl) {
      this.vcr.createEmbeddedView(this._elseTpl);
    }
  }
}
