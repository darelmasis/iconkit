import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocustIconLight as LocustIconLightClassic, LocustIconRegular as LocustIconRegularClassic, LocustIconSolid as LocustIconSolidClassic, LocustIconThin as LocustIconThinClassic } from "../static/classic/l.js";
import { LocustIconDefault as LocustIconDefaultDuotone, LocustIconLight as LocustIconLightDuotone, LocustIconRegular as LocustIconRegularDuotone, LocustIconThin as LocustIconThinDuotone } from "../static/duotone/l.js";
import { LocustIconLight as LocustIconLightSharp, LocustIconRegular as LocustIconRegularSharp, LocustIconSolid as LocustIconSolidSharp, LocustIconThin as LocustIconThinSharp } from "../static/sharp/l.js";
import { LocustIconLight as LocustIconLightSharpDuotone, LocustIconRegular as LocustIconRegularSharpDuotone, LocustIconSolid as LocustIconSolidSharpDuotone, LocustIconThin as LocustIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocustIconLightClassic,
    "regular": LocustIconRegularClassic,
    "solid": LocustIconSolidClassic,
    "thin": LocustIconThinClassic,
  },
  "duotone": {
    "default": LocustIconDefaultDuotone,
    "light": LocustIconLightDuotone,
    "regular": LocustIconRegularDuotone,
    "thin": LocustIconThinDuotone,
  },
  "sharp": {
    "light": LocustIconLightSharp,
    "regular": LocustIconRegularSharp,
    "solid": LocustIconSolidSharp,
    "thin": LocustIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocustIconLightSharpDuotone,
    "regular": LocustIconRegularSharpDuotone,
    "solid": LocustIconSolidSharpDuotone,
    "thin": LocustIconThinSharpDuotone,
  },
};

export const LocustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
