import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CouchSmallIconLight as CouchSmallIconLightClassic, CouchSmallIconRegular as CouchSmallIconRegularClassic, CouchSmallIconSolid as CouchSmallIconSolidClassic, CouchSmallIconThin as CouchSmallIconThinClassic } from "../static/classic/c.js";
import { CouchSmallIconDefault as CouchSmallIconDefaultDuotone, CouchSmallIconLight as CouchSmallIconLightDuotone, CouchSmallIconRegular as CouchSmallIconRegularDuotone, CouchSmallIconThin as CouchSmallIconThinDuotone } from "../static/duotone/c.js";
import { CouchSmallIconLight as CouchSmallIconLightSharp, CouchSmallIconRegular as CouchSmallIconRegularSharp, CouchSmallIconSolid as CouchSmallIconSolidSharp, CouchSmallIconThin as CouchSmallIconThinSharp } from "../static/sharp/c.js";
import { CouchSmallIconLight as CouchSmallIconLightSharpDuotone, CouchSmallIconRegular as CouchSmallIconRegularSharpDuotone, CouchSmallIconSolid as CouchSmallIconSolidSharpDuotone, CouchSmallIconThin as CouchSmallIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CouchSmallIconLightClassic,
    "regular": CouchSmallIconRegularClassic,
    "solid": CouchSmallIconSolidClassic,
    "thin": CouchSmallIconThinClassic,
  },
  "duotone": {
    "default": CouchSmallIconDefaultDuotone,
    "light": CouchSmallIconLightDuotone,
    "regular": CouchSmallIconRegularDuotone,
    "thin": CouchSmallIconThinDuotone,
  },
  "sharp": {
    "light": CouchSmallIconLightSharp,
    "regular": CouchSmallIconRegularSharp,
    "solid": CouchSmallIconSolidSharp,
    "thin": CouchSmallIconThinSharp,
  },
  "sharp-duotone": {
    "light": CouchSmallIconLightSharpDuotone,
    "regular": CouchSmallIconRegularSharpDuotone,
    "solid": CouchSmallIconSolidSharpDuotone,
    "thin": CouchSmallIconThinSharpDuotone,
  },
};

export const CouchSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
