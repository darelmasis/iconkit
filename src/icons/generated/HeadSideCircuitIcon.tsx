import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideCircuitIconLight as HeadSideCircuitIconLightClassic, HeadSideCircuitIconRegular as HeadSideCircuitIconRegularClassic, HeadSideCircuitIconSolid as HeadSideCircuitIconSolidClassic, HeadSideCircuitIconThin as HeadSideCircuitIconThinClassic } from "../static/classic/h.js";
import { HeadSideCircuitIconDefault as HeadSideCircuitIconDefaultDuotone, HeadSideCircuitIconLight as HeadSideCircuitIconLightDuotone, HeadSideCircuitIconRegular as HeadSideCircuitIconRegularDuotone, HeadSideCircuitIconThin as HeadSideCircuitIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideCircuitIconLight as HeadSideCircuitIconLightSharp, HeadSideCircuitIconRegular as HeadSideCircuitIconRegularSharp, HeadSideCircuitIconSolid as HeadSideCircuitIconSolidSharp, HeadSideCircuitIconThin as HeadSideCircuitIconThinSharp } from "../static/sharp/h.js";
import { HeadSideCircuitIconLight as HeadSideCircuitIconLightSharpDuotone, HeadSideCircuitIconRegular as HeadSideCircuitIconRegularSharpDuotone, HeadSideCircuitIconSolid as HeadSideCircuitIconSolidSharpDuotone, HeadSideCircuitIconThin as HeadSideCircuitIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideCircuitIconLightClassic,
    "regular": HeadSideCircuitIconRegularClassic,
    "solid": HeadSideCircuitIconSolidClassic,
    "thin": HeadSideCircuitIconThinClassic,
  },
  "duotone": {
    "default": HeadSideCircuitIconDefaultDuotone,
    "light": HeadSideCircuitIconLightDuotone,
    "regular": HeadSideCircuitIconRegularDuotone,
    "thin": HeadSideCircuitIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideCircuitIconLightSharp,
    "regular": HeadSideCircuitIconRegularSharp,
    "solid": HeadSideCircuitIconSolidSharp,
    "thin": HeadSideCircuitIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideCircuitIconLightSharpDuotone,
    "regular": HeadSideCircuitIconRegularSharpDuotone,
    "solid": HeadSideCircuitIconSolidSharpDuotone,
    "thin": HeadSideCircuitIconThinSharpDuotone,
  },
};

export const HeadSideCircuitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
