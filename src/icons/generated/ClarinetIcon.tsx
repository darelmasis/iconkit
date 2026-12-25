import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClarinetIconLight as ClarinetIconLightClassic, ClarinetIconRegular as ClarinetIconRegularClassic, ClarinetIconSolid as ClarinetIconSolidClassic, ClarinetIconThin as ClarinetIconThinClassic } from "../static/classic/c.js";
import { ClarinetIconDefault as ClarinetIconDefaultDuotone, ClarinetIconLight as ClarinetIconLightDuotone, ClarinetIconRegular as ClarinetIconRegularDuotone, ClarinetIconThin as ClarinetIconThinDuotone } from "../static/duotone/c.js";
import { ClarinetIconLight as ClarinetIconLightSharp, ClarinetIconRegular as ClarinetIconRegularSharp, ClarinetIconSolid as ClarinetIconSolidSharp, ClarinetIconThin as ClarinetIconThinSharp } from "../static/sharp/c.js";
import { ClarinetIconLight as ClarinetIconLightSharpDuotone, ClarinetIconRegular as ClarinetIconRegularSharpDuotone, ClarinetIconSolid as ClarinetIconSolidSharpDuotone, ClarinetIconThin as ClarinetIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClarinetIconLightClassic,
    "regular": ClarinetIconRegularClassic,
    "solid": ClarinetIconSolidClassic,
    "thin": ClarinetIconThinClassic,
  },
  "duotone": {
    "default": ClarinetIconDefaultDuotone,
    "light": ClarinetIconLightDuotone,
    "regular": ClarinetIconRegularDuotone,
    "thin": ClarinetIconThinDuotone,
  },
  "sharp": {
    "light": ClarinetIconLightSharp,
    "regular": ClarinetIconRegularSharp,
    "solid": ClarinetIconSolidSharp,
    "thin": ClarinetIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClarinetIconLightSharpDuotone,
    "regular": ClarinetIconRegularSharpDuotone,
    "solid": ClarinetIconSolidSharpDuotone,
    "thin": ClarinetIconThinSharpDuotone,
  },
};

export const ClarinetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
