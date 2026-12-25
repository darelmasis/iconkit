import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlindIconLight as BlindIconLightClassic, BlindIconRegular as BlindIconRegularClassic, BlindIconSolid as BlindIconSolidClassic, BlindIconThin as BlindIconThinClassic } from "../static/classic/b.js";
import { BlindIconDefault as BlindIconDefaultDuotone, BlindIconLight as BlindIconLightDuotone, BlindIconRegular as BlindIconRegularDuotone, BlindIconThin as BlindIconThinDuotone } from "../static/duotone/b.js";
import { BlindIconLight as BlindIconLightSharp, BlindIconRegular as BlindIconRegularSharp, BlindIconSolid as BlindIconSolidSharp, BlindIconThin as BlindIconThinSharp } from "../static/sharp/b.js";
import { BlindIconLight as BlindIconLightSharpDuotone, BlindIconRegular as BlindIconRegularSharpDuotone, BlindIconSolid as BlindIconSolidSharpDuotone, BlindIconThin as BlindIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlindIconLightClassic,
    "regular": BlindIconRegularClassic,
    "solid": BlindIconSolidClassic,
    "thin": BlindIconThinClassic,
  },
  "duotone": {
    "default": BlindIconDefaultDuotone,
    "light": BlindIconLightDuotone,
    "regular": BlindIconRegularDuotone,
    "thin": BlindIconThinDuotone,
  },
  "sharp": {
    "light": BlindIconLightSharp,
    "regular": BlindIconRegularSharp,
    "solid": BlindIconSolidSharp,
    "thin": BlindIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlindIconLightSharpDuotone,
    "regular": BlindIconRegularSharpDuotone,
    "solid": BlindIconSolidSharpDuotone,
    "thin": BlindIconThinSharpDuotone,
  },
};

export const BlindIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
