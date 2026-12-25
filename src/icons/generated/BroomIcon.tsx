import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BroomIconLight as BroomIconLightClassic, BroomIconRegular as BroomIconRegularClassic, BroomIconSolid as BroomIconSolidClassic, BroomIconThin as BroomIconThinClassic } from "../static/classic/b.js";
import { BroomIconDefault as BroomIconDefaultDuotone, BroomIconLight as BroomIconLightDuotone, BroomIconRegular as BroomIconRegularDuotone, BroomIconThin as BroomIconThinDuotone } from "../static/duotone/b.js";
import { BroomIconLight as BroomIconLightSharp, BroomIconRegular as BroomIconRegularSharp, BroomIconSolid as BroomIconSolidSharp, BroomIconThin as BroomIconThinSharp } from "../static/sharp/b.js";
import { BroomIconLight as BroomIconLightSharpDuotone, BroomIconRegular as BroomIconRegularSharpDuotone, BroomIconSolid as BroomIconSolidSharpDuotone, BroomIconThin as BroomIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BroomIconLightClassic,
    "regular": BroomIconRegularClassic,
    "solid": BroomIconSolidClassic,
    "thin": BroomIconThinClassic,
  },
  "duotone": {
    "default": BroomIconDefaultDuotone,
    "light": BroomIconLightDuotone,
    "regular": BroomIconRegularDuotone,
    "thin": BroomIconThinDuotone,
  },
  "sharp": {
    "light": BroomIconLightSharp,
    "regular": BroomIconRegularSharp,
    "solid": BroomIconSolidSharp,
    "thin": BroomIconThinSharp,
  },
  "sharp-duotone": {
    "light": BroomIconLightSharpDuotone,
    "regular": BroomIconRegularSharpDuotone,
    "solid": BroomIconSolidSharpDuotone,
    "thin": BroomIconThinSharpDuotone,
  },
};

export const BroomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
