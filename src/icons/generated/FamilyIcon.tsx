import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FamilyIconLight as FamilyIconLightClassic, FamilyIconRegular as FamilyIconRegularClassic, FamilyIconSolid as FamilyIconSolidClassic, FamilyIconThin as FamilyIconThinClassic } from "../static/classic/f.js";
import { FamilyIconDefault as FamilyIconDefaultDuotone, FamilyIconLight as FamilyIconLightDuotone, FamilyIconRegular as FamilyIconRegularDuotone, FamilyIconThin as FamilyIconThinDuotone } from "../static/duotone/f.js";
import { FamilyIconLight as FamilyIconLightSharp, FamilyIconRegular as FamilyIconRegularSharp, FamilyIconSolid as FamilyIconSolidSharp, FamilyIconThin as FamilyIconThinSharp } from "../static/sharp/f.js";
import { FamilyIconLight as FamilyIconLightSharpDuotone, FamilyIconRegular as FamilyIconRegularSharpDuotone, FamilyIconSolid as FamilyIconSolidSharpDuotone, FamilyIconThin as FamilyIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FamilyIconLightClassic,
    "regular": FamilyIconRegularClassic,
    "solid": FamilyIconSolidClassic,
    "thin": FamilyIconThinClassic,
  },
  "duotone": {
    "default": FamilyIconDefaultDuotone,
    "light": FamilyIconLightDuotone,
    "regular": FamilyIconRegularDuotone,
    "thin": FamilyIconThinDuotone,
  },
  "sharp": {
    "light": FamilyIconLightSharp,
    "regular": FamilyIconRegularSharp,
    "solid": FamilyIconSolidSharp,
    "thin": FamilyIconThinSharp,
  },
  "sharp-duotone": {
    "light": FamilyIconLightSharpDuotone,
    "regular": FamilyIconRegularSharpDuotone,
    "solid": FamilyIconSolidSharpDuotone,
    "thin": FamilyIconThinSharpDuotone,
  },
};

export const FamilyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
