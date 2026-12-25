import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BalloonsIconLight as BalloonsIconLightClassic, BalloonsIconRegular as BalloonsIconRegularClassic, BalloonsIconSolid as BalloonsIconSolidClassic, BalloonsIconThin as BalloonsIconThinClassic } from "../static/classic/b.js";
import { BalloonsIconDefault as BalloonsIconDefaultDuotone, BalloonsIconLight as BalloonsIconLightDuotone, BalloonsIconRegular as BalloonsIconRegularDuotone, BalloonsIconThin as BalloonsIconThinDuotone } from "../static/duotone/b.js";
import { BalloonsIconLight as BalloonsIconLightSharp, BalloonsIconRegular as BalloonsIconRegularSharp, BalloonsIconSolid as BalloonsIconSolidSharp, BalloonsIconThin as BalloonsIconThinSharp } from "../static/sharp/b.js";
import { BalloonsIconLight as BalloonsIconLightSharpDuotone, BalloonsIconRegular as BalloonsIconRegularSharpDuotone, BalloonsIconSolid as BalloonsIconSolidSharpDuotone, BalloonsIconThin as BalloonsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BalloonsIconLightClassic,
    "regular": BalloonsIconRegularClassic,
    "solid": BalloonsIconSolidClassic,
    "thin": BalloonsIconThinClassic,
  },
  "duotone": {
    "default": BalloonsIconDefaultDuotone,
    "light": BalloonsIconLightDuotone,
    "regular": BalloonsIconRegularDuotone,
    "thin": BalloonsIconThinDuotone,
  },
  "sharp": {
    "light": BalloonsIconLightSharp,
    "regular": BalloonsIconRegularSharp,
    "solid": BalloonsIconSolidSharp,
    "thin": BalloonsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BalloonsIconLightSharpDuotone,
    "regular": BalloonsIconRegularSharpDuotone,
    "solid": BalloonsIconSolidSharpDuotone,
    "thin": BalloonsIconThinSharpDuotone,
  },
};

export const BalloonsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
