import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CitrusSliceIconLight as CitrusSliceIconLightClassic, CitrusSliceIconRegular as CitrusSliceIconRegularClassic, CitrusSliceIconSolid as CitrusSliceIconSolidClassic, CitrusSliceIconThin as CitrusSliceIconThinClassic } from "../static/classic/c.js";
import { CitrusSliceIconDefault as CitrusSliceIconDefaultDuotone, CitrusSliceIconLight as CitrusSliceIconLightDuotone, CitrusSliceIconRegular as CitrusSliceIconRegularDuotone, CitrusSliceIconThin as CitrusSliceIconThinDuotone } from "../static/duotone/c.js";
import { CitrusSliceIconLight as CitrusSliceIconLightSharp, CitrusSliceIconRegular as CitrusSliceIconRegularSharp, CitrusSliceIconSolid as CitrusSliceIconSolidSharp, CitrusSliceIconThin as CitrusSliceIconThinSharp } from "../static/sharp/c.js";
import { CitrusSliceIconLight as CitrusSliceIconLightSharpDuotone, CitrusSliceIconRegular as CitrusSliceIconRegularSharpDuotone, CitrusSliceIconSolid as CitrusSliceIconSolidSharpDuotone, CitrusSliceIconThin as CitrusSliceIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CitrusSliceIconLightClassic,
    "regular": CitrusSliceIconRegularClassic,
    "solid": CitrusSliceIconSolidClassic,
    "thin": CitrusSliceIconThinClassic,
  },
  "duotone": {
    "default": CitrusSliceIconDefaultDuotone,
    "light": CitrusSliceIconLightDuotone,
    "regular": CitrusSliceIconRegularDuotone,
    "thin": CitrusSliceIconThinDuotone,
  },
  "sharp": {
    "light": CitrusSliceIconLightSharp,
    "regular": CitrusSliceIconRegularSharp,
    "solid": CitrusSliceIconSolidSharp,
    "thin": CitrusSliceIconThinSharp,
  },
  "sharp-duotone": {
    "light": CitrusSliceIconLightSharpDuotone,
    "regular": CitrusSliceIconRegularSharpDuotone,
    "solid": CitrusSliceIconSolidSharpDuotone,
    "thin": CitrusSliceIconThinSharpDuotone,
  },
};

export const CitrusSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
