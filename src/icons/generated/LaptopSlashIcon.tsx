import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LaptopSlashIconLight as LaptopSlashIconLightClassic, LaptopSlashIconRegular as LaptopSlashIconRegularClassic, LaptopSlashIconSolid as LaptopSlashIconSolidClassic, LaptopSlashIconThin as LaptopSlashIconThinClassic } from "../static/classic/l.js";
import { LaptopSlashIconDefault as LaptopSlashIconDefaultDuotone, LaptopSlashIconLight as LaptopSlashIconLightDuotone, LaptopSlashIconRegular as LaptopSlashIconRegularDuotone, LaptopSlashIconThin as LaptopSlashIconThinDuotone } from "../static/duotone/l.js";
import { LaptopSlashIconLight as LaptopSlashIconLightSharp, LaptopSlashIconRegular as LaptopSlashIconRegularSharp, LaptopSlashIconSolid as LaptopSlashIconSolidSharp, LaptopSlashIconThin as LaptopSlashIconThinSharp } from "../static/sharp/l.js";
import { LaptopSlashIconLight as LaptopSlashIconLightSharpDuotone, LaptopSlashIconRegular as LaptopSlashIconRegularSharpDuotone, LaptopSlashIconSolid as LaptopSlashIconSolidSharpDuotone, LaptopSlashIconThin as LaptopSlashIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LaptopSlashIconLightClassic,
    "regular": LaptopSlashIconRegularClassic,
    "solid": LaptopSlashIconSolidClassic,
    "thin": LaptopSlashIconThinClassic,
  },
  "duotone": {
    "default": LaptopSlashIconDefaultDuotone,
    "light": LaptopSlashIconLightDuotone,
    "regular": LaptopSlashIconRegularDuotone,
    "thin": LaptopSlashIconThinDuotone,
  },
  "sharp": {
    "light": LaptopSlashIconLightSharp,
    "regular": LaptopSlashIconRegularSharp,
    "solid": LaptopSlashIconSolidSharp,
    "thin": LaptopSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": LaptopSlashIconLightSharpDuotone,
    "regular": LaptopSlashIconRegularSharpDuotone,
    "solid": LaptopSlashIconSolidSharpDuotone,
    "thin": LaptopSlashIconThinSharpDuotone,
  },
};

export const LaptopSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
