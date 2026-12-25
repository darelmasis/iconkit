import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonNodesIconLight as HexagonNodesIconLightClassic, HexagonNodesIconRegular as HexagonNodesIconRegularClassic, HexagonNodesIconSolid as HexagonNodesIconSolidClassic, HexagonNodesIconThin as HexagonNodesIconThinClassic } from "../static/classic/h.js";
import { HexagonNodesIconDefault as HexagonNodesIconDefaultDuotone, HexagonNodesIconLight as HexagonNodesIconLightDuotone, HexagonNodesIconRegular as HexagonNodesIconRegularDuotone, HexagonNodesIconThin as HexagonNodesIconThinDuotone } from "../static/duotone/h.js";
import { HexagonNodesIconLight as HexagonNodesIconLightSharp, HexagonNodesIconRegular as HexagonNodesIconRegularSharp, HexagonNodesIconSolid as HexagonNodesIconSolidSharp, HexagonNodesIconThin as HexagonNodesIconThinSharp } from "../static/sharp/h.js";
import { HexagonNodesIconLight as HexagonNodesIconLightSharpDuotone, HexagonNodesIconRegular as HexagonNodesIconRegularSharpDuotone, HexagonNodesIconSolid as HexagonNodesIconSolidSharpDuotone, HexagonNodesIconThin as HexagonNodesIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonNodesIconLightClassic,
    "regular": HexagonNodesIconRegularClassic,
    "solid": HexagonNodesIconSolidClassic,
    "thin": HexagonNodesIconThinClassic,
  },
  "duotone": {
    "default": HexagonNodesIconDefaultDuotone,
    "light": HexagonNodesIconLightDuotone,
    "regular": HexagonNodesIconRegularDuotone,
    "thin": HexagonNodesIconThinDuotone,
  },
  "sharp": {
    "light": HexagonNodesIconLightSharp,
    "regular": HexagonNodesIconRegularSharp,
    "solid": HexagonNodesIconSolidSharp,
    "thin": HexagonNodesIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonNodesIconLightSharpDuotone,
    "regular": HexagonNodesIconRegularSharpDuotone,
    "solid": HexagonNodesIconSolidSharpDuotone,
    "thin": HexagonNodesIconThinSharpDuotone,
  },
};

export const HexagonNodesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
