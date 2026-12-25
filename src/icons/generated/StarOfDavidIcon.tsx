import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarOfDavidIconLight as StarOfDavidIconLightClassic, StarOfDavidIconRegular as StarOfDavidIconRegularClassic, StarOfDavidIconSolid as StarOfDavidIconSolidClassic, StarOfDavidIconThin as StarOfDavidIconThinClassic } from "../static/classic/s.js";
import { StarOfDavidIconDefault as StarOfDavidIconDefaultDuotone, StarOfDavidIconLight as StarOfDavidIconLightDuotone, StarOfDavidIconRegular as StarOfDavidIconRegularDuotone, StarOfDavidIconThin as StarOfDavidIconThinDuotone } from "../static/duotone/s.js";
import { StarOfDavidIconLight as StarOfDavidIconLightSharp, StarOfDavidIconRegular as StarOfDavidIconRegularSharp, StarOfDavidIconSolid as StarOfDavidIconSolidSharp, StarOfDavidIconThin as StarOfDavidIconThinSharp } from "../static/sharp/s.js";
import { StarOfDavidIconLight as StarOfDavidIconLightSharpDuotone, StarOfDavidIconRegular as StarOfDavidIconRegularSharpDuotone, StarOfDavidIconSolid as StarOfDavidIconSolidSharpDuotone, StarOfDavidIconThin as StarOfDavidIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarOfDavidIconLightClassic,
    "regular": StarOfDavidIconRegularClassic,
    "solid": StarOfDavidIconSolidClassic,
    "thin": StarOfDavidIconThinClassic,
  },
  "duotone": {
    "default": StarOfDavidIconDefaultDuotone,
    "light": StarOfDavidIconLightDuotone,
    "regular": StarOfDavidIconRegularDuotone,
    "thin": StarOfDavidIconThinDuotone,
  },
  "sharp": {
    "light": StarOfDavidIconLightSharp,
    "regular": StarOfDavidIconRegularSharp,
    "solid": StarOfDavidIconSolidSharp,
    "thin": StarOfDavidIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarOfDavidIconLightSharpDuotone,
    "regular": StarOfDavidIconRegularSharpDuotone,
    "solid": StarOfDavidIconSolidSharpDuotone,
    "thin": StarOfDavidIconThinSharpDuotone,
  },
};

export const StarOfDavidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
