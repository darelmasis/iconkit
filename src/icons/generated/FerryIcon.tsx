import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FerryIconLight as FerryIconLightClassic, FerryIconRegular as FerryIconRegularClassic, FerryIconSolid as FerryIconSolidClassic, FerryIconThin as FerryIconThinClassic } from "../static/classic/f.js";
import { FerryIconDefault as FerryIconDefaultDuotone, FerryIconLight as FerryIconLightDuotone, FerryIconRegular as FerryIconRegularDuotone, FerryIconThin as FerryIconThinDuotone } from "../static/duotone/f.js";
import { FerryIconLight as FerryIconLightSharp, FerryIconRegular as FerryIconRegularSharp, FerryIconSolid as FerryIconSolidSharp, FerryIconThin as FerryIconThinSharp } from "../static/sharp/f.js";
import { FerryIconLight as FerryIconLightSharpDuotone, FerryIconRegular as FerryIconRegularSharpDuotone, FerryIconSolid as FerryIconSolidSharpDuotone, FerryIconThin as FerryIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FerryIconLightClassic,
    "regular": FerryIconRegularClassic,
    "solid": FerryIconSolidClassic,
    "thin": FerryIconThinClassic,
  },
  "duotone": {
    "default": FerryIconDefaultDuotone,
    "light": FerryIconLightDuotone,
    "regular": FerryIconRegularDuotone,
    "thin": FerryIconThinDuotone,
  },
  "sharp": {
    "light": FerryIconLightSharp,
    "regular": FerryIconRegularSharp,
    "solid": FerryIconSolidSharp,
    "thin": FerryIconThinSharp,
  },
  "sharp-duotone": {
    "light": FerryIconLightSharpDuotone,
    "regular": FerryIconRegularSharpDuotone,
    "solid": FerryIconSolidSharpDuotone,
    "thin": FerryIconThinSharpDuotone,
  },
};

export const FerryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
