import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DewpointIconLight as DewpointIconLightClassic, DewpointIconRegular as DewpointIconRegularClassic, DewpointIconSolid as DewpointIconSolidClassic, DewpointIconThin as DewpointIconThinClassic } from "../static/classic/d.js";
import { DewpointIconDefault as DewpointIconDefaultDuotone, DewpointIconLight as DewpointIconLightDuotone, DewpointIconRegular as DewpointIconRegularDuotone, DewpointIconThin as DewpointIconThinDuotone } from "../static/duotone/d.js";
import { DewpointIconLight as DewpointIconLightSharp, DewpointIconRegular as DewpointIconRegularSharp, DewpointIconSolid as DewpointIconSolidSharp, DewpointIconThin as DewpointIconThinSharp } from "../static/sharp/d.js";
import { DewpointIconLight as DewpointIconLightSharpDuotone, DewpointIconRegular as DewpointIconRegularSharpDuotone, DewpointIconSolid as DewpointIconSolidSharpDuotone, DewpointIconThin as DewpointIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DewpointIconLightClassic,
    "regular": DewpointIconRegularClassic,
    "solid": DewpointIconSolidClassic,
    "thin": DewpointIconThinClassic,
  },
  "duotone": {
    "default": DewpointIconDefaultDuotone,
    "light": DewpointIconLightDuotone,
    "regular": DewpointIconRegularDuotone,
    "thin": DewpointIconThinDuotone,
  },
  "sharp": {
    "light": DewpointIconLightSharp,
    "regular": DewpointIconRegularSharp,
    "solid": DewpointIconSolidSharp,
    "thin": DewpointIconThinSharp,
  },
  "sharp-duotone": {
    "light": DewpointIconLightSharpDuotone,
    "regular": DewpointIconRegularSharpDuotone,
    "solid": DewpointIconSolidSharpDuotone,
    "thin": DewpointIconThinSharpDuotone,
  },
};

export const DewpointIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
