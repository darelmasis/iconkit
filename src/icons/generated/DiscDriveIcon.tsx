import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiscDriveIconLight as DiscDriveIconLightClassic, DiscDriveIconRegular as DiscDriveIconRegularClassic, DiscDriveIconSolid as DiscDriveIconSolidClassic, DiscDriveIconThin as DiscDriveIconThinClassic } from "../static/classic/d.js";
import { DiscDriveIconDefault as DiscDriveIconDefaultDuotone, DiscDriveIconLight as DiscDriveIconLightDuotone, DiscDriveIconRegular as DiscDriveIconRegularDuotone, DiscDriveIconThin as DiscDriveIconThinDuotone } from "../static/duotone/d.js";
import { DiscDriveIconLight as DiscDriveIconLightSharp, DiscDriveIconRegular as DiscDriveIconRegularSharp, DiscDriveIconSolid as DiscDriveIconSolidSharp, DiscDriveIconThin as DiscDriveIconThinSharp } from "../static/sharp/d.js";
import { DiscDriveIconLight as DiscDriveIconLightSharpDuotone, DiscDriveIconRegular as DiscDriveIconRegularSharpDuotone, DiscDriveIconSolid as DiscDriveIconSolidSharpDuotone, DiscDriveIconThin as DiscDriveIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiscDriveIconLightClassic,
    "regular": DiscDriveIconRegularClassic,
    "solid": DiscDriveIconSolidClassic,
    "thin": DiscDriveIconThinClassic,
  },
  "duotone": {
    "default": DiscDriveIconDefaultDuotone,
    "light": DiscDriveIconLightDuotone,
    "regular": DiscDriveIconRegularDuotone,
    "thin": DiscDriveIconThinDuotone,
  },
  "sharp": {
    "light": DiscDriveIconLightSharp,
    "regular": DiscDriveIconRegularSharp,
    "solid": DiscDriveIconSolidSharp,
    "thin": DiscDriveIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiscDriveIconLightSharpDuotone,
    "regular": DiscDriveIconRegularSharpDuotone,
    "solid": DiscDriveIconSolidSharpDuotone,
    "thin": DiscDriveIconThinSharpDuotone,
  },
};

export const DiscDriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
