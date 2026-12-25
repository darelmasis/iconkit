import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FamilyPantsIconLight as FamilyPantsIconLightClassic, FamilyPantsIconRegular as FamilyPantsIconRegularClassic, FamilyPantsIconSolid as FamilyPantsIconSolidClassic, FamilyPantsIconThin as FamilyPantsIconThinClassic } from "../static/classic/f.js";
import { FamilyPantsIconDefault as FamilyPantsIconDefaultDuotone, FamilyPantsIconLight as FamilyPantsIconLightDuotone, FamilyPantsIconRegular as FamilyPantsIconRegularDuotone, FamilyPantsIconThin as FamilyPantsIconThinDuotone } from "../static/duotone/f.js";
import { FamilyPantsIconLight as FamilyPantsIconLightSharp, FamilyPantsIconRegular as FamilyPantsIconRegularSharp, FamilyPantsIconSolid as FamilyPantsIconSolidSharp, FamilyPantsIconThin as FamilyPantsIconThinSharp } from "../static/sharp/f.js";
import { FamilyPantsIconLight as FamilyPantsIconLightSharpDuotone, FamilyPantsIconRegular as FamilyPantsIconRegularSharpDuotone, FamilyPantsIconSolid as FamilyPantsIconSolidSharpDuotone, FamilyPantsIconThin as FamilyPantsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FamilyPantsIconLightClassic,
    "regular": FamilyPantsIconRegularClassic,
    "solid": FamilyPantsIconSolidClassic,
    "thin": FamilyPantsIconThinClassic,
  },
  "duotone": {
    "default": FamilyPantsIconDefaultDuotone,
    "light": FamilyPantsIconLightDuotone,
    "regular": FamilyPantsIconRegularDuotone,
    "thin": FamilyPantsIconThinDuotone,
  },
  "sharp": {
    "light": FamilyPantsIconLightSharp,
    "regular": FamilyPantsIconRegularSharp,
    "solid": FamilyPantsIconSolidSharp,
    "thin": FamilyPantsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FamilyPantsIconLightSharpDuotone,
    "regular": FamilyPantsIconRegularSharpDuotone,
    "solid": FamilyPantsIconSolidSharpDuotone,
    "thin": FamilyPantsIconThinSharpDuotone,
  },
};

export const FamilyPantsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
