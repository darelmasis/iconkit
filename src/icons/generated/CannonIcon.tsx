import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CannonIconLight as CannonIconLightClassic, CannonIconRegular as CannonIconRegularClassic, CannonIconSolid as CannonIconSolidClassic, CannonIconThin as CannonIconThinClassic } from "../static/classic/c.js";
import { CannonIconDefault as CannonIconDefaultDuotone, CannonIconLight as CannonIconLightDuotone, CannonIconRegular as CannonIconRegularDuotone, CannonIconThin as CannonIconThinDuotone } from "../static/duotone/c.js";
import { CannonIconLight as CannonIconLightSharp, CannonIconRegular as CannonIconRegularSharp, CannonIconSolid as CannonIconSolidSharp, CannonIconThin as CannonIconThinSharp } from "../static/sharp/c.js";
import { CannonIconLight as CannonIconLightSharpDuotone, CannonIconRegular as CannonIconRegularSharpDuotone, CannonIconSolid as CannonIconSolidSharpDuotone, CannonIconThin as CannonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CannonIconLightClassic,
    "regular": CannonIconRegularClassic,
    "solid": CannonIconSolidClassic,
    "thin": CannonIconThinClassic,
  },
  "duotone": {
    "default": CannonIconDefaultDuotone,
    "light": CannonIconLightDuotone,
    "regular": CannonIconRegularDuotone,
    "thin": CannonIconThinDuotone,
  },
  "sharp": {
    "light": CannonIconLightSharp,
    "regular": CannonIconRegularSharp,
    "solid": CannonIconSolidSharp,
    "thin": CannonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CannonIconLightSharpDuotone,
    "regular": CannonIconRegularSharpDuotone,
    "solid": CannonIconSolidSharpDuotone,
    "thin": CannonIconThinSharpDuotone,
  },
};

export const CannonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
