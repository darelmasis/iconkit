import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PipeCircleCheckIconLight as PipeCircleCheckIconLightClassic, PipeCircleCheckIconRegular as PipeCircleCheckIconRegularClassic, PipeCircleCheckIconSolid as PipeCircleCheckIconSolidClassic, PipeCircleCheckIconThin as PipeCircleCheckIconThinClassic } from "../static/classic/p.js";
import { PipeCircleCheckIconDefault as PipeCircleCheckIconDefaultDuotone, PipeCircleCheckIconLight as PipeCircleCheckIconLightDuotone, PipeCircleCheckIconRegular as PipeCircleCheckIconRegularDuotone, PipeCircleCheckIconThin as PipeCircleCheckIconThinDuotone } from "../static/duotone/p.js";
import { PipeCircleCheckIconLight as PipeCircleCheckIconLightSharp, PipeCircleCheckIconRegular as PipeCircleCheckIconRegularSharp, PipeCircleCheckIconSolid as PipeCircleCheckIconSolidSharp, PipeCircleCheckIconThin as PipeCircleCheckIconThinSharp } from "../static/sharp/p.js";
import { PipeCircleCheckIconLight as PipeCircleCheckIconLightSharpDuotone, PipeCircleCheckIconRegular as PipeCircleCheckIconRegularSharpDuotone, PipeCircleCheckIconSolid as PipeCircleCheckIconSolidSharpDuotone, PipeCircleCheckIconThin as PipeCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PipeCircleCheckIconLightClassic,
    "regular": PipeCircleCheckIconRegularClassic,
    "solid": PipeCircleCheckIconSolidClassic,
    "thin": PipeCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": PipeCircleCheckIconDefaultDuotone,
    "light": PipeCircleCheckIconLightDuotone,
    "regular": PipeCircleCheckIconRegularDuotone,
    "thin": PipeCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": PipeCircleCheckIconLightSharp,
    "regular": PipeCircleCheckIconRegularSharp,
    "solid": PipeCircleCheckIconSolidSharp,
    "thin": PipeCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": PipeCircleCheckIconLightSharpDuotone,
    "regular": PipeCircleCheckIconRegularSharpDuotone,
    "solid": PipeCircleCheckIconSolidSharpDuotone,
    "thin": PipeCircleCheckIconThinSharpDuotone,
  },
};

export const PipeCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
