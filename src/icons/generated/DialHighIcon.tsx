import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialHighIconLight as DialHighIconLightClassic, DialHighIconRegular as DialHighIconRegularClassic, DialHighIconSolid as DialHighIconSolidClassic, DialHighIconThin as DialHighIconThinClassic } from "../static/classic/d.js";
import { DialHighIconDefault as DialHighIconDefaultDuotone, DialHighIconLight as DialHighIconLightDuotone, DialHighIconRegular as DialHighIconRegularDuotone, DialHighIconThin as DialHighIconThinDuotone } from "../static/duotone/d.js";
import { DialHighIconLight as DialHighIconLightSharp, DialHighIconRegular as DialHighIconRegularSharp, DialHighIconSolid as DialHighIconSolidSharp, DialHighIconThin as DialHighIconThinSharp } from "../static/sharp/d.js";
import { DialHighIconLight as DialHighIconLightSharpDuotone, DialHighIconRegular as DialHighIconRegularSharpDuotone, DialHighIconSolid as DialHighIconSolidSharpDuotone, DialHighIconThin as DialHighIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialHighIconLightClassic,
    "regular": DialHighIconRegularClassic,
    "solid": DialHighIconSolidClassic,
    "thin": DialHighIconThinClassic,
  },
  "duotone": {
    "default": DialHighIconDefaultDuotone,
    "light": DialHighIconLightDuotone,
    "regular": DialHighIconRegularDuotone,
    "thin": DialHighIconThinDuotone,
  },
  "sharp": {
    "light": DialHighIconLightSharp,
    "regular": DialHighIconRegularSharp,
    "solid": DialHighIconSolidSharp,
    "thin": DialHighIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialHighIconLightSharpDuotone,
    "regular": DialHighIconRegularSharpDuotone,
    "solid": DialHighIconSolidSharpDuotone,
    "thin": DialHighIconThinSharpDuotone,
  },
};

export const DialHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
