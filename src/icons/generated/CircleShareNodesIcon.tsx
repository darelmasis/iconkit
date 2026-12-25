import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleShareNodesIconLight as CircleShareNodesIconLightClassic, CircleShareNodesIconRegular as CircleShareNodesIconRegularClassic, CircleShareNodesIconSolid as CircleShareNodesIconSolidClassic, CircleShareNodesIconThin as CircleShareNodesIconThinClassic } from "../static/classic/c.js";
import { CircleShareNodesIconDefault as CircleShareNodesIconDefaultDuotone, CircleShareNodesIconLight as CircleShareNodesIconLightDuotone, CircleShareNodesIconRegular as CircleShareNodesIconRegularDuotone, CircleShareNodesIconThin as CircleShareNodesIconThinDuotone } from "../static/duotone/c.js";
import { CircleShareNodesIconLight as CircleShareNodesIconLightSharp, CircleShareNodesIconRegular as CircleShareNodesIconRegularSharp, CircleShareNodesIconSolid as CircleShareNodesIconSolidSharp, CircleShareNodesIconThin as CircleShareNodesIconThinSharp } from "../static/sharp/c.js";
import { CircleShareNodesIconLight as CircleShareNodesIconLightSharpDuotone, CircleShareNodesIconRegular as CircleShareNodesIconRegularSharpDuotone, CircleShareNodesIconSolid as CircleShareNodesIconSolidSharpDuotone, CircleShareNodesIconThin as CircleShareNodesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleShareNodesIconLightClassic,
    "regular": CircleShareNodesIconRegularClassic,
    "solid": CircleShareNodesIconSolidClassic,
    "thin": CircleShareNodesIconThinClassic,
  },
  "duotone": {
    "default": CircleShareNodesIconDefaultDuotone,
    "light": CircleShareNodesIconLightDuotone,
    "regular": CircleShareNodesIconRegularDuotone,
    "thin": CircleShareNodesIconThinDuotone,
  },
  "sharp": {
    "light": CircleShareNodesIconLightSharp,
    "regular": CircleShareNodesIconRegularSharp,
    "solid": CircleShareNodesIconSolidSharp,
    "thin": CircleShareNodesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleShareNodesIconLightSharpDuotone,
    "regular": CircleShareNodesIconRegularSharpDuotone,
    "solid": CircleShareNodesIconSolidSharpDuotone,
    "thin": CircleShareNodesIconThinSharpDuotone,
  },
};

export const CircleShareNodesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
