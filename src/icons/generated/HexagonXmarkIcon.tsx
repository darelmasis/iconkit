import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonXmarkIconLight as HexagonXmarkIconLightClassic, HexagonXmarkIconRegular as HexagonXmarkIconRegularClassic, HexagonXmarkIconSolid as HexagonXmarkIconSolidClassic, HexagonXmarkIconThin as HexagonXmarkIconThinClassic } from "../static/classic/h.js";
import { HexagonXmarkIconDefault as HexagonXmarkIconDefaultDuotone, HexagonXmarkIconLight as HexagonXmarkIconLightDuotone, HexagonXmarkIconRegular as HexagonXmarkIconRegularDuotone, HexagonXmarkIconThin as HexagonXmarkIconThinDuotone } from "../static/duotone/h.js";
import { HexagonXmarkIconLight as HexagonXmarkIconLightSharp, HexagonXmarkIconRegular as HexagonXmarkIconRegularSharp, HexagonXmarkIconSolid as HexagonXmarkIconSolidSharp, HexagonXmarkIconThin as HexagonXmarkIconThinSharp } from "../static/sharp/h.js";
import { HexagonXmarkIconLight as HexagonXmarkIconLightSharpDuotone, HexagonXmarkIconRegular as HexagonXmarkIconRegularSharpDuotone, HexagonXmarkIconSolid as HexagonXmarkIconSolidSharpDuotone, HexagonXmarkIconThin as HexagonXmarkIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonXmarkIconLightClassic,
    "regular": HexagonXmarkIconRegularClassic,
    "solid": HexagonXmarkIconSolidClassic,
    "thin": HexagonXmarkIconThinClassic,
  },
  "duotone": {
    "default": HexagonXmarkIconDefaultDuotone,
    "light": HexagonXmarkIconLightDuotone,
    "regular": HexagonXmarkIconRegularDuotone,
    "thin": HexagonXmarkIconThinDuotone,
  },
  "sharp": {
    "light": HexagonXmarkIconLightSharp,
    "regular": HexagonXmarkIconRegularSharp,
    "solid": HexagonXmarkIconSolidSharp,
    "thin": HexagonXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonXmarkIconLightSharpDuotone,
    "regular": HexagonXmarkIconRegularSharpDuotone,
    "solid": HexagonXmarkIconSolidSharpDuotone,
    "thin": HexagonXmarkIconThinSharpDuotone,
  },
};

export const HexagonXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
