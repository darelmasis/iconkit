import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleNodesIconLight as CircleNodesIconLightClassic, CircleNodesIconRegular as CircleNodesIconRegularClassic, CircleNodesIconSolid as CircleNodesIconSolidClassic, CircleNodesIconThin as CircleNodesIconThinClassic } from "../static/classic/c.js";
import { CircleNodesIconDefault as CircleNodesIconDefaultDuotone, CircleNodesIconLight as CircleNodesIconLightDuotone, CircleNodesIconRegular as CircleNodesIconRegularDuotone, CircleNodesIconThin as CircleNodesIconThinDuotone } from "../static/duotone/c.js";
import { CircleNodesIconLight as CircleNodesIconLightSharp, CircleNodesIconRegular as CircleNodesIconRegularSharp, CircleNodesIconSolid as CircleNodesIconSolidSharp, CircleNodesIconThin as CircleNodesIconThinSharp } from "../static/sharp/c.js";
import { CircleNodesIconLight as CircleNodesIconLightSharpDuotone, CircleNodesIconRegular as CircleNodesIconRegularSharpDuotone, CircleNodesIconSolid as CircleNodesIconSolidSharpDuotone, CircleNodesIconThin as CircleNodesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleNodesIconLightClassic,
    "regular": CircleNodesIconRegularClassic,
    "solid": CircleNodesIconSolidClassic,
    "thin": CircleNodesIconThinClassic,
  },
  "duotone": {
    "default": CircleNodesIconDefaultDuotone,
    "light": CircleNodesIconLightDuotone,
    "regular": CircleNodesIconRegularDuotone,
    "thin": CircleNodesIconThinDuotone,
  },
  "sharp": {
    "light": CircleNodesIconLightSharp,
    "regular": CircleNodesIconRegularSharp,
    "solid": CircleNodesIconSolidSharp,
    "thin": CircleNodesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleNodesIconLightSharpDuotone,
    "regular": CircleNodesIconRegularSharpDuotone,
    "solid": CircleNodesIconSolidSharpDuotone,
    "thin": CircleNodesIconThinSharpDuotone,
  },
};

export const CircleNodesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
