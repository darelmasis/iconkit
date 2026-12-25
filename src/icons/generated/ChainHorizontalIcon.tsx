import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChainHorizontalIconLight as ChainHorizontalIconLightClassic, ChainHorizontalIconRegular as ChainHorizontalIconRegularClassic, ChainHorizontalIconSolid as ChainHorizontalIconSolidClassic, ChainHorizontalIconThin as ChainHorizontalIconThinClassic } from "../static/classic/c.js";
import { ChainHorizontalIconDefault as ChainHorizontalIconDefaultDuotone, ChainHorizontalIconLight as ChainHorizontalIconLightDuotone, ChainHorizontalIconRegular as ChainHorizontalIconRegularDuotone, ChainHorizontalIconThin as ChainHorizontalIconThinDuotone } from "../static/duotone/c.js";
import { ChainHorizontalIconLight as ChainHorizontalIconLightSharp, ChainHorizontalIconRegular as ChainHorizontalIconRegularSharp, ChainHorizontalIconSolid as ChainHorizontalIconSolidSharp, ChainHorizontalIconThin as ChainHorizontalIconThinSharp } from "../static/sharp/c.js";
import { ChainHorizontalIconLight as ChainHorizontalIconLightSharpDuotone, ChainHorizontalIconRegular as ChainHorizontalIconRegularSharpDuotone, ChainHorizontalIconSolid as ChainHorizontalIconSolidSharpDuotone, ChainHorizontalIconThin as ChainHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChainHorizontalIconLightClassic,
    "regular": ChainHorizontalIconRegularClassic,
    "solid": ChainHorizontalIconSolidClassic,
    "thin": ChainHorizontalIconThinClassic,
  },
  "duotone": {
    "default": ChainHorizontalIconDefaultDuotone,
    "light": ChainHorizontalIconLightDuotone,
    "regular": ChainHorizontalIconRegularDuotone,
    "thin": ChainHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": ChainHorizontalIconLightSharp,
    "regular": ChainHorizontalIconRegularSharp,
    "solid": ChainHorizontalIconSolidSharp,
    "thin": ChainHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChainHorizontalIconLightSharpDuotone,
    "regular": ChainHorizontalIconRegularSharpDuotone,
    "solid": ChainHorizontalIconSolidSharpDuotone,
    "thin": ChainHorizontalIconThinSharpDuotone,
  },
};

export const ChainHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
