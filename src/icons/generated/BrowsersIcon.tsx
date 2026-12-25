import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrowsersIconLight as BrowsersIconLightClassic, BrowsersIconRegular as BrowsersIconRegularClassic, BrowsersIconSolid as BrowsersIconSolidClassic, BrowsersIconThin as BrowsersIconThinClassic } from "../static/classic/b.js";
import { BrowsersIconDefault as BrowsersIconDefaultDuotone, BrowsersIconLight as BrowsersIconLightDuotone, BrowsersIconRegular as BrowsersIconRegularDuotone, BrowsersIconThin as BrowsersIconThinDuotone } from "../static/duotone/b.js";
import { BrowsersIconLight as BrowsersIconLightSharp, BrowsersIconRegular as BrowsersIconRegularSharp, BrowsersIconSolid as BrowsersIconSolidSharp, BrowsersIconThin as BrowsersIconThinSharp } from "../static/sharp/b.js";
import { BrowsersIconLight as BrowsersIconLightSharpDuotone, BrowsersIconRegular as BrowsersIconRegularSharpDuotone, BrowsersIconSolid as BrowsersIconSolidSharpDuotone, BrowsersIconThin as BrowsersIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrowsersIconLightClassic,
    "regular": BrowsersIconRegularClassic,
    "solid": BrowsersIconSolidClassic,
    "thin": BrowsersIconThinClassic,
  },
  "duotone": {
    "default": BrowsersIconDefaultDuotone,
    "light": BrowsersIconLightDuotone,
    "regular": BrowsersIconRegularDuotone,
    "thin": BrowsersIconThinDuotone,
  },
  "sharp": {
    "light": BrowsersIconLightSharp,
    "regular": BrowsersIconRegularSharp,
    "solid": BrowsersIconSolidSharp,
    "thin": BrowsersIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrowsersIconLightSharpDuotone,
    "regular": BrowsersIconRegularSharpDuotone,
    "solid": BrowsersIconSolidSharpDuotone,
    "thin": BrowsersIconThinSharpDuotone,
  },
};

export const BrowsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
