import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SendBackwardIconLight as SendBackwardIconLightClassic, SendBackwardIconRegular as SendBackwardIconRegularClassic, SendBackwardIconSolid as SendBackwardIconSolidClassic, SendBackwardIconThin as SendBackwardIconThinClassic } from "../static/classic/s.js";
import { SendBackwardIconDefault as SendBackwardIconDefaultDuotone, SendBackwardIconLight as SendBackwardIconLightDuotone, SendBackwardIconRegular as SendBackwardIconRegularDuotone, SendBackwardIconThin as SendBackwardIconThinDuotone } from "../static/duotone/s.js";
import { SendBackwardIconLight as SendBackwardIconLightSharp, SendBackwardIconRegular as SendBackwardIconRegularSharp, SendBackwardIconSolid as SendBackwardIconSolidSharp, SendBackwardIconThin as SendBackwardIconThinSharp } from "../static/sharp/s.js";
import { SendBackwardIconLight as SendBackwardIconLightSharpDuotone, SendBackwardIconRegular as SendBackwardIconRegularSharpDuotone, SendBackwardIconSolid as SendBackwardIconSolidSharpDuotone, SendBackwardIconThin as SendBackwardIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SendBackwardIconLightClassic,
    "regular": SendBackwardIconRegularClassic,
    "solid": SendBackwardIconSolidClassic,
    "thin": SendBackwardIconThinClassic,
  },
  "duotone": {
    "default": SendBackwardIconDefaultDuotone,
    "light": SendBackwardIconLightDuotone,
    "regular": SendBackwardIconRegularDuotone,
    "thin": SendBackwardIconThinDuotone,
  },
  "sharp": {
    "light": SendBackwardIconLightSharp,
    "regular": SendBackwardIconRegularSharp,
    "solid": SendBackwardIconSolidSharp,
    "thin": SendBackwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": SendBackwardIconLightSharpDuotone,
    "regular": SendBackwardIconRegularSharpDuotone,
    "solid": SendBackwardIconSolidSharpDuotone,
    "thin": SendBackwardIconThinSharpDuotone,
  },
};

export const SendBackwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
