import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CitrusIconLight as CitrusIconLightClassic, CitrusIconRegular as CitrusIconRegularClassic, CitrusIconSolid as CitrusIconSolidClassic, CitrusIconThin as CitrusIconThinClassic } from "../static/classic/c.js";
import { CitrusIconDefault as CitrusIconDefaultDuotone, CitrusIconLight as CitrusIconLightDuotone, CitrusIconRegular as CitrusIconRegularDuotone, CitrusIconThin as CitrusIconThinDuotone } from "../static/duotone/c.js";
import { CitrusIconLight as CitrusIconLightSharp, CitrusIconRegular as CitrusIconRegularSharp, CitrusIconSolid as CitrusIconSolidSharp, CitrusIconThin as CitrusIconThinSharp } from "../static/sharp/c.js";
import { CitrusIconLight as CitrusIconLightSharpDuotone, CitrusIconRegular as CitrusIconRegularSharpDuotone, CitrusIconSolid as CitrusIconSolidSharpDuotone, CitrusIconThin as CitrusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CitrusIconLightClassic,
    "regular": CitrusIconRegularClassic,
    "solid": CitrusIconSolidClassic,
    "thin": CitrusIconThinClassic,
  },
  "duotone": {
    "default": CitrusIconDefaultDuotone,
    "light": CitrusIconLightDuotone,
    "regular": CitrusIconRegularDuotone,
    "thin": CitrusIconThinDuotone,
  },
  "sharp": {
    "light": CitrusIconLightSharp,
    "regular": CitrusIconRegularSharp,
    "solid": CitrusIconSolidSharp,
    "thin": CitrusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CitrusIconLightSharpDuotone,
    "regular": CitrusIconRegularSharpDuotone,
    "solid": CitrusIconSolidSharpDuotone,
    "thin": CitrusIconThinSharpDuotone,
  },
};

export const CitrusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
