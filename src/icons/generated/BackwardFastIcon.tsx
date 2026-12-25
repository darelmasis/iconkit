import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BackwardFastIconLight as BackwardFastIconLightClassic, BackwardFastIconRegular as BackwardFastIconRegularClassic, BackwardFastIconSolid as BackwardFastIconSolidClassic, BackwardFastIconThin as BackwardFastIconThinClassic } from "../static/classic/b.js";
import { BackwardFastIconDefault as BackwardFastIconDefaultDuotone, BackwardFastIconLight as BackwardFastIconLightDuotone, BackwardFastIconRegular as BackwardFastIconRegularDuotone, BackwardFastIconThin as BackwardFastIconThinDuotone } from "../static/duotone/b.js";
import { BackwardFastIconLight as BackwardFastIconLightSharp, BackwardFastIconRegular as BackwardFastIconRegularSharp, BackwardFastIconSolid as BackwardFastIconSolidSharp, BackwardFastIconThin as BackwardFastIconThinSharp } from "../static/sharp/b.js";
import { BackwardFastIconLight as BackwardFastIconLightSharpDuotone, BackwardFastIconRegular as BackwardFastIconRegularSharpDuotone, BackwardFastIconSolid as BackwardFastIconSolidSharpDuotone, BackwardFastIconThin as BackwardFastIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BackwardFastIconLightClassic,
    "regular": BackwardFastIconRegularClassic,
    "solid": BackwardFastIconSolidClassic,
    "thin": BackwardFastIconThinClassic,
  },
  "duotone": {
    "default": BackwardFastIconDefaultDuotone,
    "light": BackwardFastIconLightDuotone,
    "regular": BackwardFastIconRegularDuotone,
    "thin": BackwardFastIconThinDuotone,
  },
  "sharp": {
    "light": BackwardFastIconLightSharp,
    "regular": BackwardFastIconRegularSharp,
    "solid": BackwardFastIconSolidSharp,
    "thin": BackwardFastIconThinSharp,
  },
  "sharp-duotone": {
    "light": BackwardFastIconLightSharpDuotone,
    "regular": BackwardFastIconRegularSharpDuotone,
    "solid": BackwardFastIconSolidSharpDuotone,
    "thin": BackwardFastIconThinSharpDuotone,
  },
};

export const BackwardFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
