import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrowserIconLight as BrowserIconLightClassic, BrowserIconRegular as BrowserIconRegularClassic, BrowserIconSolid as BrowserIconSolidClassic, BrowserIconThin as BrowserIconThinClassic } from "../static/classic/b.js";
import { BrowserIconDefault as BrowserIconDefaultDuotone, BrowserIconLight as BrowserIconLightDuotone, BrowserIconRegular as BrowserIconRegularDuotone, BrowserIconThin as BrowserIconThinDuotone } from "../static/duotone/b.js";
import { BrowserIconLight as BrowserIconLightSharp, BrowserIconRegular as BrowserIconRegularSharp, BrowserIconSolid as BrowserIconSolidSharp, BrowserIconThin as BrowserIconThinSharp } from "../static/sharp/b.js";
import { BrowserIconLight as BrowserIconLightSharpDuotone, BrowserIconRegular as BrowserIconRegularSharpDuotone, BrowserIconSolid as BrowserIconSolidSharpDuotone, BrowserIconThin as BrowserIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrowserIconLightClassic,
    "regular": BrowserIconRegularClassic,
    "solid": BrowserIconSolidClassic,
    "thin": BrowserIconThinClassic,
  },
  "duotone": {
    "default": BrowserIconDefaultDuotone,
    "light": BrowserIconLightDuotone,
    "regular": BrowserIconRegularDuotone,
    "thin": BrowserIconThinDuotone,
  },
  "sharp": {
    "light": BrowserIconLightSharp,
    "regular": BrowserIconRegularSharp,
    "solid": BrowserIconSolidSharp,
    "thin": BrowserIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrowserIconLightSharpDuotone,
    "regular": BrowserIconRegularSharpDuotone,
    "solid": BrowserIconSolidSharpDuotone,
    "thin": BrowserIconThinSharpDuotone,
  },
};

export const BrowserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
