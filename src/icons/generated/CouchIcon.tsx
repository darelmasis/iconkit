import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CouchIconLight as CouchIconLightClassic, CouchIconRegular as CouchIconRegularClassic, CouchIconSolid as CouchIconSolidClassic, CouchIconThin as CouchIconThinClassic } from "../static/classic/c.js";
import { CouchIconDefault as CouchIconDefaultDuotone, CouchIconLight as CouchIconLightDuotone, CouchIconRegular as CouchIconRegularDuotone, CouchIconThin as CouchIconThinDuotone } from "../static/duotone/c.js";
import { CouchIconLight as CouchIconLightSharp, CouchIconRegular as CouchIconRegularSharp, CouchIconSolid as CouchIconSolidSharp, CouchIconThin as CouchIconThinSharp } from "../static/sharp/c.js";
import { CouchIconLight as CouchIconLightSharpDuotone, CouchIconRegular as CouchIconRegularSharpDuotone, CouchIconSolid as CouchIconSolidSharpDuotone, CouchIconThin as CouchIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CouchIconLightClassic,
    "regular": CouchIconRegularClassic,
    "solid": CouchIconSolidClassic,
    "thin": CouchIconThinClassic,
  },
  "duotone": {
    "default": CouchIconDefaultDuotone,
    "light": CouchIconLightDuotone,
    "regular": CouchIconRegularDuotone,
    "thin": CouchIconThinDuotone,
  },
  "sharp": {
    "light": CouchIconLightSharp,
    "regular": CouchIconRegularSharp,
    "solid": CouchIconSolidSharp,
    "thin": CouchIconThinSharp,
  },
  "sharp-duotone": {
    "light": CouchIconLightSharpDuotone,
    "regular": CouchIconRegularSharpDuotone,
    "solid": CouchIconSolidSharpDuotone,
    "thin": CouchIconThinSharpDuotone,
  },
};

export const CouchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
