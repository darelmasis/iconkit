import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrainArrowCurvedRightIconLight as BrainArrowCurvedRightIconLightClassic, BrainArrowCurvedRightIconRegular as BrainArrowCurvedRightIconRegularClassic, BrainArrowCurvedRightIconSolid as BrainArrowCurvedRightIconSolidClassic, BrainArrowCurvedRightIconThin as BrainArrowCurvedRightIconThinClassic } from "../static/classic/b.js";
import { BrainArrowCurvedRightIconDefault as BrainArrowCurvedRightIconDefaultDuotone, BrainArrowCurvedRightIconLight as BrainArrowCurvedRightIconLightDuotone, BrainArrowCurvedRightIconRegular as BrainArrowCurvedRightIconRegularDuotone, BrainArrowCurvedRightIconThin as BrainArrowCurvedRightIconThinDuotone } from "../static/duotone/b.js";
import { BrainArrowCurvedRightIconLight as BrainArrowCurvedRightIconLightSharp, BrainArrowCurvedRightIconRegular as BrainArrowCurvedRightIconRegularSharp, BrainArrowCurvedRightIconSolid as BrainArrowCurvedRightIconSolidSharp, BrainArrowCurvedRightIconThin as BrainArrowCurvedRightIconThinSharp } from "../static/sharp/b.js";
import { BrainArrowCurvedRightIconLight as BrainArrowCurvedRightIconLightSharpDuotone, BrainArrowCurvedRightIconRegular as BrainArrowCurvedRightIconRegularSharpDuotone, BrainArrowCurvedRightIconSolid as BrainArrowCurvedRightIconSolidSharpDuotone, BrainArrowCurvedRightIconThin as BrainArrowCurvedRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrainArrowCurvedRightIconLightClassic,
    "regular": BrainArrowCurvedRightIconRegularClassic,
    "solid": BrainArrowCurvedRightIconSolidClassic,
    "thin": BrainArrowCurvedRightIconThinClassic,
  },
  "duotone": {
    "default": BrainArrowCurvedRightIconDefaultDuotone,
    "light": BrainArrowCurvedRightIconLightDuotone,
    "regular": BrainArrowCurvedRightIconRegularDuotone,
    "thin": BrainArrowCurvedRightIconThinDuotone,
  },
  "sharp": {
    "light": BrainArrowCurvedRightIconLightSharp,
    "regular": BrainArrowCurvedRightIconRegularSharp,
    "solid": BrainArrowCurvedRightIconSolidSharp,
    "thin": BrainArrowCurvedRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrainArrowCurvedRightIconLightSharpDuotone,
    "regular": BrainArrowCurvedRightIconRegularSharpDuotone,
    "solid": BrainArrowCurvedRightIconSolidSharpDuotone,
    "thin": BrainArrowCurvedRightIconThinSharpDuotone,
  },
};

export const BrainArrowCurvedRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
