import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PooBoltIconLight as PooBoltIconLightClassic, PooBoltIconRegular as PooBoltIconRegularClassic, PooBoltIconSolid as PooBoltIconSolidClassic, PooBoltIconThin as PooBoltIconThinClassic } from "../static/classic/p.js";
import { PooBoltIconDefault as PooBoltIconDefaultDuotone, PooBoltIconLight as PooBoltIconLightDuotone, PooBoltIconRegular as PooBoltIconRegularDuotone, PooBoltIconThin as PooBoltIconThinDuotone } from "../static/duotone/p.js";
import { PooBoltIconLight as PooBoltIconLightSharp, PooBoltIconRegular as PooBoltIconRegularSharp, PooBoltIconSolid as PooBoltIconSolidSharp, PooBoltIconThin as PooBoltIconThinSharp } from "../static/sharp/p.js";
import { PooBoltIconLight as PooBoltIconLightSharpDuotone, PooBoltIconRegular as PooBoltIconRegularSharpDuotone, PooBoltIconSolid as PooBoltIconSolidSharpDuotone, PooBoltIconThin as PooBoltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PooBoltIconLightClassic,
    "regular": PooBoltIconRegularClassic,
    "solid": PooBoltIconSolidClassic,
    "thin": PooBoltIconThinClassic,
  },
  "duotone": {
    "default": PooBoltIconDefaultDuotone,
    "light": PooBoltIconLightDuotone,
    "regular": PooBoltIconRegularDuotone,
    "thin": PooBoltIconThinDuotone,
  },
  "sharp": {
    "light": PooBoltIconLightSharp,
    "regular": PooBoltIconRegularSharp,
    "solid": PooBoltIconSolidSharp,
    "thin": PooBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PooBoltIconLightSharpDuotone,
    "regular": PooBoltIconRegularSharpDuotone,
    "solid": PooBoltIconSolidSharpDuotone,
    "thin": PooBoltIconThinSharpDuotone,
  },
};

export const PooBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
