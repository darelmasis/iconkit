import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BroomWideIconLight as BroomWideIconLightClassic, BroomWideIconRegular as BroomWideIconRegularClassic, BroomWideIconSolid as BroomWideIconSolidClassic, BroomWideIconThin as BroomWideIconThinClassic } from "../static/classic/b.js";
import { BroomWideIconDefault as BroomWideIconDefaultDuotone, BroomWideIconLight as BroomWideIconLightDuotone, BroomWideIconRegular as BroomWideIconRegularDuotone, BroomWideIconThin as BroomWideIconThinDuotone } from "../static/duotone/b.js";
import { BroomWideIconLight as BroomWideIconLightSharp, BroomWideIconRegular as BroomWideIconRegularSharp, BroomWideIconSolid as BroomWideIconSolidSharp, BroomWideIconThin as BroomWideIconThinSharp } from "../static/sharp/b.js";
import { BroomWideIconLight as BroomWideIconLightSharpDuotone, BroomWideIconRegular as BroomWideIconRegularSharpDuotone, BroomWideIconSolid as BroomWideIconSolidSharpDuotone, BroomWideIconThin as BroomWideIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BroomWideIconLightClassic,
    "regular": BroomWideIconRegularClassic,
    "solid": BroomWideIconSolidClassic,
    "thin": BroomWideIconThinClassic,
  },
  "duotone": {
    "default": BroomWideIconDefaultDuotone,
    "light": BroomWideIconLightDuotone,
    "regular": BroomWideIconRegularDuotone,
    "thin": BroomWideIconThinDuotone,
  },
  "sharp": {
    "light": BroomWideIconLightSharp,
    "regular": BroomWideIconRegularSharp,
    "solid": BroomWideIconSolidSharp,
    "thin": BroomWideIconThinSharp,
  },
  "sharp-duotone": {
    "light": BroomWideIconLightSharpDuotone,
    "regular": BroomWideIconRegularSharpDuotone,
    "solid": BroomWideIconSolidSharpDuotone,
    "thin": BroomWideIconThinSharpDuotone,
  },
};

export const BroomWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
