import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinaryCircleCheckIconLight as BinaryCircleCheckIconLightClassic, BinaryCircleCheckIconRegular as BinaryCircleCheckIconRegularClassic, BinaryCircleCheckIconSolid as BinaryCircleCheckIconSolidClassic, BinaryCircleCheckIconThin as BinaryCircleCheckIconThinClassic } from "../static/classic/b.js";
import { BinaryCircleCheckIconDefault as BinaryCircleCheckIconDefaultDuotone, BinaryCircleCheckIconLight as BinaryCircleCheckIconLightDuotone, BinaryCircleCheckIconRegular as BinaryCircleCheckIconRegularDuotone, BinaryCircleCheckIconThin as BinaryCircleCheckIconThinDuotone } from "../static/duotone/b.js";
import { BinaryCircleCheckIconLight as BinaryCircleCheckIconLightSharp, BinaryCircleCheckIconRegular as BinaryCircleCheckIconRegularSharp, BinaryCircleCheckIconSolid as BinaryCircleCheckIconSolidSharp, BinaryCircleCheckIconThin as BinaryCircleCheckIconThinSharp } from "../static/sharp/b.js";
import { BinaryCircleCheckIconLight as BinaryCircleCheckIconLightSharpDuotone, BinaryCircleCheckIconRegular as BinaryCircleCheckIconRegularSharpDuotone, BinaryCircleCheckIconSolid as BinaryCircleCheckIconSolidSharpDuotone, BinaryCircleCheckIconThin as BinaryCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinaryCircleCheckIconLightClassic,
    "regular": BinaryCircleCheckIconRegularClassic,
    "solid": BinaryCircleCheckIconSolidClassic,
    "thin": BinaryCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": BinaryCircleCheckIconDefaultDuotone,
    "light": BinaryCircleCheckIconLightDuotone,
    "regular": BinaryCircleCheckIconRegularDuotone,
    "thin": BinaryCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": BinaryCircleCheckIconLightSharp,
    "regular": BinaryCircleCheckIconRegularSharp,
    "solid": BinaryCircleCheckIconSolidSharp,
    "thin": BinaryCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinaryCircleCheckIconLightSharpDuotone,
    "regular": BinaryCircleCheckIconRegularSharpDuotone,
    "solid": BinaryCircleCheckIconSolidSharpDuotone,
    "thin": BinaryCircleCheckIconThinSharpDuotone,
  },
};

export const BinaryCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
