// ---------------------------------------
// Email: quickapp@ebenmonney.com
// Templates: www.ebenmonney.com/templates
// (c) 2024 www.ebenmonney.com/mit-license
// ---------------------------------------

import { Injectable } from "@angular/core";
import { DefaultUrlSerializer, UrlTree } from "@angular/router";

@Injectable()
export class LowerCaseUrlSerializer extends DefaultUrlSerializer {
  override parse(url: string): UrlTree {
    // The catalog can contain case-sensitive string IDs.
    if (/^\/pair\//i.test(url)) return super.parse('/pair/' + url.slice(6));
    return super.parse(url.replace(/^[^?;#]+/, path => path.toLowerCase()));
  }
}
