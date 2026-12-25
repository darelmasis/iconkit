import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EmptySetIconLight as EmptySetIconLightClassic, EmptySetIconRegular as EmptySetIconRegularClassic, EmptySetIconSolid as EmptySetIconSolidClassic, EmptySetIconThin as EmptySetIconThinClassic } from "../static/classic/e.js";
import { EmptySetIconDefault as EmptySetIconDefaultDuotone, EmptySetIconLight as EmptySetIconLightDuotone, EmptySetIconRegular as EmptySetIconRegularDuotone, EmptySetIconThin as EmptySetIconThinDuotone } from "../static/duotone/e.js";
import { EmptySetIconLight as EmptySetIconLightSharp, EmptySetIconRegular as EmptySetIconRegularSharp, EmptySetIconSolid as EmptySetIconSolidSharp, EmptySetIconThin as EmptySetIconThinSharp } from "../static/sharp/e.js";
import { EmptySetIconLight as EmptySetIconLightSharpDuotone, EmptySetIconRegular as EmptySetIconRegularSharpDuotone, EmptySetIconSolid as EmptySetIconSolidSharpDuotone, EmptySetIconThin as EmptySetIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EmptySetIconLightClassic,
    "regular": EmptySetIconRegularClassic,
    "solid": EmptySetIconSolidClassic,
    "thin": EmptySetIconThinClassic,
  },
  "duotone": {
    "default": EmptySetIconDefaultDuotone,
    "light": EmptySetIconLightDuotone,
    "regular": EmptySetIconRegularDuotone,
    "thin": EmptySetIconThinDuotone,
  },
  "sharp": {
    "light": EmptySetIconLightSharp,
    "regular": EmptySetIconRegularSharp,
    "solid": EmptySetIconSolidSharp,
    "thin": EmptySetIconThinSharp,
  },
  "sharp-duotone": {
    "light": EmptySetIconLightSharpDuotone,
    "regular": EmptySetIconRegularSharpDuotone,
    "solid": EmptySetIconSolidSharpDuotone,
    "thin": EmptySetIconThinSharpDuotone,
  },
};

export const EmptySetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
